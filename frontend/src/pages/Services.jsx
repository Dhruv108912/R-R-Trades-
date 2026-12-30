import React, { useEffect, useState } from 'react';
import { api } from '../api';

export default function Services() {
  const [page, setPage] = useState(null);

  useEffect(() => {
    async function loadPage() {
      const res = await api.getPage('services');
      if (res.success) setPage(res.data);
    }
    loadPage();
  }, []);

  return (
    <div className="section">
      <div className="section-container" style={{ maxWidth: '900px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="section-subtitle">Services Offered</div>
          <h1 className="section-title" style={{ fontSize: '2.8rem' }}>{page?.title || 'Our Services'}</h1>
          <p style={{ color: '#64748b', fontSize: '1.1rem' }}>
            Comprehensive bathroom hardware supply and consultation in Anand.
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
            <h2>Services Offered by R R Traders</h2>
            <p>We provide retail supply, wholesale contractor orders, vanity selection, and technical product guidance.</p>
          </div>
        )}
      </div>
    </div>
  );
}
