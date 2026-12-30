import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api';
import ProductCard from '../components/ProductCard';
import { Search, Filter, SlidersHorizontal, Package } from 'lucide-react';

export default function Products({ onOpenInquiry }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'newest';
  const page = searchParams.get('page') || '1';

  useEffect(() => {
    async function fetchCategories() {
      const res = await api.getCategories();
      if (res.success) setCategories(res.flat || []);
    }
    fetchCategories();
  }, []);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      const res = await api.getProducts({
        search,
        category,
        sort,
        page,
        limit: 12
      });
      setLoading(false);
      if (res.success) {
        setProducts(res.data || []);
        if (res.pagination) setPagination(res.pagination);
      }
    }
    loadProducts();
  }, [search, category, sort, page]);

  const updateFilter = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  return (
    <div className="section">
      <div className="section-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', marginBottom: '30px' }}>
          <div>
            <h1 className="section-title" style={{ marginBottom: '4px' }}>Product Catalog</h1>
            <p style={{ color: '#64748b' }}>
              Browse our complete range of sanitaryware, faucets, vanities, and shower systems.
            </p>
          </div>

          {/* Sort & Filter Controls */}
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <SlidersHorizontal size={16} color="#64748b" />
              <select
                className="form-select"
                value={sort}
                onChange={(e) => updateFilter('sort', e.target.value)}
                style={{ width: '180px', padding: '8px 12px' }}
              >
                <option value="newest">Newest First</option>
                <option value="name_asc">Name (A – Z)</option>
                <option value="name_desc">Name (Z – A)</option>
                <option value="price_asc">Price (Low to High)</option>
                <option value="price_desc">Price (High to Low)</option>
              </select>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '30px' }}>
          {/* Sidebar */}
          <div>
            <div style={{ background: '#ffffff', padding: '24px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
              <h3 style={{ fontSize: '1.15rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Filter size={18} color="#d97706" /> Filter Categories
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <button
                  onClick={() => updateFilter('category', '')}
                  style={{
                    textAlign: 'left',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    background: category === '' ? '#fef3c7' : 'transparent',
                    color: category === '' ? '#b45309' : '#1e293b',
                    fontWeight: category === '' ? '700' : '500'
                  }}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => updateFilter('category', cat.slug)}
                    style={{
                      textAlign: 'left',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      background: category === cat.slug ? '#fef3c7' : 'transparent',
                      color: category === cat.slug ? '#b45309' : '#475569',
                      fontWeight: category === cat.slug ? '700' : '500',
                      fontSize: '0.9rem'
                    }}
                  >
                    {cat.name} {cat.product_count !== undefined ? `(${cat.product_count})` : ''}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '60px', color: '#64748b' }}>
                Loading catalog products...
              </div>
            ) : products.length === 0 ? (
              <div style={{ background: '#ffffff', padding: '60px', borderRadius: '16px', textAlign: 'center', border: '1px solid #e2e8f0' }}>
                <Package size={48} color="#94a3b8" style={{ marginBottom: '16px' }} />
                <h3>No products found</h3>
                <p style={{ color: '#64748b', marginTop: '8px' }}>
                  Try adjusting your search query or category filters.
                </p>
              </div>
            ) : (
              <>
                <div className="product-grid">
                  {products.map((product) => (
                    <ProductCard key={product.id} product={product} onInquire={() => onOpenInquiry && onOpenInquiry(product)} />
                  ))}
                </div>

                {/* Pagination */}
                {pagination.pages > 1 && (
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '40px' }}>
                    {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        onClick={() => updateFilter('page', String(p))}
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '8px',
                          border: '1px solid #e2e8f0',
                          background: pagination.page === p ? '#d97706' : '#ffffff',
                          color: pagination.page === p ? '#ffffff' : '#1e293b',
                          fontWeight: '700'
                        }}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
