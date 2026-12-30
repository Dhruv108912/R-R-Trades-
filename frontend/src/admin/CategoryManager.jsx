import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, FolderTree, AlertCircle } from 'lucide-react';
import { api } from '../api';

export default function CategoryManager() {
  const [categories, setCategories] = useState([]);
  const [editingCat, setEditingCat] = useState(null);
  const [formData, setFormData] = useState({ name: '', parent_id: '', description: '', display_order: 0 });
  const [error, setError] = useState('');

  const loadCategories = async () => {
    const res = await api.getCategories();
    if (res.success) setCategories(res.flat || []);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleEdit = (cat) => {
    setEditingCat(cat);
    setFormData({
      name: cat.name || '',
      parent_id: cat.parent_id ? String(cat.parent_id) : '',
      description: cat.description || '',
      display_order: cat.display_order || 0
    });
  };

  const handleCancel = () => {
    setEditingCat(null);
    setFormData({ name: '', parent_id: '', description: '', display_order: 0 });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = {
      ...formData,
      parent_id: formData.parent_id ? parseInt(formData.parent_id, 10) : null,
      display_order: parseInt(formData.display_order, 10)
    };

    const res = editingCat
      ? await api.updateCategory(editingCat.id, payload)
      : await api.createCategory(payload);

    if (res.success) {
      handleCancel();
      loadCategories();
    } else {
      setError(res.message || 'Operation failed.');
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Delete category "${name}"?`)) {
      const res = await api.deleteCategory(id);
      if (res.success) {
        loadCategories();
      } else {
        alert(res.message || 'Cannot delete category.');
      }
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2rem', color: '#0f172a' }}>Categories Management</h1>
        <p style={{ color: '#64748b' }}>Organize products into main categories and subcategories.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '30px' }}>
        {/* Category List */}
        <div style={{ background: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Category Name</th>
                <th>Parent Category</th>
                <th>Slug</th>
                <th>Products</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => {
                const parent = categories.find(p => p.id === c.parent_id);
                return (
                  <tr key={c.id}>
                    <td>
                      <strong style={{ marginLeft: c.parent_id ? '16px' : '0' }}>
                        {c.parent_id ? '↳ ' : ''}{c.name}
                      </strong>
                    </td>
                    <td>{parent ? parent.name : '— (Root)'}</td>
                    <td><code style={{ fontSize: '0.8rem', color: '#64748b' }}>{c.slug}</code></td>
                    <td>{c.product_count || 0}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button onClick={() => handleEdit(c)} style={{ color: '#0284c7' }}><Edit size={18} /></button>
                        <button onClick={() => handleDelete(c.id, c.name)} style={{ color: '#ef4444' }}><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Add/Edit Form */}
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '20px' }}>
            {editingCat ? 'Edit Category' : 'Add Category'}
          </h3>

          {error && (
            <div style={{ background: '#fef2f2', color: '#b91c1c', padding: '12px', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '16px', display: 'flex', gap: '6px' }}>
              <AlertCircle size={16} /> <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Category Name *</label>
              <input
                type="text"
                required
                className="form-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Parent Category</label>
              <select
                className="form-select"
                value={formData.parent_id}
                onChange={(e) => setFormData({ ...formData, parent_id: e.target.value })}
              >
                <option value="">None (Top Level Category)</option>
                {categories.filter(c => !editingCat || c.id !== editingCat.id).map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                rows="3"
                className="form-textarea"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              ></textarea>
            </div>

            <div className="form-group">
              <label className="form-label">Display Order</label>
              <input
                type="number"
                className="form-input"
                value={formData.display_order}
                onChange={(e) => setFormData({ ...formData, display_order: e.target.value })}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button type="submit" className="btn-primary" style={{ flexGrow: 1, justifyContent: 'center' }}>
                {editingCat ? 'Update' : 'Create'}
              </button>
              {editingCat && (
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
