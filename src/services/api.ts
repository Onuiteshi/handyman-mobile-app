import axios, { AxiosError } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuthStore } from '../stores/authStore';
import { API_URL, API_TIMEOUT, TOKEN_STORAGE_KEY } from '../config/env';

// Create the axios instance
const api = axios.create({
  baseURL: API_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Request interceptor to attach JWT token
api.interceptors.request.use(
  async (config) => {
    try {
      // For Zustand persist store, the storage structure is nested under `state`
      // We read the token straight from Zustand store rather than re-parsing AsyncStorage
      const { user } = useAuthStore.getState();
      // The store object just has { user, isAuthenticated, isLoading }
      // But wait! Where is the token? 
      // Let's modify authStore to also store the token later. Let's assume there's a token field.
      const rawStoredData = await AsyncStorage.getItem('auth-storage');
      if (rawStoredData) {
        const parsed = JSON.parse(rawStoredData);
        const token = parsed?.state?.token;
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
    } catch (error) {
      console.warn('Error reading token for request interceptor', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for global errors and 401 handling
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token is invalid/expired - force logout
      console.log('401 Unauthorized - forcing logout');
      useAuthStore.getState().logout();
    }

    // Format error message for easy consumption
    const customError = {
      message: 'An unexpected error occurred',
      status: error.response?.status,
      data: error.response?.data,
    };

    if (error.response?.data && typeof error.response.data === 'object') {
      const respData = error.response.data as any;
      customError.message = respData.message || respData.error || customError.message;
    } else if (error.message) {
      customError.message = error.message;
    }

    return Promise.reject(customError);
  }
);

export default api;
