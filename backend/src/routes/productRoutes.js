const express = require('express');
const router = express.Router();
const { queryAll, queryOne, runQuery } = require('../config/db');
const { requireAdmin } = require('../middleware/auth');
const { slugify } = require('../services/slug');

// GET /api/products
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 12, search, category, sort, featured, status } = req.query;
    const offset = (Math.max(1, parseInt(page, 10)) - 1) * parseInt(limit, 10);
    const isAdmin = req.session && req.session.user && req.session.user.role === 'admin';

    let whereClause = [];
    let params = [];

    if (!isAdmin) {
      whereClause.push('p.is_published = 1');
    } else if (status) {
      if (status === 'published') whereClause.push('p.is_published = 1');
      if (status === 'draft') whereClause.push('p.is_published = 0');
    }

    if (featured === 'true' || featured === '1') {
      whereClause.push('p.is_featured = 1');
    }

    if (category) {
      whereClause.push('(c.slug = ? OR c.parent_id IN (SELECT id FROM categories WHERE slug = ?))');
      params.push(category, category);
    }

    if (search) {
      const term = `%${search.trim()}%`;
      whereClause.push('(p.name LIKE ? OR p.sku LIKE ? OR c.name LIKE ? OR b.name LIKE ?)');
      params.push(term, term, term, term);
    }

    const whereSql = whereClause.length ? 'WHERE ' + whereClause.join(' AND ') : '';

    let orderBySql = 'ORDER BY p.id DESC';
    if (sort === 'name_asc') orderBySql = 'ORDER BY p.name ASC';
    if (sort === 'name_desc') orderBySql = 'ORDER BY p.name DESC';
    if (sort === 'price_asc') orderBySql = 'ORDER BY p.price ASC';
    if (sort === 'price_desc') orderBySql = 'ORDER BY p.price DESC';
    if (sort === 'newest') orderBySql = 'ORDER BY p.created_at DESC';

    const countSql = `
      SELECT COUNT(DISTINCT p.id) as total 
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN brands b ON p.brand_id = b.id
      ${whereSql}
    `;
    const countResult = await queryOne(countSql, params);
    const total = countResult ? countResult.total : 0;

    const dataSql = `
      SELECT p.*, c.name as category_name, c.slug as category_slug, 
             b.name as brand_name, b.slug as brand_slug,
             (SELECT image_url FROM product_images WHERE product_id = p.id ORDER BY is_primary DESC, id ASC LIMIT 1) as primary_image
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN brands b ON p.brand_id = b.id
      ${whereSql}
      ${orderBySql}
      LIMIT ? OFFSET ?
    `;

    const products = await queryAll(dataSql, [...params, parseInt(limit, 10), offset]);

    return res.json({
      success: true,
      data: products,
      pagination: {
        total,
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        pages: Math.ceil(total / parseInt(limit, 10))
      }
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:slug
router.get('/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;
    const isAdmin = req.session && req.session.user && req.session.user.role === 'admin';

    const sql = `
      SELECT p.*, c.name as category_name, c.slug as category_slug, 
             b.name as brand_name, b.slug as brand_slug
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN brands b ON p.brand_id = b.id
      WHERE (p.slug = ? OR p.id = ?) ${!isAdmin ? 'AND p.is_published = 1' : ''}
    `;

    const product = await queryOne(sql, [slug, slug]);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.'
      });
    }

    const images = await queryAll('SELECT * FROM product_images WHERE product_id = ? ORDER BY is_primary DESC, display_order ASC, id ASC', [product.id]);

    const related = await queryAll(`
      SELECT p.*, c.name as category_name, c.slug as category_slug,
             (SELECT image_url FROM product_images WHERE product_id = p.id ORDER BY is_primary DESC, id ASC LIMIT 1) as primary_image
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.category_id = ? AND p.id != ? AND p.is_published = 1
      LIMIT 4
    `, [product.category_id, product.id]);

    return res.json({
      success: true,
      data: {
        ...product,
        images,
        related
      }
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/products (Admin)
router.post('/', requireAdmin, async (req, res, next) => {
  try {
    const { name, sku, category_id, brand_id, short_description, description, price, show_price, is_published, is_featured, images } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: 'Product name is required.' });
    }

    let baseSlug = slugify(name);
    let slug = baseSlug;
    let counter = 1;

    while (await queryOne('SELECT id FROM products WHERE slug = ?', [slug])) {
      slug = `${baseSlug}-${counter++}`;
    }

    if (sku && (await queryOne('SELECT id FROM products WHERE sku = ?', [sku]))) {
      return res.status(409).json({ success: false, message: `SKU '${sku}' is already in use by another product.` });
    }

    const result = await runQuery(`
      INSERT INTO products (category_id, brand_id, name, slug, sku, short_description, description, price, show_price, is_published, is_featured)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      category_id || null,
      brand_id || null,
      name,
      slug,
      sku || null,
      short_description || '',
      description || '',
      price ? parseFloat(price) : null,
      show_price ? 1 : 0,
      is_published !== undefined ? (is_published ? 1 : 0) : 1,
      is_featured ? 1 : 0
    ]);

    const productId = result.lastID;

    if (Array.isArray(images) && images.length > 0) {
      for (let i = 0; i < images.length; i++) {
        const img = images[i];
        const imageUrl = typeof img === 'string' ? img : img.url;
        const altText = typeof img === 'object' ? img.alt_text || name : name;
        const isPrimary = i === 0 ? 1 : 0;
        await runQuery(`
          INSERT INTO product_images (product_id, image_url, alt_text, display_order, is_primary)
          VALUES (?, ?, ?, ?, ?)
        `, [productId, imageUrl, altText, i, isPrimary]);
      }
    }

    return res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: { id: productId, slug }
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/products/:id (Admin)
router.put('/:id', requireAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, sku, category_id, brand_id, short_description, description, price, show_price, is_published, is_featured, images } = req.body;

    const existing = await queryOne('SELECT * FROM products WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    if (sku && sku !== existing.sku) {
      const skuCheck = await queryOne('SELECT id FROM products WHERE sku = ? AND id != ?', [sku, id]);
      if (skuCheck) {
        return res.status(409).json({ success: false, message: `SKU '${sku}' is already in use.` });
      }
    }

    let slug = existing.slug;
    if (name && name !== existing.name) {
      let baseSlug = slugify(name);
      slug = baseSlug;
      let counter = 1;
      while (await queryOne('SELECT id FROM products WHERE slug = ? AND id != ?', [slug, id])) {
        slug = `${baseSlug}-${counter++}`;
      }
    }

    await runQuery(`
      UPDATE products SET
        category_id = ?,
        brand_id = ?,
        name = ?,
        slug = ?,
        sku = ?,
        short_description = ?,
        description = ?,
        price = ?,
        show_price = ?,
        is_published = ?,
        is_featured = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [
      category_id !== undefined ? category_id : existing.category_id,
      brand_id !== undefined ? brand_id : existing.brand_id,
      name || existing.name,
      slug,
      sku !== undefined ? (sku || null) : existing.sku,
      short_description !== undefined ? short_description : existing.short_description,
      description !== undefined ? description : existing.description,
      price !== undefined ? (price ? parseFloat(price) : null) : existing.price,
      show_price !== undefined ? (show_price ? 1 : 0) : existing.show_price,
      is_published !== undefined ? (is_published ? 1 : 0) : existing.is_published,
      is_featured !== undefined ? (is_featured ? 1 : 0) : existing.is_featured,
      id
    ]);

    if (Array.isArray(images)) {
      await runQuery('DELETE FROM product_images WHERE product_id = ?', [id]);
      for (let i = 0; i < images.length; i++) {
        const img = images[i];
        const imageUrl = typeof img === 'string' ? img : img.url;
        const altText = typeof img === 'object' ? img.alt_text || name : name;
        const isPrimary = i === 0 ? 1 : 0;
        await runQuery(`
          INSERT INTO product_images (product_id, image_url, alt_text, display_order, is_primary)
          VALUES (?, ?, ?, ?, ?)
        `, [id, imageUrl, altText, i, isPrimary]);
      }
    }

    return res.json({
      success: true,
      message: 'Product updated successfully.'
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/products/:id (Admin)
router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await queryOne('SELECT id FROM products WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    await runQuery('DELETE FROM product_images WHERE product_id = ?', [id]);
    await runQuery('DELETE FROM products WHERE id = ?', [id]);

    return res.json({
      success: true,
      message: 'Product deleted successfully.'
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
