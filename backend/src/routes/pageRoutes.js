const express = require('express');
const router = express.Router();
const { queryAll, queryOne, runQuery } = require('../config/db');
const { requireAdmin } = require('../middleware/auth');

// GET /api/pages/:slug (Public)
router.get('/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;
    const page = await queryOne('SELECT * FROM website_pages WHERE slug = ?', [slug]);
    if (!page) {
      return res.status(404).json({ success: false, message: 'Page not found.' });
    }
    return res.json({ success: true, data: page });
  } catch (err) {
    next(err);
  }
});

// GET /api/pages (Admin)
router.get('/', requireAdmin, async (req, res, next) => {
  try {
    const pages = await queryAll('SELECT * FROM website_pages ORDER BY slug ASC');
    return res.json({ success: true, data: pages });
  } catch (err) {
    next(err);
  }
});

// PUT /api/pages/:slug (Admin)
router.put('/:slug', requireAdmin, async (req, res, next) => {
  try {
    const { slug } = req.params;
    const { title, content, meta_description } = req.body;

    const existing = await queryOne('SELECT slug FROM website_pages WHERE slug = ?', [slug]);
    if (existing) {
      await runQuery(`
        UPDATE website_pages SET
          title = ?,
          content = ?,
          meta_description = ?,
          updated_at = CURRENT_TIMESTAMP
        WHERE slug = ?
      `, [title, content, meta_description || '', slug]);
    } else {
      await runQuery(`
        INSERT INTO website_pages (slug, title, content, meta_description)
        VALUES (?, ?, ?, ?)
      `, [slug, title || slug, content || '', meta_description || '']);
    }

    return res.json({ success: true, message: 'Page saved successfully.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
