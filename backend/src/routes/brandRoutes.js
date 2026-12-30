const express = require('express');
const router = express.Router();
const { queryAll, queryOne, runQuery } = require('../config/db');
const { requireAdmin } = require('../middleware/auth');
const { slugify } = require('../services/slug');

// GET /api/brands
router.get('/', async (req, res, next) => {
  try {
    const isAdmin = req.session && req.session.user && req.session.user.role === 'admin';
    const sql = `
      SELECT * FROM brands 
      ${!isAdmin ? 'WHERE is_published = 1' : ''}
      ORDER BY display_order ASC, name ASC
    `;
    const brands = await queryAll(sql);
    return res.json({ success: true, data: brands });
  } catch (err) {
    next(err);
  }
});

// POST /api/brands (Admin)
router.post('/', requireAdmin, async (req, res, next) => {
  try {
    const { name, logo_url, website_url, display_order, is_published } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Brand name is required.' });
    }

    let baseSlug = slugify(name);
    let slug = baseSlug;
    let counter = 1;
    while (await queryOne('SELECT id FROM brands WHERE slug = ?', [slug])) {
      slug = `${baseSlug}-${counter++}`;
    }

    const result = await runQuery(`
      INSERT INTO brands (name, slug, logo_url, website_url, display_order, is_published)
      VALUES (?, ?, ?, ?, ?, ?)
    `, [
      name,
      slug,
      logo_url || null,
      website_url || null,
      display_order ? parseInt(display_order, 10) : 0,
      is_published !== undefined ? (is_published ? 1 : 0) : 1
    ]);

    return res.status(201).json({
      success: true,
      message: 'Brand created successfully.',
      data: { id: result.lastID, slug }
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/brands/:id (Admin)
router.put('/:id', requireAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, logo_url, website_url, display_order, is_published } = req.body;

    const existing = await queryOne('SELECT * FROM brands WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Brand not found.' });
    }

    let slug = existing.slug;
    if (name && name !== existing.name) {
      let baseSlug = slugify(name);
      slug = baseSlug;
      let counter = 1;
      while (await queryOne('SELECT id FROM brands WHERE slug = ? AND id != ?', [slug, id])) {
        slug = `${baseSlug}-${counter++}`;
      }
    }

    await runQuery(`
      UPDATE brands SET
        name = ?,
        slug = ?,
        logo_url = ?,
        website_url = ?,
        display_order = ?,
        is_published = ?
      WHERE id = ?
    `, [
      name || existing.name,
      slug,
      logo_url !== undefined ? logo_url : existing.logo_url,
      website_url !== undefined ? website_url : existing.website_url,
      display_order !== undefined ? parseInt(display_order, 10) : existing.display_order,
      is_published !== undefined ? (is_published ? 1 : 0) : existing.is_published,
      id
    ]);

    return res.json({ success: true, message: 'Brand updated successfully.' });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/brands/:id (Admin)
router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;
    await runQuery('UPDATE products SET brand_id = NULL WHERE brand_id = ?', [id]);
    await runQuery('DELETE FROM brands WHERE id = ?', [id]);
    return res.json({ success: true, message: 'Brand deleted successfully.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
