const PRODUCTION_API = 'https://green-guard-api.onrender.com';

export const getApiBaseUrl = () => {
  let url = import.meta.env.VITE_API_URL;

  if (!url && import.meta.env.PROD) {
    url = PRODUCTION_API;
  }
  if (!url) {
    return 'http://localhost:5000/api';
  }

  url = url.replace(/\/$/, '');
  if (!url.endsWith('/api')) {
    url = `${url}/api`;
  }
  return url;
};
