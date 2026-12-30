import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';

export default function Footer({ settings }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        {/* Business Info */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <div className="logo-icon" style={{ width: '36px', height: '36px', fontSize: '1rem' }}>RR</div>
            <h3 style={{ color: '#ffffff', fontSize: '1.4rem' }}>{settings?.business_name || 'R R Traders'}</h3>
          </div>
          <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '16px', lineHeight: '1.6' }}>
            {settings?.description || 'Established in 2000 in Anand, Gujarat. Trusted dealer of premium sanitaryware, bathroom fittings, luxury vanities, and rain showers.'}
          </p>
          <div style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>
            Est. {settings?.established_year || '2000'} • Anand, Gujarat, India
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '20px' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li><Link to="/" style={{ color: '#94a3b8' }}>Home</Link></li>
            <li><Link to="/products" style={{ color: '#94a3b8' }}>Product Catalog</Link></li>
            <li><Link to="/about" style={{ color: '#94a3b8' }}>About Us</Link></li>
            <li><Link to="/services" style={{ color: '#94a3b8' }}>Our Services</Link></li>
            <li><Link to="/contact" style={{ color: '#94a3b8' }}>Contact Us</Link></li>
            <li><Link to="/inquiry" style={{ color: '#94a3b8' }}>Submit Inquiry</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '20px' }}>Product Categories</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li><Link to="/products?category=faucets" style={{ color: '#94a3b8' }}>Faucets & Taps</Link></li>
            <li><Link to="/products?category=showers" style={{ color: '#94a3b8' }}>Overhead Rain Showers</Link></li>
            <li><Link to="/products?category=glass-vanity" style={{ color: '#94a3b8' }}>Glass & Wooden Vanities</Link></li>
            <li><Link to="/products?category=bath-accessories" style={{ color: '#94a3b8' }}>Bathroom Accessories</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '20px' }}>Contact Information</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.9rem' }}>
            {settings?.address && (
              <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <MapPin size={18} color="#d97706" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{settings.address}</span>
              </li>
            )}
            {settings?.phone && (
              <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Phone size={18} color="#d97706" style={{ flexShrink: 0 }} />
                <span>{settings.phone}</span>
              </li>
            )}
            {settings?.email && (
              <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Mail size={18} color="#d97706" style={{ flexShrink: 0 }} />
                <span>{settings.email}</span>
              </li>
            )}
            {settings?.opening_hours && (
              <li style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <Clock size={18} color="#d97706" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{settings.opening_hours}</span>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div>
          © {new Date().getFullYear()} {settings?.business_name || 'R R Traders'}. All rights reserved.
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <Link to="/admin" style={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <ShieldCheck size={14} /> Protected Admin Access
          </Link>
        </div>
      </div>
    </footer>
  );
}
