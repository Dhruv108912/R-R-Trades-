import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Phone, Mail, MapPin, Menu, X, ShieldCheck } from 'lucide-react';

export default function Header({ settings, onOpenInquiry }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="site-header">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="top-bar-inner">
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {settings?.address && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={14} color="#d97706" /> {settings.address}
              </span>
            )}
            {settings?.phone && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Phone size={14} color="#d97706" /> {settings.phone}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            {settings?.email && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Mail size={14} color="#d97706" /> {settings.email}
              </span>
            )}
            <Link to="/admin" style={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem' }}>
              <ShieldCheck size={14} /> Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="nav-container">
        <Link to="/" className="brand-logo">
          <div className="logo-icon">RR</div>
          <div>
            <div className="brand-title">{settings?.business_name || 'R R Traders'}</div>
            <div className="brand-tagline">{settings?.tagline || 'Sanitaryware & Bathroom Fittings'}</div>
          </div>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearch} style={{ position: 'relative', width: '280px', display: 'flex', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Search by name, SKU..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 36px 8px 14px',
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.1)',
              color: '#ffffff',
              fontSize: '0.85rem'
            }}
          />
          <button type="submit" style={{ position: 'absolute', right: '10px', color: '#94a3b8' }}>
            <Search size={16} />
          </button>
        </form>

        {/* Navigation Links */}
        <nav>
          <ul className="nav-links">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/products">Products</NavLink></li>
            <li><NavLink to="/about">About Us</NavLink></li>
            <li><NavLink to="/services">Services</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
            <li>
              <button onClick={() => onOpenInquiry && onOpenInquiry()} className="btn-inquiry-nav">
                Send Inquiry
              </button>
            </li>
          </ul>
        </nav>

        {/* Mobile Toggle Button */}
        <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div style={{ background: '#0f172a', padding: '20px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <li><Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ color: '#fff' }}>Home</Link></li>
            <li><Link to="/products" onClick={() => setMobileMenuOpen(false)} style={{ color: '#fff' }}>Products</Link></li>
            <li><Link to="/about" onClick={() => setMobileMenuOpen(false)} style={{ color: '#fff' }}>About Us</Link></li>
            <li><Link to="/services" onClick={() => setMobileMenuOpen(false)} style={{ color: '#fff' }}>Services</Link></li>
            <li><Link to="/contact" onClick={() => setMobileMenuOpen(false)} style={{ color: '#fff' }}>Contact</Link></li>
            <li>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenInquiry && onOpenInquiry(); }}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Send Inquiry
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
