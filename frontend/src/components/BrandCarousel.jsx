import React from 'react';
import { Award } from 'lucide-react';

export default function BrandCarousel({ brands = [] }) {
  if (!brands || brands.length === 0) return null;

  return (
    <div style={{ background: '#ffffff', padding: '40px 20px', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <span style={{ fontSize: '0.85rem', color: '#d97706', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
            Authorized Dealers & Partners
          </span>
          <h3 style={{ fontSize: '1.5rem', color: '#0f172a', marginTop: '4px' }}>
            Leading Sanitaryware Brands
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
          {brands.map((brand) => (
            <div
              key={brand.id}
              style={{
                padding: '16px 28px',
                borderRadius: '12px',
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                fontWeight: 700,
                color: '#1e293b',
                fontSize: '1.1rem',
                boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
              }}
            >
              <Award size={20} color="#d97706" />
              <span>{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
