import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:3001/api', timeout: 8000 });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const login = (email: string, password: string) =>
  api.post('/auth/login', { email, password });

export const getDelegates = (search?: string) =>
  api.get('/delegates', { params: { search } });

export const getDelegateByQR = (qr: string) =>
  api.get(`/delegates/qr/${qr}`);

export const getDashboardStats = () => api.get('/dashboard/stats');
export const getActivityLogs = (filters?: object) => api.get('/logs', { params: filters });

export const confirmRegistration = (id: string) =>
  api.post('/registration/confirm', { delegate_id: id });
export const grantEntry = (id: string) =>
  api.post('/entry/scan', { delegate_id: id });
export const distributeKit = (id: string) =>
  api.post('/kit/distribute', { delegate_id: id });
export const redeemCoupon = (id: string, type: 'lunch' | 'dinner') =>
  api.post('/coupon/redeem', { delegate_id: id, type });

export const createEvent = (data: object) => api.post('/admin/events', data);
export const generateQRCodes = (event_id: string) =>
  api.post('/admin/qr/generate', { event_id });

export default api;
