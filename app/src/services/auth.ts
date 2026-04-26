import AsyncStorage from '@react-native-async-storage/async-storage';
import { login as apiLogin } from './api';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'staff';
}

export const signIn = async (email: string, password: string): Promise<AuthUser> => {
  const res = await apiLogin(email, password);
  const { token, user } = res.data;
  await AsyncStorage.setItem('token', token);
  await AsyncStorage.setItem('user', JSON.stringify(user));
  return user;
};

export const signOut = async () => {
  await AsyncStorage.removeItem('token');
  await AsyncStorage.removeItem('user');
};

export const getStoredUser = async (): Promise<AuthUser | null> => {
  const raw = await AsyncStorage.getItem('user');
  return raw ? JSON.parse(raw) : null;
};
