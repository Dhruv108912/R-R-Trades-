import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';

export default function ImageGallery({ images = [], fallbackTitle = 'Product' }) {
  const imageList = images && images.length > 0 ? images : [{ image_url: '/uploads/sample_bibcock.jpg', alt_text: fallbackTitle }];
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeImg = imageList[activeIdx] || imageList[0];

  return (
    <div>
      {/* Main Image Display */}
      <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', background: '#f1f5f9', border: '1px solid #e2e8f0', cursor: 'pointer' }} onClick={() => setLightboxOpen(true)}>
        <img
          src={activeImg.image_url}
          alt={activeImg.alt_text || fallbackTitle}
          style={{ width: '100%', height: '400px', objectFit: 'cover', display: 'block' }}
        />
        <button
          style={{ position: 'absolute', bottom: '16px', right: '16px', background: 'rgba(15,23,42,0.7)', color: '#fff', padding: '8px 12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem' }}
        >
          <Maximize2 size={16} /> Enlarge
        </button>
      </div>

      {/* Thumbnails */}
      {imageList.length > 1 && (
        <div style={{ display: 'flex', gap: '12px', marginTop: '16px', overflowX: 'auto' }}>
          {imageList.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '8px',
                overflow: 'hidden',
                border: activeIdx === idx ? '2px solid #d97706' : '1px solid #e2e8f0',
                padding: 0,
                opacity: activeIdx === idx ? 1 : 0.7
              }}
            >
              <img src={img.image_url} alt={img.alt_text || `Thumbnail ${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="modal-overlay" onClick={() => setLightboxOpen(false)}>
          <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }} onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setLightboxOpen(false)}
              style={{ position: 'absolute', top: '-40px', right: '0', color: '#fff', fontSize: '2rem' }}
            >
              <X />
            </button>
            <img
              src={activeImg.image_url}
              alt={activeImg.alt_text || fallbackTitle}
              style={{ maxWidth: '100%', maxHeight: '85vh', borderRadius: '12px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
