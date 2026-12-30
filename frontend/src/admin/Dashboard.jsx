import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, FolderTree, Mail, Star, Eye } from 'lucide-react';
import { api } from '../api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    publishedProducts: 0,
    featuredProducts: 0,
    categories: 0,
    inquiries: 0
  });
  const [recentInquiries, setRecentInquiries] = useState([]);

  useEffect(() => {
    async function loadMetrics() {
      const [prodRes, catRes, inqRes] = await Promise.all([
        api.getProducts({ limit: 100 }),
        api.getCategories(),
        api.getInquiries({ limit: 5 })
      ]);

      if (prodRes.success && prodRes.data) {
        const prods = prodRes.data;
        setStats((prev) => ({
          ...prev,
          totalProducts: prods.length,
          publishedProducts: prods.filter(p => p.is_published).length,
          featuredProducts: prods.filter(p => p.is_featured).length
        }));
      }

      if (catRes.success && catRes.flat) {
        setStats((prev) => ({ ...prev, categories: catRes.flat.length }));
      }

      if (inqRes.success && inqRes.data) {
        setRecentInquiries(inqRes.data);
        if (inqRes.pagination) {
          setStats((prev) => ({ ...prev, inquiries: inqRes.pagination.total }));
        }
      }
    }
    loadMetrics();
  }, []);

  return (
    <div>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2rem', color: '#0f172a' }}>Dashboard Overview</h1>
        <p style={{ color: '#64748b' }}>Welcome to R R Traders Management System</p>
      </div>

      {/* Metrics Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>Total Products</span>
            <div style={{ width: '40px', height: '40px', background: '#e0f2fe', color: '#0284c7', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Package size={20} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a' }}>{stats.totalProducts}</div>
          <div style={{ fontSize: '0.8rem', color: '#16a34a', marginTop: '4px' }}>{stats.publishedProducts} Published</div>
        </div>

        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>Categories</span>
            <div style={{ width: '40px', height: '40px', background: '#fef3c7', color: '#d97706', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FolderTree size={20} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a' }}>{stats.categories}</div>
          <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>Active collection groups</div>
        </div>

        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>Featured Products</span>
            <div style={{ width: '40px', height: '40px', background: '#fce7f3', color: '#db2777', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Star size={20} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a' }}>{stats.featuredProducts}</div>
          <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>Displayed on Homepage</div>
        </div>

        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ color: '#64748b', fontSize: '0.85rem', fontWeight: 600 }}>Total Inquiries</span>
            <div style={{ width: '40px', height: '40px', background: '#dcfce7', color: '#16a34a', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Mail size={20} />
            </div>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a' }}>{stats.inquiries}</div>
          <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>Customer quote requests</div>
        </div>
      </div>

      {/* Recent Inquiries Table */}
      <div style={{ background: '#ffffff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '1.25rem', color: '#0f172a' }}>Recent Customer Inquiries</h3>
          <Link to="/admin/inquiries" style={{ color: '#d97706', fontWeight: 600, fontSize: '0.9rem' }}>View All Inquiries →</Link>
        </div>

        {recentInquiries.length === 0 ? (
          <p style={{ color: '#64748b' }}>No recent inquiries.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone / Email</th>
                <th>Subject / Product</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentInquiries.map((inq) => (
                <tr key={inq.id}>
                  <td><strong>{inq.customer_name}</strong></td>
                  <td>{inq.phone}<br /><span style={{ color: '#64748b', fontSize: '0.8rem' }}>{inq.email}</span></td>
                  <td>{inq.product_name || inq.subject}</td>
                  <td>
                    <span style={{
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      background: inq.status === 'new' ? '#fef3c7' : inq.status === 'in_progress' ? '#e0f2fe' : '#dcfce7',
                      color: inq.status === 'new' ? '#b45309' : inq.status === 'in_progress' ? '#0284c7' : '#15803d'
                    }}>
                      {inq.status.toUpperCase()}
                    </span>
                  </td>
                  <td>{new Date(inq.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
