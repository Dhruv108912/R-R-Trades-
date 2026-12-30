const express = require('express');
const router = express.Router();
const { queryAll } = require('../config/db');

// GET /sitemap.xml
router.get('/sitemap.xml', async (req, res, next) => {
  try {
    const siteUrl = process.env.SITE_URL || 'http://localhost:5173';
    
    const products = await queryAll('SELECT slug, updated_at FROM products WHERE is_published = 1');
    const categories = await queryAll('SELECT slug, updated_at FROM categories');
    
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    const staticUrls = ['', '/about', '/products', '/services', '/inquiry', '/contact'];
    staticUrls.forEach(path => {
      xml += `  <url>\n    <loc>${siteUrl}${path}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${path === '' ? '1.0' : '0.8'}</priority>\n  </url>\n`;
    });

    categories.forEach(c => {
      xml += `  <url>\n    <loc>${siteUrl}/categories/${c.slug}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
    });

    products.forEach(p => {
      xml += `  <url>\n    <loc>${siteUrl}/products/${p.slug}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n`;
    });

    xml += `</urlset>`;

    res.header('Content-Type', 'application/xml');
    return res.send(xml);
  } catch (err) {
    next(err);
  }
});

// GET /robots.txt
router.get('/robots.txt', (req, res) => {
  const siteUrl = process.env.SITE_URL || 'http://localhost:5173';
  const txt = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/admin

Sitemap: ${siteUrl}/sitemap.xml
`;
  res.header('Content-Type', 'text/plain');
  return res.send(txt);
});

module.exports = router;
