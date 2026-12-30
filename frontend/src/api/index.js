const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request(endpoint, options = {}) {
  const defaultHeaders = {
    'Accept': 'application/json'
  };

  if (!(options.body instanceof FormData)) {
    defaultHeaders['Content-Type'] = 'application/json';
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers
    },
    credentials: 'same-origin'
  };

  const response = await fetch(`${API_BASE}${endpoint}`, config);
  const data = await response.json().catch(() => ({ success: false, message: 'Invalid server response' }));

  if (!response.ok && !data.message) {
    data.message = `HTTP Error ${response.status}`;
  }

  return data;
}

export const api = {
  // Auth
  login: (username, password) => request('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  getMe: () => request('/auth/me'),
  changePassword: (currentPassword, newPassword) => request('/auth/change-password', { method: 'POST', body: JSON.stringify({ currentPassword, newPassword }) }),

  // Products
  getProducts: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/products${query ? '?' + query : ''}`);
  },
  getProductBySlug: (slug) => request(`/products/${slug}`),
  createProduct: (data) => request('/products', { method: 'POST', body: JSON.stringify(data) }),
  updateProduct: (id, data) => request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProduct: (id) => request(`/products/${id}`, { method: 'DELETE' }),

  // Categories
  getCategories: () => request('/categories'),
  getCategoryBySlug: (slug) => request(`/categories/${slug}`),
  createCategory: (data) => request('/categories', { method: 'POST', body: JSON.stringify(data) }),
  updateCategory: (id, data) => request(`/categories/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCategory: (id) => request(`/categories/${id}`, { method: 'DELETE' }),

  // Brands
  getBrands: () => request('/brands'),
  createBrand: (data) => request('/brands', { method: 'POST', body: JSON.stringify(data) }),
  updateBrand: (id, data) => request(`/brands/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteBrand: (id) => request(`/brands/${id}`, { method: 'DELETE' }),

  // Inquiries
  submitInquiry: (data) => request('/inquiries', { method: 'POST', body: JSON.stringify(data) }),
  getInquiries: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return request(`/inquiries${query ? '?' + query : ''}`);
  },
  getInquiryById: (id) => request(`/inquiries/${id}`),
  updateInquiry: (id, data) => request(`/inquiries/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  // Settings
  getPublicSettings: () => request('/settings/public'),
  getAdminSettings: () => request('/settings'),
  updateSettings: (data) => request('/settings', { method: 'PUT', body: JSON.stringify(data) }),

  // Pages
  getPage: (slug) => request(`/pages/${slug}`),
  getPages: () => request('/pages'),
  updatePage: (slug, data) => request(`/pages/${slug}`, { method: 'PUT', body: JSON.stringify(data) }),

  // Media
  getMedia: () => request('/media'),
  uploadMedia: (formData) => request('/media/upload', { method: 'POST', body: formData }),
  deleteMedia: (filename, force = false) => request(`/media/${filename}${force ? '?force=true' : ''}`, { method: 'DELETE' })
};
