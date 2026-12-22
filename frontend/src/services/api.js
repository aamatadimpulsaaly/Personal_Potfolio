import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 12000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('portfolio_admin_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && error.config?.url?.includes('/auth/me')) {
      localStorage.removeItem('portfolio_admin_token');
    }
    return Promise.reject(error);
  }
);

export const portfolioApi = {
  get: () => api.get('/portfolio'),
  update: (payload) => api.put('/portfolio', payload),
};

export const projectApi = {
  getAll: (params) => api.get('/projects', { params }),
  getById: (id) => api.get(`/projects/${id}`),
  create: (payload) => api.post('/projects', payload),
  update: (id, payload) => api.put(`/projects/${id}`, payload),
  remove: (id) => api.delete(`/projects/${id}`),
};

export const contactApi = {
  submit: (payload) => api.post('/contact', payload),
  getAll: () => api.get('/contact'),
  updateStatus: (id, status) => api.patch(`/contact/${id}/status`, { status }),
  remove: (id) => api.delete(`/contact/${id}`),
};

export const authApi = {
  login: (credentials) => api.post('/auth/login', credentials),
  me: () => api.get('/auth/me'),
};

export default api;
