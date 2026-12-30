import React, { useEffect, useState } from 'react';
import { Save, CheckCircle } from 'lucide-react';
import { api } from '../api';

export default function SettingsManager() {
  const [settings, setSettings] = useState({
    business_name: 'R R Traders',
    tagline: 'Sanitaryware & Bathroom Fittings',
    established_year: '2000',
    address: 'Swaminarayan Shopping Center, Behind Pioneer School, Bhalej Road, Anand, Gujarat, India',
    phone: '',
    email: '',
    description: '',
    opening_hours: '',
    map_embed_url: '',
    whatsapp_number: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      const res = await api.getAdminSettings();
      if (res.success && res.data) {
        setSettings(prev => ({
          ...prev,
          ...res.data
        }));
      }
    }
    loadSettings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    const res = await api.updateSettings(settings);
    setLoading(false);

    if (res.success) {
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } else {
      alert(res.message || 'Failed to update settings.');
    }
  };

  return (
    <div style={{ maxWidth: '900px' }}>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2rem', color: '#0f172a' }}>Business Settings</h1>
        <p style={{ color: '#64748b' }}>Configure contact numbers, business address, and website details.</p>
      </div>

      {success && (
        <div style={{ background: '#ecfdf5', color: '#047857', padding: '16px', borderRadius: '10px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle size={20} /> Settings updated successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ background: '#ffffff', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div className="form-group">
            <label className="form-label">Business Name</label>
            <input
              type="text"
              required
              className="form-input"
              value={settings.business_name}
              onChange={(e) => setSettings({ ...settings, business_name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Tagline / Subtitle</label>
            <input
              type="text"
              className="form-input"
              value={settings.tagline}
              onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Full Showroom Address</label>
          <input
            type="text"
            className="form-input"
            value={settings.address}
            onChange={(e) => setSettings({ ...settings, address: e.target.value })}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
          <div className="form-group">
            <label className="form-label">Phone Number</label>
            <input
              type="text"
              className="form-input"
              placeholder="+91 98243 30953"
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              placeholder="info@rrtraders.com"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">WhatsApp Number</label>
            <input
              type="text"
              className="form-input"
              placeholder="+919824330953"
              value={settings.whatsapp_number}
              onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Opening Hours</label>
          <input
            type="text"
            className="form-input"
            placeholder="Monday – Saturday: 9:00 AM – 8:00 PM"
            value={settings.opening_hours}
            onChange={(e) => setSettings({ ...settings, opening_hours: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Google Map Embed iFrame URL</label>
          <input
            type="text"
            className="form-input"
            placeholder="https://www.google.com/maps/embed?..."
            value={settings.map_embed_url}
            onChange={(e) => setSettings({ ...settings, map_embed_url: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Short Business Description</label>
          <textarea
            rows="4"
            className="form-textarea"
            value={settings.description}
            onChange={(e) => setSettings({ ...settings, description: e.target.value })}
          ></textarea>
        </div>

        <button type="submit" disabled={loading} className="btn-primary" style={{ padding: '14px 28px', alignSelf: 'flex-start' }}>
          <Save size={18} /> {loading ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}
