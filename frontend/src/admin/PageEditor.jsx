import React, { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { api } from '../api';

export default function PageEditor() {
  const [activeSlug, setActiveSlug] = useState('about');
  const [pageData, setPageData] = useState({ title: '', content: '', meta_description: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadPage() {
      setLoading(true);
      const res = await api.getPage(activeSlug);
      setLoading(false);
      if (res.success && res.data) {
        setPageData({
          title: res.data.title || '',
          content: res.data.content || '',
          meta_description: res.data.meta_description || ''
        });
      }
    }
    loadPage();
  }, [activeSlug]);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const res = await api.updatePage(activeSlug, pageData);
    setLoading(false);

    if (res.success) {
      setMessage('Page content updated successfully.');
    } else {
      alert(res.message || 'Failed to save page.');
    }
  };

  return (
    <div style={{ maxWidth: '900px' }}>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2rem', color: '#0f172a' }}>Website Pages Content Editor</h1>
        <p style={{ color: '#64748b' }}>Edit About Us and Services pages without touching source code.</p>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <button
          type="button"
          onClick={() => setActiveSlug('about')}
          style={{
            padding: '10px 20px',
            borderRadius: '10px',
            fontWeight: 700,
            background: activeSlug === 'about' ? '#d97706' : '#ffffff',
            color: activeSlug === 'about' ? '#ffffff' : '#0f172a',
            border: '1px solid #e2e8f0'
          }}
        >
          About Us Page
        </button>
        <button
          type="button"
          onClick={() => setActiveSlug('services')}
          style={{
            padding: '10px 20px',
            borderRadius: '10px',
            fontWeight: 700,
            background: activeSlug === 'services' ? '#d97706' : '#ffffff',
            color: activeSlug === 'services' ? '#ffffff' : '#0f172a',
            border: '1px solid #e2e8f0'
          }}
        >
          Services Page
        </button>
      </div>

      {message && (
        <div style={{ background: '#ecfdf5', color: '#047857', padding: '14px', borderRadius: '10px', marginBottom: '20px' }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSave} style={{ background: '#ffffff', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
        <div className="form-group">
          <label className="form-label">Page Title</label>
          <input
            type="text"
            required
            className="form-input"
            value={pageData.title}
            onChange={(e) => setPageData({ ...pageData, title: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">SEO Meta Description</label>
          <input
            type="text"
            className="form-input"
            value={pageData.meta_description}
            onChange={(e) => setPageData({ ...pageData, meta_description: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">HTML Content Body</label>
          <textarea
            rows="12"
            className="form-textarea"
            style={{ fontFamily: 'monospace', fontSize: '0.9rem' }}
            value={pageData.content}
            onChange={(e) => setPageData({ ...pageData, content: e.target.value })}
          ></textarea>
        </div>

        <button type="submit" disabled={loading} className="btn-primary" style={{ padding: '14px 28px' }}>
          <Save size={18} /> {loading ? 'Saving...' : 'Save Page Content'}
        </button>
      </form>
    </div>
  );
}
