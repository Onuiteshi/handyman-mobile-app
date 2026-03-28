import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as categoriesApi from '../services/categories.api';
import * as jobsApi from '../services/jobs.api';

// ----------------------------------------------------------------------
// Categories
// ----------------------------------------------------------------------
export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await categoriesApi.getAllCategories();
      // Backend returns { message, categories }
      const data = response.data?.categories || response.data?.data || response.data || [];
      // Ensure it's always an array
      return Array.isArray(data) ? data : [];
    },
  });
};

// ----------------------------------------------------------------------
// Jobs
// ----------------------------------------------------------------------
export const useMyJobs = () => {
  return useQuery({
    queryKey: ['myJobs'],
    queryFn: async () => {
      const response = await jobsApi.getMyJobs();
      // Backend returns { message, jobs } or { message, data }
      const data = response.data?.jobs || response.data?.data || response.data || [];
      // Ensure it's always an array
      return Array.isArray(data) ? data : [];
    },
  });
};

export const useJob = (id: string) => {
  return useQuery({
    queryKey: ['job', id],
    queryFn: async () => {
      const { data } = await jobsApi.getJobById(id);
      return data;
    },
    enabled: !!id,
  });
};

export const useCreateJob = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: jobsApi.CreateJobData) => jobsApi.createJob(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myJobs'] });
    },
  });
};

export const useCancelJob = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => jobsApi.cancelJob(id),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['job', variables] });
      queryClient.invalidateQueries({ queryKey: ['myJobs'] });
    },
  });
};

// ----------------------------------------------------------------------
// Artisan specific hooks
// ----------------------------------------------------------------------
export const useAvailableJobs = (lat?: number, lng?: number, radius?: number) => {
  return useQuery({
    queryKey: ['availableJobs', lat, lng, radius],
    queryFn: async () => {
      const { data } = await jobsApi.getAvailableJobs(lat, lng, radius);
      return data;
    },
  });
};

export const useAcceptJob = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => jobsApi.acceptJob(id),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['job', variables] });
      queryClient.invalidateQueries({ queryKey: ['myJobs'] });
      queryClient.invalidateQueries({ queryKey: ['availableJobs'] });
    },
  });
};

export const useUpdateJobStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      jobsApi.updateJobStatus(id, status),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['job', variables.id] });
      queryClient.invalidateQueries({ queryKey: ['myJobs'] });
    },
  });
};
