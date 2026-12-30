import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Send, Eye } from 'lucide-react';

export default function ProductCard({ product, onInquire }) {
  const primaryImg = product.primary_image || '/uploads/sample_bibcock.jpg';

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ y: -6, transition: { duration: 0.25, ease: "easeOut" } }}
      style={{ willChange: "transform" }}
    >
      <div className="product-image-box">
        <img src={primaryImg} alt={product.name} loading="lazy" />
        {product.is_featured ? (
          <span className="product-badge">Featured</span>
        ) : null}
      </div>

      <div className="product-details">
        {product.category_name && (
          <div className="product-cat">{product.category_name}</div>
        )}
        <h3 className="product-title">
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        {product.sku && (
          <div className="product-sku">SKU: <strong>{product.sku}</strong></div>
        )}

        <div className="product-price-bar">
          {product.show_price && product.price ? (
            <div className="price-text">₹{parseFloat(product.price).toLocaleString('en-IN')}</div>
          ) : (
            <div style={{ fontSize: '0.85rem', color: '#64748b', fontStyle: 'italic' }}>
              Price on Inquiry
            </div>
          )}

          <div style={{ display: 'flex', gap: '8px' }}>
            <motion.div whileTap={{ scale: 0.94 }}>
              <Link to={`/products/${product.slug}`} className="btn-inquire-sm" style={{ background: '#e2e8f0', color: '#0f172a' }} title="View details">
                <Eye size={14} />
              </Link>
            </motion.div>
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => onInquire && onInquire(product)}
              className="btn-inquire-sm"
              title="Inquire about this product"
            >
              Inquire
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
