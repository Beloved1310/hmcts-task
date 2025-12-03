import axios, { AxiosInstance, AxiosError } from 'axios';
import { CreateTaskRequest, CreateTaskResponse, ApiError } from '../types/task';

// Create axios instance with default config
const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    return Promise.reject(error);
  }
);

export const taskService = {
  /**
   * Create a new task
   */
  createTask: async (taskData: CreateTaskRequest): Promise<CreateTaskResponse> => {
    const response = await apiClient.post<CreateTaskResponse>('/api/tasks', taskData);
    return response.data;
  },
};

export default apiClient;

