import axios from 'axios';

const AUTH_API_URL = import.meta.env.VITE_AUTH_API_URL || 'http://localhost:5289';

const USER_API_URL = import.meta.env.VITE_USER_API_URL || 'http://localhost:5289';

const CHAT_API_URL = import.meta.env.VITE_CHAT_API_URL || 'http://localhost:8080';

const getAuthToken = () => localStorage.getItem('token');

export const authApi = axios.create({
  baseURL: AUTH_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const userApi = axios.create({
  baseURL: USER_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const chatApi = axios.create({
  baseURL: CHAT_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const authInterceptor = (config) => {
  const token = getAuthToken();
  const userId = localStorage.getItem('userId');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  if (userId) {
    config.headers['X-Auth-Id'] = userId;
  }
  return config;
};

userApi.interceptors.request.use(authInterceptor);
chatApi.interceptors.request.use(authInterceptor);
