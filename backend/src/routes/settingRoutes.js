const express = require('express');
const router = express.Router();
const { queryAll, queryOne, runQuery } = require('../config/db');
const { requireAdmin } = require('../middleware/auth');

// GET /api/settings/public
router.get('/public', async (req, res, next) => {
  try {
    const settingsRows = await queryAll('SELECT setting_key, setting_value FROM website_settings');
    const settings = {};
    settingsRows.forEach(row => {
      settings[row.setting_key] = row.setting_value;
    });

    return res.json({
      success: true,
      data: settings
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/settings (Admin)
router.get('/', requireAdmin, async (req, res, next) => {
  try {
    const settingsRows = await queryAll('SELECT setting_key, setting_value FROM website_settings');
    const settings = {};
    settingsRows.forEach(row => {
      settings[row.setting_key] = row.setting_value;
    });

    return res.json({
      success: true,
      data: settings
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/settings (Admin)
router.put('/', requireAdmin, async (req, res, next) => {
  try {
    const settingsObj = req.body;
    for (const [key, value] of Object.entries(settingsObj)) {
      const valStr = value !== null && value !== undefined ? String(value) : '';
      const existing = await queryOne('SELECT setting_key FROM website_settings WHERE setting_key = ?', [key]);
      if (existing) {
        await runQuery('UPDATE website_settings SET setting_value = ?, updated_at = CURRENT_TIMESTAMP WHERE setting_key = ?', [valStr, key]);
      } else {
        await runQuery('INSERT INTO website_settings (setting_key, setting_value) VALUES (?, ?)', [key, valStr]);
      }
    }

    return res.json({
      success: true,
      message: 'Website settings updated successfully.'
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
