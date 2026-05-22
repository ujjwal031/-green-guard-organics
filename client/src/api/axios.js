import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  try {
    const stored = localStorage.getItem('gg_user');
    if (stored) {
      const user = JSON.parse(stored);
      if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    }
  } catch {
    localStorage.removeItem('gg_user');
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (!error.response && error.message === 'Network Error') {
      error.code = 'ERR_NETWORK';
    }
    return Promise.reject(error);
  }
);

export default api;
