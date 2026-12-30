import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, Award, ArrowRight, Sparkles, CheckCircle, Package, PhoneCall } from 'lucide-react';
import { api } from '../api';
import ProductCard from '../components/ProductCard';
import BrandCarousel from '../components/BrandCarousel';
import WorksWheelDemo from '../components/WorksWheelDemo';

export default function Home({ onOpenInquiry }) {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    async function loadData() {
      const [catRes, prodRes, brandRes] = await Promise.all([
        api.getCategories(),
        api.getProducts({ featured: 'true', limit: 6 }),
        api.getBrands()
      ]);

      if (catRes.success) setCategories(catRes.data || []);
      if (prodRes.success) setFeaturedProducts(prodRes.data || []);
      if (brandRes.success) setBrands(brandRes.data || []);
    }
    loadData();
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero-section">
        <div className="hero-inner">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-badge">
              <Sparkles size={16} /> Est. 2000 in Anand, Gujarat
            </div>
            <h1 className="hero-title">
              Elevate Your Space with Premium Sanitaryware
            </h1>
            <p className="hero-subtitle">
              Discover Anand’s premier destination for designer faucets, luxury vanities, rain showers, and durable bath fittings for modern homes and commercial projects.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn-primary">
                Explore Catalog <ArrowRight size={18} />
              </Link>
              <button onClick={() => onOpenInquiry && onOpenInquiry()} className="btn-secondary">
                Request Quote
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative' }}
          >
            <div
              style={{
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
                border: '1px solid rgba(255,255,255,0.1)',
                background: '#1e293b',
                padding: '24px'
              }}
            >
              <img
                src="/uploads/hero_luxury_bathroom.jpg"
                alt="R R Traders Luxury Sanitaryware Showroom"
                style={{ width: '100%', height: '360px', objectFit: 'cover', borderRadius: '16px' }}
              />
              <div style={{ display: 'flex', gap: '20px', marginTop: '20px', justifyContent: 'space-around', textAlign: 'center' }}>
                <div>
                  <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fbbf24' }}>25+</div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Years of Experience</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fbbf24' }}>500+</div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Product Variations</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fbbf24' }}>100%</div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Authentic Brands</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brand Logos Carousel */}
      <BrandCarousel brands={brands} />

      {/* Interactive 3D Works Wheel Showcase */}
      <section className="section" style={{ paddingBottom: '0' }}>
        <div className="section-container">
          <div className="section-header" style={{ marginBottom: '20px' }}>
            <div className="section-subtitle">Interactive 3D Portfolio Wheel</div>
            <h2 className="section-title">Turn the Wheel to Browse Products</h2>
            <p style={{ color: '#64748b' }}>
              Scroll or drag to spin through our featured sanitaryware collections in 3D perspective.
            </p>
          </div>
          <WorksWheelDemo />
        </div>
      </section>

      {/* Categories Grid */}
      <section className="section">
        <div className="section-container">
          <div className="section-header">
            <div className="section-subtitle">Our Product Collections</div>
            <h2 className="section-title">Explore Top Categories</h2>
            <p style={{ color: '#64748b' }}>
              Browse through our broad selection of bath hardware, sanitary items, and designer fittings.
            </p>
          </div>

          <div className="category-grid">
            {categories.map((cat) => (
              <motion.div
                key={cat.id}
                className="category-card"
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
              >
                {cat.image_url ? (
                  <div style={{ width: '100%', height: '160px', borderRadius: '12px', overflow: 'hidden', background: '#e2e8f0', marginBottom: '8px' }}>
                    <img
                      src={cat.image_url}
                      alt={cat.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
                    />
                  </div>
                ) : (
                  <div className="category-icon-wrapper">
                    <Package />
                  </div>
                )}
                <h3 className="category-title">{cat.name}</h3>
                <p className="category-desc">{cat.description || 'Explore premium items in this category.'}</p>
                <Link to={`/products?category=${cat.slug}`} className="category-link">
                  View Collection <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section" style={{ background: '#ffffff', borderTop: '1px solid #e2e8f0' }}>
        <div className="section-container">
          <div className="section-header">
            <div className="section-subtitle">Handpicked Selections</div>
            <h2 className="section-title">Featured Products</h2>
            <p style={{ color: '#64748b' }}>
              High-demand faucets, rain showers, and vanities recommended by our specialists.
            </p>
          </div>

          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onInquire={() => onOpenInquiry && onOpenInquiry(product)} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/products" className="btn-primary">
              View All Products <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" style={{ background: '#0f172a', color: '#ffffff' }}>
        <div className="section-container">
          <div className="section-header">
            <div className="section-subtitle" style={{ color: '#fbbf24' }}>Why R R Traders</div>
            <h2 className="section-title" style={{ color: '#ffffff' }}>Trusted Quality & Commitment</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
            <div style={{ background: '#1e293b', padding: '30px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <ShieldCheck size={36} color="#d97706" style={{ marginBottom: '16px' }} />
              <h3 style={{ color: '#ffffff', fontSize: '1.25rem', marginBottom: '10px' }}>25 Years Trust</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
                Serving Anand and Gujarat since 2000 with genuine manufacturer warranties and direct supply chains.
              </p>
            </div>
            <div style={{ background: '#1e293b', padding: '30px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <Award size={36} color="#d97706" style={{ marginBottom: '16px' }} />
              <h3 style={{ color: '#ffffff', fontSize: '1.25rem', marginBottom: '10px' }}>Authorized Dealer</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
                Partnership with leading national brands ensuring 100% authentic brass fittings and ceramicware.
              </p>
            </div>
            <div style={{ background: '#1e293b', padding: '30px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <PhoneCall size={36} color="#d97706" style={{ marginBottom: '16px' }} />
              <h3 style={{ color: '#ffffff', fontSize: '1.25rem', marginBottom: '10px' }}>Personal Guidance</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
                Dedicated technical support for contractors, interior designers, and individual homeowners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Call to Action Banner */}
      <section className="section" style={{ background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)', color: '#ffffff', textAlign: 'center' }}>
        <div className="section-container">
          <h2 style={{ color: '#ffffff', fontSize: '2.5rem', marginBottom: '16px' }}>Need Bulk Pricing or Custom Fitting Solutions?</h2>
          <p style={{ fontSize: '1.15rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto 30px auto' }}>
            Get in touch with our team at Swaminarayan Shopping Center, Bhalej Road, Anand.
          </p>
          <button onClick={() => onOpenInquiry && onOpenInquiry()} className="btn-secondary" style={{ background: '#0f172a', borderColor: '#0f172a' }}>
            Contact Our Sales Team <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}
