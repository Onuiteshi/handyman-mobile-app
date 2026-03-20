// Types mapped straight from the Prisma schema

export enum Role {
  CUSTOMER = 'CUSTOMER',
  ARTISAN = 'ARTISAN',
  ADMIN = 'ADMIN'
}

export enum AuthProvider {
  EMAIL = 'EMAIL',
  PHONE = 'PHONE',
  OAUTH_GOOGLE = 'OAUTH_GOOGLE'
}

export interface User {
  id: string;
  email?: string;
  phone?: string;
  name?: string;
  address?: string;
  role: Role;
  authProvider: AuthProvider;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  profileComplete: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  token?: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginResponse {
  message: string;
  token?: string;
  user?: User;
}

export interface RegisterResponse {
  message: string;
  token?: string;
  user?: User;
}

export interface VerifyOTPResponse {
  message: string;
  token: string;
  user: User;
}
