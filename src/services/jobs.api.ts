import api from './api';

export interface CreateJobData {
  serviceId: string;
  description: string;
  latitude: number;
  longitude: number;
  photoUrls?: string[];
  preferredTime?: string;
}

export const createJob = (data: CreateJobData) =>
  api.post('/jobs', data);

export const getMyJobs = () =>
  api.get('/jobs');

export const getJobById = (id: string) =>
  api.get(`/jobs/${id}`);

export const cancelJob = (id: string) =>
  api.post(`/jobs/${id}/cancel`);

// Artisan routes
export const getAvailableJobs = (lat?: number, lng?: number, radius?: number) =>
  api.get('/jobs/available', { params: { lat, lng, radius } });

export const acceptJob = (id: string) =>
  api.post(`/jobs/${id}/accept`);

export const updateJobStatus = (id: string, status: string) =>
  api.put(`/jobs/${id}/status`, { status });
