const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('dffe_token');
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Request failed.');
  }

  return data;
}

export const api = {
  login: (username, password) => request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password })
  }),
  getMe: () => request('/auth/me'),
  getCatalog: () => request('/catalog'),
  createCatalogItem: (payload) => request('/catalog', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),
  updateCatalogItem: (id, payload) => request(`/catalog/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  }),
  deleteCatalogItem: (id) => request(`/catalog/${id}`, { method: 'DELETE' }),
  getAccessions: () => request('/accession'),
  getCirculation: () => request('/circulation'),
  checkoutItem: (payload) => request('/circulation/checkout', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),
  returnItem: (payload) => request('/circulation/return', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),
  renewItem: (payload) => request('/circulation/renew', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),
  getInventory: () => request('/inventory'),
  auditInventory: (payload) => request('/inventory/audit', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),
  getReports: () => request('/reports'),
  getReminders: () => request('/reminders'),
  getNotifications: () => request('/notifications'),
  getILL: () => request('/ill'),
  requestILL: (payload) => request('/ill/request', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),
  getLabel: (itemId) => request(`/labels/${itemId}`),
  getAuditLog: () => request('/audit')
};
