import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { api } from '../api';

export default function InquiryModal({ isOpen, onClose, product = null }) {
  const [formData, setFormData] = useState({
    customer_name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    website_url_honeypot: '' // Honeypot spam protection
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ success: null, message: '' });

  useEffect(() => {
    if (product) {
      setFormData((prev) => ({
        ...prev,
        subject: `Inquiry regarding: ${product.name}`,
        message: `Hello R R Traders,\n\nI am interested in purchasing/getting details for "${product.name}"${product.sku ? ` (SKU: ${product.sku})` : ''}.\n\nPlease contact me with pricing and availability.`
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        subject: 'General Product Inquiry',
        message: ''
      }));
    }
    setStatus({ success: null, message: '' });
  }, [product, isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={onClose}>
              <X size={24} />
            </button>

            <h2 style={{ fontSize: '1.6rem', color: '#0f172a', marginBottom: '8px' }}>
              {product ? `Inquire: ${product.name}` : 'Send Customer Inquiry'}
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '24px' }}>
              Fill in your contact details below and our representative at R R Traders will get back to you shortly.
            </p>

            {status.success === true && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ background: '#ecfdf5', color: '#047857', padding: '16px', borderRadius: '10px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}
              >
                <CheckCircle size={24} />
                <div>{status.message}</div>
              </motion.div>
            )}

            {status.success === false && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ background: '#fef2f2', color: '#b91c1c', padding: '16px', borderRadius: '10px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}
              >
                <AlertCircle size={24} />
                <div>{status.message}</div>
              </motion.div>
            )}

            <form onSubmit={async (e) => {
              e.preventDefault();
              setLoading(true);
              setStatus({ success: null, message: '' });

              const payload = {
                ...formData,
                product_id: product?.id || null,
                product_name: product?.name || '',
                product_sku: product?.sku || ''
              };

              const res = await api.submitInquiry(payload);
              setLoading(false);

              if (res.success) {
                setStatus({ success: true, message: res.message });
                setFormData({
                  customer_name: '',
                  email: '',
                  phone: '',
                  subject: '',
                  message: '',
                  website_url_honeypot: ''
                });
              } else {
                setStatus({ success: false, message: res.message || 'Failed to submit inquiry.' });
              }
            }}>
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
                <label className="form-label">Your Name *</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  placeholder="e.g. Ramesh Patel"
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
                <label className="form-label">Message / Details *</label>
                <textarea
                  required
                  rows="4"
                  className="form-textarea"
                  placeholder="Specify quantity or project requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {loading ? 'Submitting...' : <><Send size={18} /> Submit Inquiry</>}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
