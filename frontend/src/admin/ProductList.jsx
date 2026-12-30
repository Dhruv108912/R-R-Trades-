import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search, Star, Eye } from 'lucide-react';
import { api } from '../api';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const loadProducts = async () => {
    setLoading(true);
    const res = await api.getProducts({ search, status: statusFilter, limit: 100 });
    setLoading(false);
    if (res.success) setProducts(res.data || []);
  };

  useEffect(() => {
    loadProducts();
  }, [statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadProducts();
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      const res = await api.deleteProduct(id);
      if (res.success) {
        setProducts(products.filter(p => p.id !== id));
      } else {
        alert(res.message || 'Failed to delete product.');
      }
    }
  };

  const toggleStatus = async (product) => {
    const res = await api.updateProduct(product.id, {
      is_published: !product.is_published
    });
    if (res.success) {
      loadProducts();
    }
  };

  const toggleFeatured = async (product) => {
    const res = await api.updateProduct(product.id, {
      is_featured: !product.is_featured
    });
    if (res.success) {
      loadProducts();
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', color: '#0f172a' }}>Product Management</h1>
          <p style={{ color: '#64748b' }}>Manage product catalog items, prices, and status.</p>
        </div>

        <Link to="/admin/products/new" className="btn-primary">
          <Plus size={18} /> Add New Product
        </Link>
      </div>

      {/* Search and Filters */}
      <div style={{ background: '#ffffff', padding: '20px', borderRadius: '12px', marginBottom: '24px', display: 'flex', gap: '16px', flexWrap: 'wrap', border: '1px solid #e2e8f0' }}>
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '10px', flexGrow: 1 }}>
          <input
            type="text"
            className="form-input"
            placeholder="Search by name, SKU, category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn-primary" style={{ padding: '10px 20px' }}>
            <Search size={18} />
          </button>
        </form>

        <select
          className="form-select"
          style={{ width: '180px' }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft / Unpublished</option>
        </select>
      </div>

      {/* Table */}
      <div style={{ background: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>Loading products...</div>
        ) : products.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>No products found.</div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name & SKU</th>
                <th>Category</th>
                <th>Price</th>
                <th>Featured</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td style={{ width: '60px' }}>
                    <img
                      src={p.primary_image || '/uploads/sample_bibcock.jpg'}
                      alt={p.name}
                      style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '6px' }}
                    />
                  </td>
                  <td>
                    <strong>{p.name}</strong>
                    {p.sku && <div style={{ fontSize: '0.8rem', color: '#64748b' }}>SKU: {p.sku}</div>}
                  </td>
                  <td>{p.category_name || '—'}</td>
                  <td>
                    {p.show_price && p.price ? (
                      <strong>₹{parseFloat(p.price).toLocaleString('en-IN')}</strong>
                    ) : (
                      <span style={{ fontSize: '0.8rem', color: '#64748b', fontStyle: 'italic' }}>Inquiry only</span>
                    )}
                  </td>
                  <td>
                    <button onClick={() => toggleFeatured(p)} style={{ color: p.is_featured ? '#d97706' : '#cbd5e1' }}>
                      <Star size={20} fill={p.is_featured ? '#d97706' : 'none'} />
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => toggleStatus(p)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        background: p.is_published ? '#dcfce7' : '#f1f5f9',
                        color: p.is_published ? '#15803d' : '#64748b'
                      }}
                    >
                      {p.is_published ? 'Published' : 'Draft'}
                    </button>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Link to={`/admin/products/${p.id}/edit`} style={{ padding: '6px', color: '#0284c7' }}>
                        <Edit size={18} />
                      </Link>
                      <button onClick={() => handleDelete(p.id, p.name)} style={{ padding: '6px', color: '#ef4444' }}>
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
