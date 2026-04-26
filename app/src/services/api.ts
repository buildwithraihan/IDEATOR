import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = 'http://localhost:3000/api';

const api = axios.create({ baseURL: BASE_URL, timeout: 10000 });

// Attach JWT token to every request
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const login = (email: string, password: string) =>
  api.post('/auth/login', { email, password });

// Delegates
export const getDelegates = (search?: string) =>
  api.get('/delegates', { params: { search } });

export const getDelegateByQR = (qr_code: string) =>
  api.get(`/delegates/qr/${qr_code}`);

export const getDelegateById = (id: string) =>
  api.get(`/delegates/${id}`);

// Registration
export const confirmRegistration = (delegate_id: string) =>
  api.post('/registration/confirm', { delegate_id });

// Entry
export const grantEntry = (delegate_id: string) =>
  api.post('/entry/scan', { delegate_id });

// Kit
export const distributeKit = (delegate_id: string) =>
  api.post('/kit/distribute', { delegate_id });

// Coupons
export const redeemCoupon = (delegate_id: string, type: 'lunch' | 'dinner') =>
  api.post('/coupon/redeem', { delegate_id, type });

// Dashboard stats
export const getDashboardStats = () =>
  api.get('/dashboard/stats');

// Activity logs
export const getActivityLogs = (filters?: { date?: string; staff?: string; type?: string }) =>
  api.get('/logs', { params: filters });

// Admin
export const createEvent = (data: any) => api.post('/admin/events', data);
export const uploadDelegateCSV = (formData: FormData) =>
  api.post('/admin/delegates/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
export const generateQRCodes = (event_id: string) =>
  api.post('/admin/qr/generate', { event_id });

export default api;
