
const getBackendUrl = () => {
  if (__DEV__) {
    // For physical devices (both Android and iOS), use your machine's local IP
    // Make sure your phone and computer are on the same WiFi network
    return 'http://192.168.1.118:8000/api';
    
    // Alternative configurations:
    // For Android emulator: 'http://10.0.2.2:8000/api'
    // For iOS simulator: 'http://localhost:8000/api'
  }
  // TODO: Add production URL here when deploying
  return 'https://your-production-url.com/api';
};

export const API_URL = getBackendUrl();
export const TOKEN_STORAGE_KEY = '@handyman_token';
export const OTP_EXPIRY_MINUTES = 10;
export const API_TIMEOUT = 15000;
