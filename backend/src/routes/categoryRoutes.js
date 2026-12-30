const express = require('express');
const router = express.Router();
const { queryAll, queryOne, runQuery } = require('../config/db');
const { requireAdmin } = require('../middleware/auth');
const { slugify } = require('../services/slug');

// GET /api/categories
router.get('/', async (req, res, next) => {
  try {
    const categories = await queryAll(`
      SELECT c.*, 
             (SELECT COUNT(*) FROM products WHERE category_id = c.id AND is_published = 1) as product_count
      FROM categories c
      ORDER BY c.display_order ASC, c.name ASC
    `);

    // Build hierarchy
    const categoryMap = {};
    const rootCategories = [];

    categories.forEach(cat => {
      cat.children = [];
      categoryMap[cat.id] = cat;
    });

    categories.forEach(cat => {
      if (cat.parent_id && categoryMap[cat.parent_id]) {
        categoryMap[cat.parent_id].children.push(cat);
      } else {
        rootCategories.push(cat);
      }
    });

    return res.json({
      success: true,
      data: rootCategories,
      flat: categories
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/categories/:slug
router.get('/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;
    const category = await queryOne('SELECT * FROM categories WHERE slug = ? OR id = ?', [slug, slug]);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }

    const children = await queryAll('SELECT * FROM categories WHERE parent_id = ? ORDER BY display_order ASC', [category.id]);
    
    // Fetch products in this category or any child category
    const products = await queryAll(`
      SELECT p.*, c.name as category_name, c.slug as category_slug,
             (SELECT image_url FROM product_images WHERE product_id = p.id ORDER BY is_primary DESC, id ASC LIMIT 1) as primary_image
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.is_published = 1 AND (p.category_id = ? OR p.category_id IN (SELECT id FROM categories WHERE parent_id = ?))
      ORDER BY p.id DESC
    `, [category.id, category.id]);

    return res.json({
      success: true,
      data: {
        ...category,
        children,
        products
      }
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/categories (Admin)
router.post('/', requireAdmin, async (req, res, next) => {
  try {
    const { name, parent_id, description, image_url, display_order } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required.' });
    }

    let baseSlug = slugify(name);
    let slug = baseSlug;
    let counter = 1;
    while (await queryOne('SELECT id FROM categories WHERE slug = ?', [slug])) {
      slug = `${baseSlug}-${counter++}`;
    }

    const result = await runQuery(`
      INSERT INTO categories (parent_id, name, slug, description, image_url, display_order)
      VALUES (?, ?, ?, ?, ?, ?)
    `, [
      parent_id ? parseInt(parent_id, 10) : null,
      name,
      slug,
      description || '',
      image_url || null,
      display_order ? parseInt(display_order, 10) : 0
    ]);

    return res.status(201).json({
      success: true,
      message: 'Category created successfully.',
      data: { id: result.lastID, slug }
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/categories/:id (Admin)
router.put('/:id', requireAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, parent_id, description, image_url, display_order } = req.body;

    const existing = await queryOne('SELECT * FROM categories WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Category not found.' });
    }

    let slug = existing.slug;
    if (name && name !== existing.name) {
      let baseSlug = slugify(name);
      slug = baseSlug;
      let counter = 1;
      while (await queryOne('SELECT id FROM categories WHERE slug = ? AND id != ?', [slug, id])) {
        slug = `${baseSlug}-${counter++}`;
      }
    }

    await runQuery(`
      UPDATE categories SET
        parent_id = ?,
        name = ?,
        slug = ?,
        description = ?,
        image_url = ?,
        display_order = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [
      parent_id !== undefined ? (parent_id ? parseInt(parent_id, 10) : null) : existing.parent_id,
      name || existing.name,
      slug,
      description !== undefined ? description : existing.description,
      image_url !== undefined ? image_url : existing.image_url,
      display_order !== undefined ? parseInt(display_order, 10) : existing.display_order,
      id
    ]);

    return res.json({
      success: true,
      message: 'Category updated successfully.'
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/categories/:id (Admin - Protected if contains subcategories or products)
router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;

    const subCheck = await queryOne('SELECT COUNT(*) as count FROM categories WHERE parent_id = ?', [id]);
    if (subCheck && subCheck.count > 0) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete category: It contains sub-categories. Reassign or delete sub-categories first.'
      });
    }

    const prodCheck = await queryOne('SELECT COUNT(*) as count FROM products WHERE category_id = ?', [id]);
    if (prodCheck && prodCheck.count > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete category: It contains ${prodCheck.count} product(s). Reassign or delete products first.`
      });
    }

    await runQuery('DELETE FROM categories WHERE id = ?', [id]);

    return res.json({
      success: true,
      message: 'Category deleted successfully.'
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
