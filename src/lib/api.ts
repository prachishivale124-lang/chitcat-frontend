import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api',
  withCredentials: true, // sends httpOnly cookies on every request
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor: normalize error messages
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message ??
      error?.message ??
      'Something went wrong. Please try again.';
    // Normalize array validation messages to a single string
    const normalized = Array.isArray(message) ? message[0] : message;
    return Promise.reject(new Error(normalized));
  },
);

export default api;
