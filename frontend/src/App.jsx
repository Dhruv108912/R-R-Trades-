import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Services from './pages/Services';
import Inquiry from './pages/Inquiry';
import Contact from './pages/Contact';

import AdminLayout from './admin/AdminLayout';
import AdminLogin from './admin/AdminLogin';
import Dashboard from './admin/Dashboard';
import ProductList from './admin/ProductList';
import ProductForm from './admin/ProductForm';
import CategoryManager from './admin/CategoryManager';
import BrandManager from './admin/BrandManager';
import MediaLibrary from './admin/MediaLibrary';
import InquiryManager from './admin/InquiryManager';
import PageEditor from './admin/PageEditor';
import SettingsManager from './admin/SettingsManager';

import { api } from './api';

export default function App() {
  const [settings, setSettings] = useState(null);
  const [adminUser, setAdminUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedProductForInquiry, setSelectedProductForInquiry] = useState(null);

  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  useEffect(() => {
    async function init() {
      const [settingRes, meRes] = await Promise.all([
        api.getPublicSettings(),
        api.getMe()
      ]);

      if (settingRes.success) setSettings(settingRes.data);
      if (meRes.success && meRes.data) setAdminUser(meRes.data);
      setAuthChecked(true);
    }
    init();
  }, []);

  const openInquiryModal = (product = null) => {
    setSelectedProductForInquiry(product);
    setInquiryModalOpen(true);
  };

  if (!authChecked) {
    return <div style={{ textAlign: 'center', padding: '100px', color: '#64748b' }}>Initializing application...</div>;
  }

  return (
    <div>
      {!isAdminRoute && (
        <Header settings={settings} onOpenInquiry={() => openInquiryModal()} />
      )}

      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home onOpenInquiry={openInquiryModal} />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products onOpenInquiry={openInquiryModal} />} />
        <Route path="/products/:slug" element={<ProductDetail onOpenInquiry={openInquiryModal} />} />
        <Route path="/services" element={<Services />} />
        <Route path="/inquiry" element={<Inquiry />} />
        <Route path="/contact" element={<Contact settings={settings} onOpenInquiry={openInquiryModal} />} />

        {/* Admin Login */}
        <Route
          path="/admin/login"
          element={adminUser ? <Navigate to="/admin" replace /> : <AdminLogin setUser={setAdminUser} />}
        />

        {/* Admin Protected Routes */}
        <Route
          path="/admin"
          element={adminUser ? <AdminLayout user={adminUser} setUser={setAdminUser} /> : <Navigate to="/admin/login" replace />}
        >
          <Route index element={<Dashboard />} />
          <Route path="products" element={<ProductList />} />
          <Route path="products/new" element={<ProductForm />} />
          <Route path="products/:id/edit" element={<ProductForm />} />
          <Route path="categories" element={<CategoryManager />} />
          <Route path="brands" element={<BrandManager />} />
          <Route path="media" element={<MediaLibrary />} />
          <Route path="inquiries" element={<InquiryManager />} />
          <Route path="pages" element={<PageEditor />} />
          <Route path="settings" element={<SettingsManager />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {!isAdminRoute && <Footer settings={settings} />}

      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        product={selectedProductForInquiry}
      />
    </div>
  );
}
