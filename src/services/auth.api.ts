import api from './api';
import { Role } from '../types/auth';

export const register = (phone: string, role: Role) =>
  api.post('/auth/register', { phone, role });

export const login = (phone: string) =>
  api.post('/auth/login', { phone });

export const verifyOTP = (phone: string, otp: string) =>
  api.post('/auth/verify-otp', { phone, otp });

export const resendOTP = (phone: string) =>
  api.post('/auth/resend-otp', { phone });

export const me = () =>
  api.get('/auth/me');
