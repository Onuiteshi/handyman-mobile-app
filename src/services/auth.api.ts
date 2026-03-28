import { Role } from '../types/auth';
import api from './api';

// Signup - Register new user and send OTP
export const register = (phone: string, role: Role) =>
  api.post('/auth/signup', { identifier: phone, role });

// Login - Send OTP to existing user
export const login = (phone: string) =>
  api.post('/auth/login', { identifier: phone });

// Verify OTP for signup
export const verifySignupOTP = (phone: string, otp: string) =>
  api.post('/auth/verify-signup', { identifier: phone, otp, type: 'SIGNUP' });

// Verify OTP for login
export const verifyLoginOTP = (phone: string, otp: string) =>
  api.post('/auth/verify-login', { identifier: phone, otp, type: 'LOGIN' });

// Resend OTP (reuse login endpoint to send new OTP)
export const resendOTP = (phone: string) =>
  api.post('/auth/login', { identifier: phone });

export const me = () =>
  api.get('/auth/me');
