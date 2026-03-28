import { useMutation } from '@tanstack/react-query';
import * as authApi from '../services/auth.api';
import * as usersApi from '../services/users.api';
import { useAuthStore } from '../stores/authStore';
import { Role } from '../types/auth';

// ----------------------------------------------------------------------
// Register Mutation
// ----------------------------------------------------------------------
export const useSignup = () => {
  return useMutation({
    mutationFn: (data: { phone: string; role: Role }) => authApi.register(data.phone, data.role),
  });
};

// ----------------------------------------------------------------------
// Login Mutation
// ----------------------------------------------------------------------
export const useLogin = () => {
  return useMutation({
    mutationFn: (phone: string) => authApi.login(phone),
  });
};

// ----------------------------------------------------------------------
// Verify OTP Mutation (for both signup and login)
// ----------------------------------------------------------------------
export const useVerifyOTP = () => {
  const setToken = useAuthStore((state) => state.setToken);
  const setUser = useAuthStore((state) => state.setUser);
  const setAuthenticated = useAuthStore((state) => state.setAuthenticated);

  return useMutation({
    mutationFn: (data: { phone: string; otp: string; isSignup?: boolean }) => {
      // Use different endpoint based on whether it's signup or login
      if (data.isSignup) {
        return authApi.verifySignupOTP(data.phone, data.otp);
      }
      return authApi.verifyLoginOTP(data.phone, data.otp);
    },
    onSuccess: (response) => {
      // API returns { message, token, user }
      const { token, user } = response.data;
      if (token && user) {
        setToken(token);
        setUser(user as any);
        // Only set fully authenticated if profile is complete
        if (user.profileComplete) {
          setAuthenticated(true);
        }
      }
    },
  });
};

// ----------------------------------------------------------------------
// Complete Profile Mutation
// ----------------------------------------------------------------------
export const useCompleteProfile = () => {
  const setUser = useAuthStore((state) => state.setUser);
  const setAuthenticated = useAuthStore((state) => state.setAuthenticated);

  return useMutation({
    mutationFn: (data: usersApi.UpdateProfileData) => usersApi.updateUserProfile(data),
    onSuccess: (response) => {
      // API returns { message, user }
      const { user } = response.data;
      if (user) {
        setUser(user as any);
        if (user.profileComplete) {
          setAuthenticated(true);
        }
      }
    },
  });
};

// ----------------------------------------------------------------------
// Resend OTP Mutation
// ----------------------------------------------------------------------
export const useResendOTP = () => {
  return useMutation({
    mutationFn: (phone: string) => authApi.resendOTP(phone),
  });
};

// ----------------------------------------------------------------------
// Logout Mutation
// ----------------------------------------------------------------------
export const useLogout = () => {
  const logout = useAuthStore((state) => state.logout);
  return {
    mutate: () => {
      logout();
    },
  };
};
