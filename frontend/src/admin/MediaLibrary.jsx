import React, { useEffect, useState } from 'react';
import { Upload, Trash2, Copy, Check } from 'lucide-react';
import { api } from '../api';

export default function MediaLibrary() {
  const [mediaList, setMediaList] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [copiedFile, setCopiedFile] = useState(null);

  const loadMedia = async () => {
    const res = await api.getMedia();
    if (res.success) setMediaList(res.data || []);
  };

  useEffect(() => {
    loadMedia();
  }, []);

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    const fd = new FormData();
    files.forEach(f => fd.append('files', f));

    const res = await api.uploadMedia(fd);
    setUploading(false);

    if (res.success) {
      loadMedia();
    } else {
      alert(res.message || 'Upload failed.');
    }
  };

  const handleDelete = async (filename) => {
    if (window.confirm(`Delete media file "${filename}"?`)) {
      let res = await api.deleteMedia(filename, false);
      if (res.inUse) {
        if (window.confirm(res.message + ' Force deletion?')) {
          res = await api.deleteMedia(filename, true);
        }
      }
      if (res.success) {
        loadMedia();
      }
    }
  };

  const copyUrl = (url) => {
    navigator.clipboard.writeText(url);
    setCopiedFile(url);
    setTimeout(() => setCopiedFile(null), 2000);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', color: '#0f172a' }}>Media Library</h1>
          <p style={{ color: '#64748b' }}>Manage uploaded product images and assets.</p>
        </div>

        <label className="btn-primary" style={{ cursor: 'pointer' }}>
          <Upload size={18} /> {uploading ? 'Uploading...' : 'Upload Media'}
          <input type="file" multiple accept="image/*" onChange={handleUpload} style={{ display: 'none' }} />
        </label>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
        {mediaList.map((item) => (
          <div key={item.filename} style={{ background: '#ffffff', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <div style={{ height: '160px', background: '#f8fafc', overflow: 'hidden' }}>
              <img src={item.url} alt={item.filename} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <div style={{ padding: '12px' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginBottom: '8px' }}>
                {item.filename}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button onClick={() => copyUrl(item.url)} style={{ fontSize: '0.75rem', color: '#0284c7', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {copiedFile === item.url ? <Check size={14} color="#16a34a" /> : <Copy size={14} />} Copy URL
                </button>

                <button onClick={() => handleDelete(item.filename)} style={{ color: '#ef4444' }}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
