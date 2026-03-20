import { Platform } from 'react-native';

const getBackendUrl = () => {
  if (__DEV__) {
    // For Expo Go on physical devices, we must use the machine's local IP address
    // instead of localhost or 10.0.2.2.
    return 'http://10.235.53.135:8000/api';
  }
  // TODO: Add production URL here when deploying
  return 'https://your-production-url.com/api';
};

export const API_URL = getBackendUrl();
export const TOKEN_STORAGE_KEY = '@handyman_token';
export const OTP_EXPIRY_MINUTES = 10;
export const API_TIMEOUT = 15000;
