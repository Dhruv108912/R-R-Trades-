import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Contact({ settings, onOpenInquiry }) {
  return (
    <div className="section">
      <div className="section-container">
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <div className="section-subtitle">Contact Us</div>
          <h1 className="section-title" style={{ fontSize: '2.8rem' }}>Visit Our Showroom in Anand</h1>
          <p style={{ color: '#64748b', fontSize: '1.1rem' }}>
            We look forward to assisting you with sanitaryware and bathroom hardware requirements.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginBottom: '60px' }}>
          {/* Contact Details Card */}
          <div style={{ background: '#ffffff', padding: '40px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <h2 style={{ fontSize: '1.6rem', color: '#0f172a', marginBottom: '24px' }}>R R Traders Office & Showroom</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ width: '48px', height: '48px', background: '#fef3c7', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d97706', flexShrink: 0 }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Address</h3>
                  <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: '1.5' }}>
                    {settings?.address || 'Swaminarayan Shopping Center, Behind Pioneer School, Bhalej Road, Anand, Gujarat, India'}
                  </p>
                </div>
              </div>

              {settings?.phone && (
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ width: '48px', height: '48px', background: '#fef3c7', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d97706', flexShrink: 0 }}>
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Phone / WhatsApp</h3>
                    <p style={{ color: '#475569', fontSize: '0.95rem' }}>{settings.phone}</p>
                  </div>
                </div>
              )}

              {settings?.email && (
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ width: '48px', height: '48px', background: '#fef3c7', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d97706', flexShrink: 0 }}>
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Email</h3>
                    <p style={{ color: '#475569', fontSize: '0.95rem' }}>{settings.email}</p>
                  </div>
                </div>
              )}

              {settings?.opening_hours && (
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ width: '48px', height: '48px', background: '#fef3c7', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#d97706', flexShrink: 0 }}>
                    <Clock size={24} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>Opening Hours</h3>
                    <p style={{ color: '#475569', fontSize: '0.95rem' }}>{settings.opening_hours}</p>
                  </div>
                </div>
              )}
            </div>

            <div style={{ marginTop: '36px' }}>
              <button onClick={() => onOpenInquiry && onOpenInquiry()} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <MessageSquare size={18} /> Send Inquiry Form
              </button>
            </div>
          </div>

          {/* Map / Location Placeholder */}
          <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid #e2e8f0', background: '#0f172a', color: '#ffffff', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
            <MapPin size={48} color="#d97706" style={{ marginBottom: '16px' }} />
            <h3 style={{ color: '#ffffff', fontSize: '1.6rem', marginBottom: '12px' }}>Location Map</h3>
            <p style={{ color: '#94a3b8', maxWidth: '380px', marginBottom: '24px' }}>
              Located behind Pioneer School on Bhalej Road, Swaminarayan Shopping Center, Anand, Gujarat.
            </p>
            {settings?.map_embed_url ? (
              <iframe
                title="R R Traders Location"
                src={settings.map_embed_url}
                width="100%"
                height="240"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            ) : (
              <div style={{ background: '#1e293b', padding: '20px', borderRadius: '12px', color: '#cbd5e1', fontSize: '0.9rem' }}>
                Map embed URL can be configured in <strong>Admin → Business Settings</strong>.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
