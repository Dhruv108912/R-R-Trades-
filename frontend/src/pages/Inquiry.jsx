import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';
import { api } from '../api';

export default function Inquiry() {
  const [formData, setFormData] = useState({
    customer_name: '',
    email: '',
    phone: '',
    subject: 'General Business Inquiry',
    message: '',
    website_url_honeypot: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ success: null, message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ success: null, message: '' });

    const res = await api.submitInquiry(formData);
    setLoading(false);

    if (res.success) {
      setStatus({ success: true, message: res.message });
      setFormData({
        customer_name: '',
        email: '',
        phone: '',
        subject: 'General Business Inquiry',
        message: '',
        website_url_honeypot: ''
      });
    } else {
      setStatus({ success: false, message: res.message || 'Failed to submit inquiry.' });
    }
  };

  return (
    <div className="section">
      <div className="section-container" style={{ maxWidth: '700px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="section-subtitle">Get in Touch</div>
          <h1 className="section-title">Send Us an Inquiry</h1>
          <p style={{ color: '#64748b' }}>
            Have questions about prices, catalog specifications, or bulk orders? Fill in the form below.
          </p>
        </div>

        <div style={{ background: '#ffffff', padding: '40px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
          {status.success === true && (
            <div style={{ background: '#ecfdf5', color: '#047857', padding: '16px', borderRadius: '10px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <CheckCircle size={24} />
              <div>{status.message}</div>
            </div>
          )}

          {status.success === false && (
            <div style={{ background: '#fef2f2', color: '#b91c1c', padding: '16px', borderRadius: '10px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <AlertCircle size={24} />
              <div>{status.message}</div>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="website_url_honeypot"
              value={formData.website_url_honeypot}
              onChange={(e) => setFormData({ ...formData, website_url_honeypot: e.target.value })}
              style={{ display: 'none' }}
              tabIndex="-1"
              autoComplete="off"
            />

            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="e.g. Anand Contractor"
                value={formData.customer_name}
                onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input
                  type="tel"
                  required
                  className="form-input"
                  placeholder="+91 98243 30953"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  required
                  className="form-input"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Subject</label>
              <input
                type="text"
                className="form-input"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Inquiry Details *</label>
              <textarea
                required
                rows="5"
                className="form-textarea"
                placeholder="Tell us about the products or quantities you need..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>

            <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              {loading ? 'Sending...' : <><Send size={18} /> Submit Inquiry</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
