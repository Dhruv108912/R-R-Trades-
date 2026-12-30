import React, { useEffect, useState } from 'react';
import { api } from '../api';
import { ShieldCheck, Award, MapPin, CheckCircle } from 'lucide-react';

export default function About() {
  const [page, setPage] = useState(null);

  useEffect(() => {
    async function loadPage() {
      const res = await api.getPage('about');
      if (res.success) setPage(res.data);
    }
    loadPage();
  }, []);

  return (
    <div className="section">
      <div className="section-container" style={{ maxWidth: '900px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="section-subtitle">About R R Traders</div>
          <h1 className="section-title" style={{ fontSize: '2.8rem' }}>{page?.title || 'About Us'}</h1>
          <p style={{ color: '#64748b', fontSize: '1.1rem' }}>
            Trusted Sanitaryware & Bathroom Fittings Supplier in Anand, Gujarat since 2000.
          </p>
        </div>

        {page?.content ? (
          <div
            className="prose-content"
            style={{ background: '#ffffff', padding: '40px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        ) : (
          <div style={{ background: '#ffffff', padding: '40px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
            <h2>Welcome to R R Traders</h2>
            <p>Established in the year 2000 in Anand, Gujarat, R R Traders has been providing top-quality sanitaryware, bathroom fittings, ceramic items, and bathroom accessories for over two decades.</p>
            <h3>Why Choose Us?</h3>
            <ul>
              <li>Over 20+ years of trusted market presence in Anand</li>
              <li>Wide selection of faucets, sanitaryware, glass/wooden vanities</li>
              <li>Competitive business pricing with dedicated customer guidance</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
