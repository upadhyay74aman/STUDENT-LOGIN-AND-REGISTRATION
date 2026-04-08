import axios from 'axios';

const api = axios.create({
  baseURL: 'https://student-login-and-registration.vercel.app/api', // Live backend URL
});

// Add a request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
