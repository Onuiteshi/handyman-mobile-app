import { useMutation } from '@tanstack/react-query';
import * as authApi from '../services/auth.api';
import * as usersApi from '../services/users.api';
import { Role } from '../types/auth';
import { useAuthStore } from '../stores/authStore';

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
// Verify OTP Mutation
// ----------------------------------------------------------------------
export const useVerifyOTP = () => {
  const setToken = useAuthStore((state) => state.setToken);
  const setUser = useAuthStore((state) => state.setUser);
  const setAuthenticated = useAuthStore((state) => state.setAuthenticated);

  return useMutation({
    mutationFn: (data: { phone: string; otp: string }) => authApi.verifyOTP(data.phone, data.otp),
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
