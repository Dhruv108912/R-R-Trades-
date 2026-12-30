import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, FolderTree, Award, Image, Mail, FileText, Settings, LogOut, ExternalLink } from 'lucide-react';
import { api } from '../api';

export default function AdminLayout({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await api.logout();
    setUser(null);
    navigate('/admin/login');
  };

  return (
    <div className="admin-wrapper">
      <aside className="admin-sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div className="logo-icon" style={{ width: '36px', height: '36px', fontSize: '1rem' }}>RR</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#ffffff' }}>R R Traders</div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Admin Panel</div>
          </div>
        </div>

        <nav className="admin-nav">
          <NavLink to="/admin" end><LayoutDashboard size={18} /> Dashboard</NavLink>
          <NavLink to="/admin/products"><Package size={18} /> Products</NavLink>
          <NavLink to="/admin/categories"><FolderTree size={18} /> Categories</NavLink>
          <NavLink to="/admin/brands"><Award size={18} /> Brands</NavLink>
          <NavLink to="/admin/media"><Image size={18} /> Media Library</NavLink>
          <NavLink to="/admin/inquiries"><Mail size={18} /> Customer Inquiries</NavLink>
          <NavLink to="/admin/pages"><FileText size={18} /> Website Pages</NavLink>
          <NavLink to="/admin/settings"><Settings size={18} /> Business Settings</NavLink>
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ fontSize: '0.85rem', color: '#cbd5e1', marginBottom: '12px' }}>
            Logged in as <strong>{user?.username}</strong>
          </div>
          <a href="/" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', fontSize: '0.85rem', marginBottom: '12px' }}>
            <ExternalLink size={14} /> View Public Website
          </a>
          <button onClick={handleLogout} style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', width: '100%' }}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
}
