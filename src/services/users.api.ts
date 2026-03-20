import api from './api';

export interface UpdateProfileData {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
}

export const updateUserProfile = (data: UpdateProfileData) => 
  api.put('/users/profile', data);

export const getUserStats = () =>
  api.get('/users/stats');
