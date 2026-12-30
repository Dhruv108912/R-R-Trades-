import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save, Upload, X, Check } from 'lucide-react';
import { api } from '../api';

export default function ProductForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category_id: '',
    brand_id: '',
    short_description: '',
    description: '',
    price: '',
    show_price: false,
    is_published: true,
    is_featured: false,
    images: []
  });

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadOptions() {
      const [catRes, brandRes] = await Promise.all([
        api.getCategories(),
        api.getBrands()
      ]);
      if (catRes.success) setCategories(catRes.flat || []);
      if (brandRes.success) setBrands(brandRes.data || []);
    }
    loadOptions();
  }, []);

  useEffect(() => {
    if (isEdit) {
      async function loadProduct() {
        setLoading(true);
        const res = await api.getProductBySlug(id);
        setLoading(false);
        if (res.success && res.data) {
          const p = res.data;
          setFormData({
            name: p.name || '',
            sku: p.sku || '',
            category_id: p.category_id || '',
            brand_id: p.brand_id || '',
            short_description: p.short_description || '',
            description: p.description || '',
            price: p.price ? String(p.price) : '',
            show_price: Boolean(p.show_price),
            is_published: Boolean(p.is_published),
            is_featured: Boolean(p.is_featured),
            images: p.images || []
          });
        }
      }
      loadProduct();
    }
  }, [id, isEdit]);

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    const fd = new FormData();
    files.forEach(f => fd.append('files', f));

    const res = await api.uploadMedia(fd);
    setUploading(false);

    if (res.success && res.data) {
      const newImages = res.data.map(f => ({ url: f.url, alt_text: formData.name }));
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...newImages]
      }));
    } else {
      alert(res.message || 'Image upload failed.');
    }
  };

  const removeImage = (idx) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const payload = {
      ...formData,
      category_id: formData.category_id ? parseInt(formData.category_id, 10) : null,
      brand_id: formData.brand_id ? parseInt(formData.brand_id, 10) : null,
      price: formData.price ? parseFloat(formData.price) : null
    };

    const res = isEdit ? await api.updateProduct(id, payload) : await api.createProduct(payload);
    setLoading(false);

    if (res.success) {
      navigate('/admin/products');
    } else {
      setError(res.message || 'Failed to save product.');
    }
  };

  return (
    <div style={{ maxWidth: '900px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '30px' }}>
        <Link to="/admin/products" style={{ background: '#ffffff', padding: '10px', borderRadius: '10px', border: '1px solid #e2e8f0', color: '#0f172a' }}>
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 style={{ fontSize: '2rem', color: '#0f172a' }}>{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
          <p style={{ color: '#64748b' }}>Configure product attributes, gallery images, and visibility settings.</p>
        </div>
      </div>

      {error && (
        <div style={{ background: '#fef2f2', color: '#b91c1c', padding: '16px', borderRadius: '10px', marginBottom: '24px' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ background: '#ffffff', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '20px' }}>Basic Information</h3>

          <div className="form-group">
            <label className="form-label">Product Name *</label>
            <input
              type="text"
              required
              className="form-input"
              placeholder="e.g. Bibcock CBZ-8811"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label className="form-label">SKU (Unique)</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. cbz-8811"
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
              >
                <option value="">Select Category</option>
                {categories.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Brand</label>
              <select
                className="form-select"
                value={formData.brand_id}
                onChange={(e) => setFormData({ ...formData, brand_id: e.target.value })}
              >
                <option value="">Select Brand</option>
                {brands.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Short Summary</label>
            <input
              type="text"
              className="form-input"
              placeholder="Brief 1-line snippet for cards..."
              value={formData.short_description}
              onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Full Description & Specifications</label>
            <textarea
              rows="5"
              className="form-textarea"
              placeholder="Enter materials, cartridge type, dimensions..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            ></textarea>
          </div>
        </div>

        {/* Pricing & Visibility */}
        <div style={{ background: '#ffffff', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '20px' }}>Pricing & Visibility</h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div className="form-group">
              <label className="form-label">Price (₹)</label>
              <input
                type="number"
                step="0.01"
                className="form-input"
                placeholder="1450.00"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              />
            </div>
            <div className="form-group" style={{ display: 'flex', alignItems: 'center', marginTop: '24px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={formData.show_price}
                  onChange={(e) => setFormData({ ...formData, show_price: e.target.checked })}
                  style={{ width: '18px', height: '18px' }}
                />
                Show price on public website
              </label>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '30px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={formData.is_published}
                onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                style={{ width: '18px', height: '18px' }}
              />
              Published (Visible publicly)
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontWeight: 600 }}>
              <input
                type="checkbox"
                checked={formData.is_featured}
                onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                style={{ width: '18px', height: '18px' }}
              />
              Featured on Homepage
            </label>
          </div>
        </div>

        {/* Gallery Images */}
        <div style={{ background: '#ffffff', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '20px' }}>Product Images</h3>

          <div style={{ marginBottom: '20px' }}>
            <label className="btn-secondary" style={{ color: '#0f172a', borderColor: '#e2e8f0', cursor: 'pointer' }}>
              <Upload size={18} /> {uploading ? 'Uploading...' : 'Upload Images'}
              <input type="file" multiple accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
            </label>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '16px' }}>
            {formData.images.map((img, idx) => {
              const url = typeof img === 'string' ? img : img.image_url || img.url;
              return (
                <div key={idx} style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', border: idx === 0 ? '2px solid #d97706' : '1px solid #e2e8f0' }}>
                  <img src={url} alt={`Upload ${idx}`} style={{ width: '100%', height: '100px', objectFit: 'cover' }} />
                  {idx === 0 && (
                    <span style={{ position: 'absolute', bottom: '4px', left: '4px', background: '#d97706', color: '#fff', fontSize: '0.65rem', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>
                      Primary
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    style={{ position: 'absolute', top: '4px', right: '4px', background: 'rgba(0,0,0,0.6)', color: '#fff', borderRadius: '50%', padding: '2px' }}
                  >
                    <X size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary" style={{ padding: '16px', justifyContent: 'center' }}>
          <Save size={18} /> {loading ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
        </button>
      </form>
    </div>
  );
}
