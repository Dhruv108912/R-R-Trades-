import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../api';
import ImageGallery from '../components/ImageGallery';
import ProductCard from '../components/ProductCard';
import { ChevronRight, ShieldCheck, Truck, PhoneCall, Send, Package } from 'lucide-react';

export default function ProductDetail({ onOpenInquiry }) {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      const res = await api.getProductBySlug(slug);
      setLoading(false);
      if (res.success) {
        setProduct(res.data);
      }
    }
    loadProduct();
  }, [slug]);

  if (loading) {
    return <div className="section" style={{ textAlign: 'center', padding: '100px' }}>Loading product details...</div>;
  }

  if (!product) {
    return (
      <div className="section" style={{ textAlign: 'center', padding: '100px' }}>
        <h2>Product Not Found</h2>
        <p style={{ marginTop: '10px' }}><Link to="/products" className="btn-primary">Return to Catalog</Link></p>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="section-container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#64748b', marginBottom: '30px' }}>
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to="/products">Products</Link>
          {product.category_name && (
            <>
              <ChevronRight size={14} />
              <Link to={`/products?category=${product.category_slug}`}>{product.category_name}</Link>
            </>
          )}
          <ChevronRight size={14} />
          <span style={{ color: '#0f172a', fontWeight: 600 }}>{product.name}</span>
        </div>

        {/* Detail Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', marginBottom: '60px' }}>
          {/* Gallery */}
          <ImageGallery images={product.images} fallbackTitle={product.name} />

          {/* Product Info */}
          <div>
            {product.category_name && (
              <span style={{ background: '#fef3c7', color: '#b45309', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase' }}>
                {product.category_name}
              </span>
            )}
            <h1 style={{ fontSize: '2.4rem', color: '#0f172a', margin: '12px 0' }}>{product.name}</h1>

            {product.sku && (
              <div style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '16px' }}>
                SKU / Item Code: <strong style={{ color: '#0f172a' }}>{product.sku}</strong>
              </div>
            )}

            {product.brand_name && (
              <div style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '20px' }}>
                Brand: <strong style={{ color: '#d97706' }}>{product.brand_name}</strong>
              </div>
            )}

            <div style={{ padding: '20px 0', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0', marginBottom: '24px' }}>
              {product.show_price && product.price ? (
                <div>
                  <span style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a' }}>
                    ₹{parseFloat(product.price).toLocaleString('en-IN')}
                  </span>
                  <span style={{ fontSize: '0.85rem', color: '#64748b', marginLeft: '8px' }}>(Taxes extra as applicable)</span>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, color: '#d97706' }}>Price Available Upon Inquiry</div>
                  <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '4px' }}>
                    Contact R R Traders for bulk pricing and project quotes.
                  </p>
                </div>
              )}
            </div>

            {product.short_description && (
              <p style={{ color: '#475569', fontSize: '1rem', marginBottom: '24px', lineHeight: '1.6' }}>
                {product.short_description}
              </p>
            )}

            <div style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
              <button
                onClick={() => onOpenInquiry && onOpenInquiry(product)}
                className="btn-primary"
                style={{ padding: '16px 32px', fontSize: '1.05rem', flexGrow: 1, justifyContent: 'center' }}
              >
                <Send size={18} /> Inquire About This Item
              </button>
            </div>

            {/* Business Commitments */}
            <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#334155' }}>
                <ShieldCheck size={20} color="#d97706" /> 100% Genuine Brass & Sanitaryware Warranty
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#334155' }}>
                <Package size={20} color="#d97706" /> Available at Swaminarayan Shopping Center, Anand
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#334155' }}>
                <PhoneCall size={20} color="#d97706" /> Direct assistance via Phone & WhatsApp
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Description */}
        {product.description && (
          <div style={{ background: '#ffffff', padding: '40px', borderRadius: '16px', border: '1px solid #e2e8f0', marginBottom: '60px' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '16px' }}>Product Specifications & Overview</h3>
            <p style={{ color: '#334155', lineHeight: '1.8', whiteSpace: 'pre-line' }}>{product.description}</p>
          </div>
        )}

        {/* Related Products */}
        {product.related && product.related.length > 0 && (
          <div>
            <h3 style={{ fontSize: '1.6rem', marginBottom: '24px' }}>Related Products</h3>
            <div className="product-grid">
              {product.related.map((rel) => (
                <ProductCard key={rel.id} product={rel} onInquire={() => onOpenInquiry && onOpenInquiry(rel)} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
