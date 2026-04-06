import axios from 'axios';
import type { ApiError } from '@/types/common';

const apiClient = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error) && error.response) {
      const apiError: ApiError = error.response.data?.error ?? {
        code: 'UNKNOWN_ERROR',
        message: error.response.data?.message ?? error.message,
      };
      return Promise.reject(apiError);
    }
    return Promise.reject({
      code: 'NETWORK_ERROR',
      message: 'Unable to connect to the server',
    } satisfies ApiError);
  }
);

export default apiClient;
