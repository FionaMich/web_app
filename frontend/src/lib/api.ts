import axios from 'axios';

// API base URL - update this to match your FastAPI server URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://10.2.43.138:8000/redoc';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// API endpoints based on your FastAPI documentation
export const endpoints = {
  // Ping endpoint
  ping: () => api.get('/ping'),
  
  // Teams endpoints
  teams: {
    getAll: () => api.get('/teams/'),
    getById: (id: number) => api.get(`/teams/${id}`),
    create: (data: any) => api.post('/teams/', data),
    update: (id: number, data: any) => api.put(`/teams/${id}`, data),
    delete: (id: number) => api.delete(`/teams/${id}`),
  },
  
  // Runs endpoints
  runs: {
    getAll: () => api.get('/runs/'),
    getById: (id: number) => api.get(`/runs/${id}`),
    create: (data: any) => api.post('/runs/', data),
    update: (id: number, data: any) => api.put(`/runs/${id}`, data),
    delete: (id: number) => api.delete(`/runs/${id}`),
  },
  
  // Scores endpoints
  scores: {
    getAll: () => api.get('/scores/'),
    getById: (id: number) => api.get(`/scores/${id}`),
    create: (data: any) => api.post('/scores/', data),
    update: (id: number, data: any) => api.put(`/scores/${id}`, data),
    delete: (id: number) => api.delete(`/scores/${id}`),
  },
  
  // Crop Status endpoints
  cropStatus: {
    getAll: () => api.get('/crop-status/'),
    getById: (id: number) => api.get(`/crop-status/${id}`),
    create: (data: any) => api.post('/crop-status/', data),
    update: (id: number, data: any) => api.put(`/crop-status/${id}`, data),
    delete: (id: number) => api.delete(`/crop-status/${id}`),
  },
  
  // Gantry endpoints
  gantry: {
    getAll: () => api.get('/gantry/'),
    getById: (id: number) => api.get(`/gantry/${id}`),
    create: (data: any) => api.post('/gantry/', data),
    update: (id: number, data: any) => api.put(`/gantry/${id}`, data),
    delete: (id: number) => api.delete(`/gantry/${id}`),
  },
  
  // Barrier endpoints
  barrier: {
    getAll: () => api.get('/barrier/'),
    getById: (id: number) => api.get(`/barrier/${id}`),
    create: (data: any) => api.post('/barrier/', data),
    update: (id: number, data: any) => api.put(`/barrier/${id}`, data),
    delete: (id: number) => api.delete(`/barrier/${id}`),
  },
};

export default api;
