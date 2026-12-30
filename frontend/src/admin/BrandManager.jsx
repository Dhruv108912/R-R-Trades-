import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Award } from 'lucide-react';
import { api } from '../api';

export default function BrandManager() {
  const [brands, setBrands] = useState([]);
  const [editingBrand, setEditingBrand] = useState(null);
  const [formData, setFormData] = useState({ name: '', website_url: '', display_order: 0, is_published: true });

  const loadBrands = async () => {
    const res = await api.getBrands();
    if (res.success) setBrands(res.data || []);
  };

  useEffect(() => {
    loadBrands();
  }, []);

  const handleEdit = (brand) => {
    setEditingBrand(brand);
    setFormData({
      name: brand.name || '',
      website_url: brand.website_url || '',
      display_order: brand.display_order || 0,
      is_published: Boolean(brand.is_published)
    });
  };

  const handleCancel = () => {
    setEditingBrand(null);
    setFormData({ name: '', website_url: '', display_order: 0, is_published: true });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = editingBrand
      ? await api.updateBrand(editingBrand.id, formData)
      : await api.createBrand(formData);

    if (res.success) {
      handleCancel();
      loadBrands();
    } else {
      alert(res.message || 'Operation failed.');
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Delete brand "${name}"?`)) {
      const res = await api.deleteBrand(id);
      if (res.success) loadBrands();
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2rem', color: '#0f172a' }}>Brands & Partner Management</h1>
        <p style={{ color: '#64748b' }}>Manage sanitaryware brands displayed on homepage carousel.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '30px' }}>
        <div style={{ background: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Brand Name</th>
                <th>Website URL</th>
                <th>Order</th>
                <th>Published</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {brands.map((b) => (
                <tr key={b.id}>
                  <td><strong>{b.name}</strong></td>
                  <td>{b.website_url ? <a href={b.website_url} target="_blank" rel="noreferrer" style={{ color: '#0284c7' }}>{b.website_url}</a> : '—'}</td>
                  <td>{b.display_order}</td>
                  <td>
                    <span style={{ padding: '4px 8px', borderRadius: '10px', fontSize: '0.75rem', fontWeight: 700, background: b.is_published ? '#dcfce7' : '#f1f5f9', color: b.is_published ? '#15803d' : '#64748b' }}>
                      {b.is_published ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => handleEdit(b)} style={{ color: '#0284c7' }}><Edit size={18} /></button>
                      <button onClick={() => handleDelete(b.id, b.name)} style={{ color: '#ef4444' }}><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '20px' }}>
            {editingBrand ? 'Edit Brand' : 'Add New Brand'}
          </h3>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Brand Name *</label>
              <input
                type="text"
                required
                className="form-input"
                placeholder="e.g. Jaquar"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Official Website URL</label>
              <input
                type="url"
                className="form-input"
                placeholder="https://..."
                value={formData.website_url}
                onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Display Order</label>
              <input
                type="number"
                className="form-input"
                value={formData.display_order}
                onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value, 10) || 0 })}
              />
            </div>

            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={formData.is_published}
                  onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                  style={{ width: '18px', height: '18px' }}
                />
                Published (Show on website)
              </label>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button type="submit" className="btn-primary" style={{ flexGrow: 1, justifyContent: 'center' }}>
                {editingBrand ? 'Update' : 'Create'}
              </button>
              {editingBrand && (
                <button type="button" onClick={handleCancel} className="btn-secondary" style={{ color: '#0f172a' }}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
