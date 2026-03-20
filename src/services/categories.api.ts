import api from './api';

export const getAllCategories = () =>
  api.get('/service-categories');

export const getCategoryById = (id: string) =>
  api.get(`/service-categories/${id}`);
