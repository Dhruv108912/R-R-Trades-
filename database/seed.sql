-- Seed data for R R Traders

INSERT INTO categories (id, parent_id, name, slug, description, image_url, display_order) VALUES
(1, NULL, 'Bathroom Fittings', 'bathroom-fittings', 'Premium faucets, showers, and sanitary fittings.', '/uploads/cat_faucets.jpg', 1),
(2, 1, 'Faucets', 'faucets', 'Designer brass and chrome faucets for basins and sinks.', '/uploads/cat_faucets.jpg', 1),
(3, 1, 'Showers', 'showers', 'Overhead rain showers, hand showers, and shower panels.', '/uploads/cat_showers.jpg', 2),
(4, NULL, 'Bathroom Furniture', 'bathroom-furniture', 'Elegant vanities, mirrors, and storage cabinets.', '/uploads/cat_furniture.jpg', 2),
(5, 4, 'Glass Vanity', 'glass-vanity', 'Toughened glass bathroom vanities with wash basins.', '/uploads/sample_glass_vanity.jpg', 1),
(6, 4, 'Wooden Vanity', 'wooden-vanity', 'Waterproof engineered wood vanity sets.', '/uploads/cat_furniture.jpg', 2),
(7, NULL, 'Bath Accessories', 'bath-accessories', 'Towel rods, soap dispensers, paper holders, and hooks.', '/uploads/cat_accessories.jpg', 3);

INSERT INTO brands (id, name, slug, website_url, display_order, is_published) VALUES
(1, 'Jaguar', 'jaguar', 'https://www.jaquar.com', 1, 1),
(2, 'Hindware', 'hindware', 'https://www.hindware.com', 2, 1),
(3, 'Cera', 'cera', 'https://www.cera-india.com', 3, 1),
(4, 'Kohler', 'kohler', 'https://www.kohler.co.in', 4, 1),
(5, 'Century', 'century', 'https://www.centuryply.com', 5, 1);

INSERT INTO products (id, category_id, brand_id, name, slug, sku, short_description, description, price, show_price, is_published, is_featured) VALUES
(1, 2, 1, 'Bibcock CBZ-8811', 'bibcock-cbz-8811', 'cbz-8811', 'Heavy-duty brass bibcock with wall flange and chrome finish.', 'Premium quality brass bibcock tap featuring a high-gloss chrome finish, wall flange, and high-durability ceramic cartridge for smooth water flow.', 1450.00, 1, 1, 1),
(2, 2, 2, 'Pillar Cock Designer', 'pillar-cock-designer', 'pc-des-02', 'Sleek basin pillar cock tap with ergonomic lever handle.', 'Modern pillar cock suitable for table top and under-counter wash basins. Made of anti-corrosive solid brass.', 1890.00, 0, 1, 1),
(3, 5, 3, 'Glass Vanity Luxury Set', 'glass-vanity-luxury-set', 'gv-lux-90', 'Toughened glass vanity set with counter basin and LED mirror.', 'Complete luxury bathroom furniture package featuring a tempered glass counter top, vessel wash basin, stainless steel bracket, and matching mirror.', 14500.00, 0, 1, 1),
(4, 3, 1, 'Overhead Rain Shower 8-Inch', 'overhead-rain-shower-8-inch', 'sh-rain-08', 'Ultra-slim stainless steel 304 rain shower head.', '8-inch square overhead rain shower head with self-cleaning silicone nozzles for equal water distribution and luxurious rainfall bath experience.', 2200.00, 1, 1, 1),
(5, 7, 2, 'Stainless Steel Towel Rack', 'ss-towel-rack', 'acc-tr-24', 'Foldable 24-inch bathroom towel rack with lower hooks.', 'Multi-purpose 304 grade stainless steel towel rack featuring a top shelf for clean towels and lower bar with hanging hooks.', 1250.00, 1, 1, 1),
(6, 1, 4, 'Table Top Ceramic Wash Basin', 'table-top-ceramic-wash-basin', 'wb-tt-06', 'Glossy white contemporary ceramic vessel basin.', 'Premium glaze finish ceramic table top wash basin with anti-bacterial coating, easy to clean surface and stain resistance.', 3800.00, 1, 1, 1),
(7, 1, 3, 'Wall Hung Rimless Commode', 'wall-hung-rimless-commode', 'wc-wh-07', 'Rimless dual-flush wall hung toilet with soft-close seat.', 'Sleek wall mounted European water closet with silent tornado flush and UF soft close hydraulic seat cover.', 9500.00, 1, 1, 1);

INSERT INTO product_images (product_id, image_url, alt_text, display_order, is_primary) VALUES
(1, '/uploads/sample_bibcock.jpg', 'Bibcock CBZ-8811 Chrome Tap', 1, 1),
(2, '/uploads/sample_pillar_cock.jpg', 'Pillar Cock Designer Basin Tap', 1, 1),
(3, '/uploads/sample_glass_vanity.jpg', 'Glass Vanity Luxury Set', 1, 1),
(4, '/uploads/sample_rain_shower.jpg', 'Overhead Rain Shower Head 8-Inch', 1, 1),
(5, '/uploads/sample_towel_rack.jpg', 'Stainless Steel Towel Rack', 1, 1),
(6, '/uploads/sample_wash_basin.jpg', 'Table Top Ceramic Wash Basin', 1, 1),
(7, '/uploads/sample_commode.jpg', 'Wall Hung Rimless Commode', 1, 1);

INSERT INTO website_settings (setting_key, setting_value) VALUES
('business_name', 'R R Traders'),
('tagline', 'Sanitaryware & Bathroom Fittings'),
('established_year', '2000'),
('address', 'Swaminarayan Shopping Center, Behind Pioneer School, Bhalej Road, Anand, Gujarat, India'),
('phone', '+91 98243 30953'),
('email', 'info@rrtraders.com'),
('description', 'Established in 2000 in Anand, Gujarat, R R Traders is a trusted supplier of premium sanitaryware, bathroom fittings, luxury vanities, showers, and architectural hardware.'),
('opening_hours', 'Monday – Saturday: 9:00 AM – 8:00 PM (Sunday Closed)'),
('map_embed_url', ''),
('facebook_url', ''),
('instagram_url', ''),
('whatsapp_number', '+919824330953');

INSERT INTO website_pages (slug, title, content, meta_description) VALUES
('about', 'About Us', '<h2>Welcome to R R Traders</h2><p>Established in the year 2000 in Anand, Gujarat, <strong>R R Traders</strong> has been providing top-quality sanitaryware, bathroom fittings, ceramic items, and bathroom accessories for over two decades.</p><p>We pride ourselves on offering products from leading brands alongside custom vanity solutions tailored to modern residential and commercial buildings.</p><h3>Why Choose Us?</h3><ul><li>Over 20+ years of trusted market presence in Anand and surrounding regions</li><li>Wide selection of faucets, sanitaryware, glass/wooden vanities, and shower systems</li><li>Competitive business pricing with dedicated customer guidance</li><li>High-durability materials and authentic manufacturer warranties</li></ul>', 'Learn about R R Traders, Anand Gujarat — trusted sanitaryware and bathroom fittings dealer since 2000.'),
('services', 'Our Services', '<h2>Services Offered by R R Traders</h2><p>We provide comprehensive bathroom product selection assistance and commercial supply support for homeowners, contractors, interior designers, and builders.</p><div class="service-grid"><div><h3>1. Retail & Wholesale Supply</h3><p>Direct supply of certified faucets, sanitary items, tiles, and fittings for individual homes and bulk construction projects.</p></div><div><h3>2. Custom Vanity Selection</h3><p>Expert consultation on glass, wooden, and luxury designer vanities matched to your bathroom layout and color themes.</p></div><div><h3>3. Product Guidance & Specs</h3><p>Assistance in choosing compatible plumbing fittings, water pressure requirements, and warranty verification.</p></div></div>', 'Explore services provided by R R Traders in Anand including wholesale sanitaryware, custom vanity consultation, and fitting guidance.');
