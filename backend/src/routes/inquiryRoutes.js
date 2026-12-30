const express = require('express');
const router = express.Router();
const { queryAll, queryOne, runQuery } = require('../config/db');
const { requireAdmin } = require('../middleware/auth');

// POST /api/inquiries (Public)
router.post('/', async (req, res, next) => {
  try {
    const { product_id, customer_name, email, phone, subject, message, product_name, product_sku, website_url_honeypot } = req.body;

    // Honeypot check for spam bots
    if (website_url_honeypot) {
      return res.json({ success: true, message: 'Inquiry received.' });
    }

    if (!customer_name || !email || !phone || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, phone, and message are required.'
      });
    }

    const ip = req.ip || req.headers['x-forwarded-for'] || '';

    const result = await runQuery(`
      INSERT INTO inquiries (product_id, customer_name, email, phone, subject, message, product_name, product_sku, ip_address, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')
    `, [
      product_id ? parseInt(product_id, 10) : null,
      customer_name.trim(),
      email.trim(),
      phone.trim(),
      subject ? subject.trim() : 'Website Inquiry',
      message.trim(),
      product_name || '',
      product_sku || '',
      ip
    ]);

    return res.status(201).json({
      success: true,
      message: 'Thank you for your inquiry! Our team at R R Traders will contact you shortly.',
      data: { id: result.lastID }
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/inquiries (Admin)
router.get('/', requireAdmin, async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const offset = (Math.max(1, parseInt(page, 10)) - 1) * parseInt(limit, 10);

    let where = '';
    let params = [];
    if (status) {
      where = 'WHERE status = ?';
      params.push(status);
    }

    const countResult = await queryOne(`SELECT COUNT(*) as total FROM inquiries ${where}`, params);
    const total = countResult ? countResult.total : 0;

    const inquiries = await queryAll(`
      SELECT * FROM inquiries 
      ${where}
      ORDER BY id DESC
      LIMIT ? OFFSET ?
    `, [...params, parseInt(limit, 10), offset]);

    return res.json({
      success: true,
      data: inquiries,
      pagination: {
        total,
        page: parseInt(page, 10),
        limit: parseInt(limit, 10)
      }
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/inquiries/:id (Admin)
router.get('/:id', requireAdmin, async (req, res, next) => {
  try {
    const inquiry = await queryOne('SELECT * FROM inquiries WHERE id = ?', [req.params.id]);
    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry not found.' });
    }
    return res.json({ success: true, data: inquiry });
  } catch (err) {
    next(err);
  }
});

// PUT /api/inquiries/:id (Admin)
router.put('/:id', requireAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, admin_notes } = req.body;

    const existing = await queryOne('SELECT * FROM inquiries WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Inquiry not found.' });
    }

    await runQuery(`
      UPDATE inquiries SET
        status = ?,
        admin_notes = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [
      status || existing.status,
      admin_notes !== undefined ? admin_notes : existing.admin_notes,
      id
    ]);

    return res.json({ success: true, message: 'Inquiry status updated.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
