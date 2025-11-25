// src/service/api.js
import axios from 'axios';

const SERVER_BASE = (
  import.meta.env.VITE_SERVER_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace(/\/api\/?$/, '') : undefined) ||
  'http://localhost:5000'
);

export const SERVER_URL = SERVER_BASE;
export const API_BASE = import.meta.env.VITE_API_URL || `${SERVER_BASE.replace(/\/$/, '')}/api`;

const API = axios.create({
  baseURL: API_BASE,
  // withCredentials: true, // enable when using httpOnly cookies
  timeout: 10000, // optional
});

// Attach token on every request
API.interceptors.request.use(
  config => {
    try {
      const token = localStorage.getItem('token');
      if (token) config.headers.Authorization = `Bearer ${token}`;
    } catch (e) {
      // localStorage might throw in some environments; ignore
      console.warn('Could not read token from localStorage', e);
    }
    return config;
  },
  error => Promise.reject(error)
);

// Optional: central response handler (handles 401 globally)
API.interceptors.response.use(
  res => res,
  error => {
    const status = error.response?.status;
    if (status === 401 || status === 403) {
      // optional: remove token and redirect to login once
      localStorage.removeItem('token');
      // window.location.href = '/login'; // or use router redirect
    }
    return Promise.reject(error);
  }
);

export default API;
