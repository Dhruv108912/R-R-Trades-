const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');
const upload = require('../middleware/upload');
const { requireAdmin } = require('../middleware/auth');
const { queryAll, queryOne } = require('../config/db');

// POST /api/media/upload (Admin)
router.post('/upload', requireAdmin, upload.array('files', 10), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ success: false, message: 'No files uploaded.' });
  }

  const uploadedFiles = req.files.map(file => ({
    filename: file.filename,
    url: `/uploads/${file.filename}`,
    size: file.size,
    mimetype: file.mimetype
  }));

  return res.status(201).json({
    success: true,
    message: 'Files uploaded successfully.',
    data: uploadedFiles
  });
});

// GET /api/media (Admin - List uploaded images in /uploads folder)
router.get('/', requireAdmin, (req, res) => {
  const uploadsDir = path.join(__dirname, '../../uploads');
  if (!fs.existsSync(uploadsDir)) {
    return res.json({ success: true, data: [] });
  }

  const files = fs.readdirSync(uploadsDir)
    .filter(f => !f.startsWith('.'))
    .map(filename => {
      const stats = fs.statSync(path.join(uploadsDir, filename));
      return {
        filename,
        url: `/uploads/${filename}`,
        size: stats.size,
        createdAt: stats.birthtime
      };
    })
    .sort((a, b) => b.createdAt - a.createdAt);

  return res.json({ success: true, data: files });
});

// DELETE /api/media/:filename (Admin)
router.delete('/:filename', requireAdmin, async (req, res, next) => {
  try {
    const { filename } = req.params;
    const safeFilename = path.basename(filename);
    const filePath = path.join(__dirname, '../../uploads', safeFilename);
    const mediaUrl = `/uploads/${safeFilename}`;

    // Check if in use by product_images, categories, or brands
    const inProducts = await queryOne('SELECT COUNT(*) as count FROM product_images WHERE image_url = ?', [mediaUrl]);
    const inCategories = await queryOne('SELECT COUNT(*) as count FROM categories WHERE image_url = ?', [mediaUrl]);
    const inBrands = await queryOne('SELECT COUNT(*) as count FROM brands WHERE logo_url = ?', [mediaUrl]);

    const totalUsage = (inProducts?.count || 0) + (inCategories?.count || 0) + (inBrands?.count || 0);

    if (totalUsage > 0 && req.query.force !== 'true') {
      return res.status(409).json({
        success: false,
        inUse: true,
        message: `Image is currently referenced in ${totalUsage} content item(s). Confirm deletion with force=true.`
      });
    }

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    return res.json({ success: true, message: 'Media deleted successfully.' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
