# R R Traders — Sanitaryware & Bathroom Fittings Website

A full-stack business website and admin dashboard for **R R Traders**, a sanitaryware and bathroom fittings business established in 2000 in Anand, Gujarat, India.

Visitors can browse categories and products, search by name, SKU or category, and send product inquiries. The administrator manages products, categories, brands, images, inquiries, page content and business settings from a protected dashboard, with no source-code edits required.

> **Business address (initial value, editable in admin):**
> Swaminarayan Shopping Center, Behind Pioneer School, Bhalej Road, Anand, Gujarat, India.
>
> Phone, email, social links and map location are **not pre-filled**. Set them in **Admin → Business Settings**.

---

## Table of Contents

1. [Features](#1-features)
2. [Tech Stack](#2-tech-stack)
3. [Project Structure](#3-project-structure)
4. [Prerequisites](#4-prerequisites)
5. [Installation](#5-installation)
6. [Environment Variables](#6-environment-variables)
7. [Database Setup](#7-database-setup)
8. [Creating the First Administrator](#8-creating-the-first-administrator)
9. [Running in Development](#9-running-in-development)
10. [Routes](#10-routes)
11. [REST API Reference](#11-rest-api-reference)
12. [Admin Guide](#12-admin-guide)
13. [Image Uploads & Media Library](#13-image-uploads--media-library)
14. [Security](#14-security)
15. [SEO](#15-seo)
16. [Performance](#16-performance)
17. [Testing](#17-testing)
18. [Production Deployment](#18-production-deployment)
19. [Database Backup & Restore](#19-database-backup--restore)
20. [Troubleshooting](#20-troubleshooting)
21. [Content Guidelines](#21-content-guidelines)

---

## 1. Features

**Public website**
- Home, About Us, Products, Product Details, Category listing, Services, Inquiry, Contact Us
- Hero section, dynamic category cards, featured products, brand logo carousel, "Why Choose Us", inquiry call-to-action
- Product catalog with search (name / SKU / category), category sidebar, sorting (A–Z, Z–A, newest) and pagination
- Product detail page with breadcrumbs, image gallery with thumbnails and lightbox, related products
- Inquiry form that auto-fills product name and SKU when opened from a product page
- Responsive layout with a hamburger menu on mobile

**Admin dashboard (`/admin`)**
- Secure login, logout, change password
- Overview cards: total / published / featured products, categories, inquiries
- Products: create, edit, publish / unpublish, feature, delete (with confirmation), search and filter
- Categories: parent / sub-categories, images, ordering, auto-generated slugs, deletion protection
- Brands: add, edit, delete, reorder, publish / unpublish
- Media Library: upload, search, preview, edit alt text, safe delete
- Inquiries: view, update status, add follow-up notes
- Website Pages: edit About and Services content
- Business Settings: name, logo, address, phone, email, description, social links, opening hours

**Prices are optional.** Prices appear publicly only if entered and enabled. Otherwise an inquiry button is shown instead.

---

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, React Router, HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MySQL 8 |
| Auth | bcrypt password hashing, HTTP-only session cookie, role-based access control |
| Uploads | multer (upload), sharp (resize / compress) |
| Validation | Server-side schema validation on all inputs |

---

## 3. Project Structure

```
rr-traders/
├── README.md
├── .gitignore
├── backend/
│   ├── package.json
│   ├── .env.example
│   ├── src/
│   │   ├── server.js            # App entry point
│   │   ├── app.js               # Express app, middleware, routes
│   │   ├── config/              # DB pool, env loading
│   │   ├── middleware/          # auth, role check, rate limit, CSRF, validation, errors
│   │   ├── routes/              # auth, products, categories, brands, inquiries, settings, media, pages, seo
│   │   ├── controllers/
│   │   ├── services/            # business logic, image processing, slug generation
│   │   ├── utils/
│   │   └── scripts/
│   │       ├── migrate.js       # Runs SQL migrations
│   │       ├── seed.js          # Inserts clearly labelled sample data
│   │       └── create-admin.js  # Creates admin from env / prompt
│   └── uploads/                 # Uploaded images (git-ignored)
├── frontend/
│   ├── package.json
│   ├── index.html
│   ├── vite.config.js
│   ├── public/                  # favicon, placeholder images
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── api/                 # API client
│       ├── components/          # Header, Footer, ProductCard, Carousel, Gallery, forms
│       ├── pages/               # Public pages
│       ├── admin/               # Admin layout and pages
│       └── styles/
└── database/
    ├── schema.sql               # Full schema
    ├── migrations/              # Ordered migration files
    └── seed.sql                 # Sample data (placeholders only)
```

---

## 4. Prerequisites

- **Node.js** 18 or newer (20 LTS recommended)
- **npm** 9 or newer
- **MySQL** 8.0 or newer (or MariaDB 10.6+)
- **Git** (optional)

Check versions:

```bash
node -v
npm -v
mysql --version
```

---

## 5. Installation

```bash
# 1. Get the project
cd rr-traders

# 2. Install backend dependencies
cd backend
npm install

# 3. Install frontend dependencies
cd ../frontend
npm install
```

Then configure the environment ([section 6](#6-environment-variables)) and set up the database ([section 7](#7-database-setup)).

---

## 6. Environment Variables

Copy the example file and edit it:

```bash
cd backend
cp .env.example .env
```

`backend/.env.example`:

```env
# --- Application ---
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
SITE_URL=http://localhost:5173

# --- Database ---
DB_HOST=localhost
DB_PORT=3306
DB_USER=rr_traders_user
DB_PASSWORD=change_this_password
DB_NAME=rr_traders

# --- Security ---
# Generate with: node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
SESSION_SECRET=replace_with_a_long_random_string
COOKIE_SECURE=false          # set to true in production (HTTPS)
BCRYPT_ROUNDS=12
LOGIN_RATE_LIMIT_MAX=5       # attempts
LOGIN_RATE_LIMIT_WINDOW_MIN=15

# --- Uploads ---
UPLOAD_DIR=uploads
MAX_UPLOAD_MB=5

# --- Optional inquiry email notification ---
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=

# --- Initial admin (used only by the create-admin script) ---
ADMIN_USERNAME=
ADMIN_EMAIL=
ADMIN_PASSWORD=
```

Frontend (`frontend/.env`, optional):

```env
VITE_API_URL=http://localhost:5000/api
```

**Never commit `.env`.** No secrets belong in frontend code.

---

## 7. Database Setup

### 7.1 Create the database and user

```bash
mysql -u root -p
```

```sql
CREATE DATABASE rr_traders CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'rr_traders_user'@'localhost' IDENTIFIED BY 'change_this_password';
GRANT ALL PRIVILEGES ON rr_traders.* TO 'rr_traders_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

Use a strong password and put the same values in `backend/.env`.

### 7.2 Create the tables

Option A, using the migration script (recommended):

```bash
cd backend
npm run migrate
```

Option B, importing the schema directly:

```bash
mysql -u rr_traders_user -p rr_traders < ../database/schema.sql
```

### 7.3 Tables

| Table | Purpose |
|---|---|
| `users` | Administrator accounts (hashed passwords, role) |
| `categories` | Categories with `parent_id` for sub-categories, slug, image, order |
| `products` | Product data; unique `slug`; unique `sku` when supplied; status and featured flag |
| `product_images` | Gallery images with alt text and order |
| `brands` | Brand name, logo, URL, order, status |
| `inquiries` | Customer inquiries with status and admin notes |
| `website_settings` | Key/value store for business settings and page content |

Foreign keys, indexes (slug, SKU, category, status) and a unique constraint on SKU are defined in the schema. Multi-step writes (for example, creating a product with images) use transactions.

### 7.4 Sample data (optional)

```bash
cd backend
npm run seed
```

This inserts clearly labelled **sample** content only:

| Product | SKU | Category | Description |
|---|---|---|---|
| Bibcock CBZ-8811 | cbz-8811 | Faucets | Bibcock with wall flange. |
| Pillar Cock | — | Faucets | Product description to be completed by the administrator. |
| Glass Vanity | — | Bathroom Furniture | Product description to be completed by the administrator. |

The seed also creates the example category tree (Bathroom Furniture → Glass / Wooden / Premium Designer Vanity; Bathroom Fittings → Faucets, Pillar Cock, Bibcock, Showers; Bath Accessories → Bathroom Accessories, Bathroom Storage).

No prices, specifications, warranty terms or manufacturer details are invented. Placeholder images are labelled as placeholders. Replace or delete all sample data from the admin dashboard before going live.

---

## 8. Creating the First Administrator

Public registration is disabled. There is no default password. Create the first admin with the script:

```bash
cd backend
# Set ADMIN_USERNAME, ADMIN_EMAIL, ADMIN_PASSWORD in .env first, or run interactively:
npm run create-admin
```

Use a strong password (at least 12 characters). Remove `ADMIN_PASSWORD` from `.env` after the account is created.

---

## 9. Running in Development

Open two terminals.

**Terminal 1 — backend (http://localhost:5000):**

```bash
cd backend
npm run dev
```

**Terminal 2 — frontend (http://localhost:5173):**

```bash
cd frontend
npm run dev
```

Then open:

- Website: http://localhost:5173
- Admin login: http://localhost:5173/admin/login

### npm scripts

| Location | Command | Description |
|---|---|---|
| backend | `npm run dev` | Start API with auto-reload |
| backend | `npm start` | Start API (production) |
| backend | `npm run migrate` | Create / update database tables |
| backend | `npm run seed` | Insert sample data |
| backend | `npm run create-admin` | Create an administrator |
| backend | `npm test` | Run backend tests |
| frontend | `npm run dev` | Start dev server |
| frontend | `npm run build` | Production build into `dist/` |
| frontend | `npm run preview` | Preview the production build |

---

## 10. Routes

**Public**

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About Us |
| `/products` | Product catalog |
| `/products/:slug` | Product details |
| `/categories/:slug` | Category products |
| `/services` | Services |
| `/inquiry` | Inquiry form |
| `/contact` | Contact Us |

**Admin (authentication required, except login)**

| Route | Page |
|---|---|
| `/admin/login` | Login |
| `/admin` | Dashboard |
| `/admin/products` | Product list |
| `/admin/products/new` | Add product |
| `/admin/products/:id/edit` | Edit product |
| `/admin/categories` | Categories |
| `/admin/brands` | Brands |
| `/admin/media` | Media Library |
| `/admin/inquiries` | Inquiries |
| `/admin/pages` | Website Pages |
| `/admin/settings` | Business Settings |

---

## 11. REST API Reference

All responses are JSON. Successful responses use `{ "success": true, "data": ... }`; errors use `{ "success": false, "message": "...", "errors": [...] }` with a suitable HTTP status (400, 401, 403, 404, 409, 422, 429, 500).

| Area | Method & Path | Access |
|---|---|---|
| Auth | `POST /api/auth/login` | Public (rate limited) |
| | `POST /api/auth/logout` | Authenticated |
| | `GET /api/auth/me` | Authenticated |
| Products | `GET /api/products` | Public (published only) |
| | `GET /api/products/:slug` | Public (published only) |
| | `POST /api/products` | Admin |
| | `PUT /api/products/:id` | Admin |
| | `DELETE /api/products/:id` | Admin |
| Categories | `GET /api/categories` | Public |
| | `GET /api/categories/:slug` | Public |
| | `POST /api/categories` | Admin |
| | `PUT /api/categories/:id` | Admin |
| | `DELETE /api/categories/:id` | Admin |
| Brands | `GET /api/brands` | Public (published only) |
| | `POST /api/brands` | Admin |
| | `PUT /api/brands/:id` | Admin |
| | `DELETE /api/brands/:id` | Admin |
| Inquiries | `POST /api/inquiries` | Public (spam protected) |
| | `GET /api/inquiries` | Admin |
| | `GET /api/inquiries/:id` | Admin |
| | `PUT /api/inquiries/:id` | Admin |
| Settings | `GET /api/settings/public` | Public (safe keys only) |
| | `PUT /api/settings` | Admin |

**Product listing query parameters** (`GET /api/products`)

| Param | Example | Description |
|---|---|---|
| `page` | `1` | Page number |
| `limit` | `12` | Items per page (capped) |
| `search` | `cbz-8811` | Matches name, SKU, category name |
| `category` | `faucets` | Category slug (includes its sub-categories) |
| `sort` | `name_asc`, `name_desc`, `newest` | Sort order |
| `featured` | `true` | Featured products only |

Admin-only filters such as `status=draft` are honoured only for authenticated administrators.

---

## 12. Admin Guide

**Add a category:** Admin → Product Categories → Add. Choose a parent for a sub-category. The slug is generated automatically and kept unique.

**Delete a category:** blocked while it contains products or sub-categories. Reassign them first.

**Add a product:** Admin → Add New Product. Fill in name, optional SKU (must be unique), category, descriptions, optional prices, brand, and images. Set status to *Published* to show it on the site. Tick *Featured* to show it on the homepage. Leave prices empty (or turn off public pricing) to show an inquiry button instead.

**Manage images:** upload, set the featured image, add gallery images, reorder, edit alt text, replace or remove them from the product form or the Media Library.

**Brands:** Admin → Brands. Add logos you are permitted to use. Drag to reorder. Unpublished brands do not appear in the homepage carousel.

**Inquiries:** Admin → Inquiries. Open an inquiry, change its status (e.g. New → In Progress → Closed) and add follow-up notes.

**Business Settings:** update name, logo, address, phone, email, description, social links and opening hours. Phone, email and map sections on the public site appear only when configured.

**Website Pages:** edit About Us and Services content.

---

## 13. Image Uploads & Media Library

- Allowed types: JPEG, PNG, WebP (file signature checked, not only the extension)
- Maximum size: set by `MAX_UPLOAD_MB` (default 5 MB)
- Executable or unexpected files are rejected; filenames are regenerated randomly
- Each upload is compressed and resized into thumbnail, card and detail sizes
- Deleting an image that is used by published content requires explicit confirmation
- Files are stored in `backend/uploads/` and served from `/uploads/`

Make sure `backend/uploads/` is **included in your server backups**.

---

## 14. Security

- Passwords hashed with bcrypt; no plain-text storage; no hardcoded credentials
- Admin accounts cannot be self-registered
- HTTP-only, SameSite, Secure (in production) session cookies
- Login rate limiting and generic error messages for failed logins
- CSRF protection for state-changing requests
- Role-based authorization on every admin endpoint
- Parameterized SQL queries (no string-built SQL)
- Input validation on the server for every endpoint; output escaping on the client
- Security headers via Helmet; CORS restricted to `CLIENT_URL`
- Inquiry spam protection: honeypot field, per-IP rate limit, and optional CAPTCHA
- Unpublished products and customer inquiries are never exposed publicly
- Secrets live only in environment variables
- HTTPS required in production

---

## 15. SEO

- Clean, unique URLs based on slugs
- Unique `<title>` and meta description per page and product
- Canonical URLs, Open Graph tags, and JSON-LD structured data (LocalBusiness, Product, BreadcrumbList)
- Auto-generated `/sitemap.xml` and `/robots.txt`
- Descriptive image alt text
- No fabricated reviews or ratings

---

## 16. Performance

- Responsive images (multiple sizes) with `srcset`, lazy loading below the fold
- Server-side pagination and indexed queries
- Short-term caching for public category / settings endpoints
- Gzip / Brotli compression and long cache headers for static assets
- Minified, code-split production build

---

## 17. Testing

Run automated tests where provided:

```bash
cd backend && npm test
```

Manual end-to-end checklist:

| # | Workflow | Pass |
|---|---|---|
| 1 | Administrator login | ☐ |
| 2 | Invalid login rejected | ☐ |
| 3 | Create a category | ☐ |
| 4 | Create a subcategory | ☐ |
| 5 | Upload a product image | ☐ |
| 6 | Create a product | ☐ |
| 7 | Assign a category to a product | ☐ |
| 8 | Publish and unpublish a product | ☐ |
| 9 | Edit a product | ☐ |
| 10 | Search by product name | ☐ |
| 11 | Search by SKU | ☐ |
| 12 | Filter products by category | ☐ |
| 13 | View an individual product page | ☐ |
| 14 | Submit a customer inquiry | ☐ |
| 15 | View the inquiry in the dashboard | ☐ |
| 16 | Edit business settings | ☐ |
| 17 | Display on mobile devices (e.g. 360px, 768px, 1280px) | ☐ |
| 18 | Unauthorized admin actions blocked (no cookie → 401, wrong role → 403) | ☐ |

Quick unauthorized-access check:

```bash
curl -i -X POST http://localhost:5000/api/products -H "Content-Type: application/json" -d '{"name":"x"}'
# Expected: 401 Unauthorized
```

---

## 18. Production Deployment

The steps below assume an Ubuntu server with a domain name pointing to it.

### 18.1 Server setup

```bash
sudo apt update && sudo apt install -y nginx mysql-server git
# Install Node.js 20 LTS (e.g. via NodeSource), then:
sudo npm install -g pm2
```

Create the database and user as in [section 7](#7-database-setup), using a strong password.

### 18.2 Deploy the code

```bash
cd /var/www
git clone <your-repo-url> rr-traders
cd rr-traders/backend
npm ci --omit=dev
cp .env.example .env     # then edit for production
```

Production `.env` essentials:

```env
NODE_ENV=production
PORT=5000
CLIENT_URL=https://your-domain.com
SITE_URL=https://your-domain.com
COOKIE_SECURE=true
SESSION_SECRET=<long random value>
```

```bash
npm run migrate
npm run create-admin
```

### 18.3 Build the frontend

```bash
cd ../frontend
npm ci
VITE_API_URL=/api npm run build
```

### 18.4 Run the API with PM2

```bash
cd ../backend
pm2 start src/server.js --name rr-traders-api
pm2 save
pm2 startup
```

### 18.5 Nginx configuration

`/etc/nginx/sites-available/rr-traders`:

```nginx
server {
    server_name your-domain.com www.your-domain.com;

    root /var/www/rr-traders/frontend/dist;
    index index.html;
    client_max_body_size 10M;

    location /api/ {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /uploads/ {
        alias /var/www/rr-traders/backend/uploads/;
        expires 30d;
        add_header Cache-Control "public";
    }

    location = /sitemap.xml { proxy_pass http://127.0.0.1:5000; }
    location = /robots.txt  { proxy_pass http://127.0.0.1:5000; }

    location / {
        try_files $uri /index.html;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/rr-traders /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

> Because the backend sits behind a proxy, ensure Express is configured with `trust proxy` in production so rate limiting and secure cookies work correctly.

### 18.6 Enable HTTPS

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

### 18.7 Post-deployment checklist

- [ ] HTTPS works and HTTP redirects to HTTPS
- [ ] `COOKIE_SECURE=true` and a strong `SESSION_SECRET` are set
- [ ] Sample data removed or replaced
- [ ] Real logo, phone, email and opening hours entered in Business Settings
- [ ] Map location added only if verified
- [ ] Database backups scheduled ([section 19](#19-database-backup--restore))
- [ ] Firewall allows only 80 / 443 / SSH; MySQL is not publicly exposed

### 18.8 Updating the site

```bash
cd /var/www/rr-traders && git pull
cd backend && npm ci --omit=dev && npm run migrate && pm2 restart rr-traders-api
cd ../frontend && npm ci && VITE_API_URL=/api npm run build
```

---

## 19. Database Backup & Restore

**Manual backup**

```bash
mysqldump -u rr_traders_user -p --single-transaction --routines rr_traders > rr_traders_$(date +%F).sql
```

**Restore**

```bash
mysql -u rr_traders_user -p rr_traders < rr_traders_2025-01-01.sql
```

**Daily automated backup (cron)** — store credentials in `~/.my.cnf` (permissions `600`) instead of on the command line:

```bash
crontab -e
```

```cron
0 2 * * * mysqldump --single-transaction rr_traders | gzip > /var/backups/rr_traders_$(date +\%F).sql.gz
0 3 * * * find /var/backups -name "rr_traders_*.sql.gz" -mtime +14 -delete
```

**Also back up the uploads folder:**

```bash
tar -czf uploads_$(date +%F).tar.gz /var/www/rr-traders/backend/uploads
```

Copy backups to a second location (another server or cloud storage) and test a restore periodically.

---

## 20. Troubleshooting

| Problem | Likely cause / fix |
|---|---|
| `ER_ACCESS_DENIED_ERROR` | Wrong `DB_USER` / `DB_PASSWORD`, or the user lacks privileges |
| `ECONNREFUSED` to MySQL | MySQL is not running: `sudo systemctl start mysql` |
| Cannot log in on production | `COOKIE_SECURE=true` requires HTTPS; check `trust proxy` and `CLIENT_URL` |
| Too many login attempts (429) | Rate limit reached; wait for the window to expire |
| Upload rejected | File type not JPEG / PNG / WebP, or larger than `MAX_UPLOAD_MB` |
| Images missing after deploy | Check the Nginx `/uploads/` alias path and folder permissions |
| 404 on page refresh | Nginx needs `try_files $uri /index.html;` |
| Inquiry emails not sent | SMTP settings blank or wrong; inquiries are still saved in the database |
| Duplicate SKU error | SKUs must be unique; use another SKU or leave it empty |

---

## 21. Content Guidelines

- Do not invent phone numbers, emails, social accounts, prices, specifications, warranties or manufacturer details. Enter only verified information.
- Use brand logos only with permission or another valid basis.
- Advertise only services the business actually provides.
- Do not add fabricated reviews or ratings.
- Replace all placeholder images and sample content with real business data before launch.

---

## License & Ownership

Website content, logo and business information belong to **R R Traders**. Third-party libraries are used under their respective open-source licenses.
