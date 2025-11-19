import axios from 'axios';

const API_URL = __DEV__ 
  ? 'http://localhost:3001' 
  : 'https://api-workflow.herokuapp.com';

export const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  async (config) => {
    // Aqui você pode adicionar token de autenticação se necessário
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Tratar logout automático se necessário
    }
    return Promise.reject(error);
  }
);

