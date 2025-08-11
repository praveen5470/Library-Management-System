import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE || '';

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Log for debugging; could be replaced by a toast system
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.error('API error:', err?.response || err);
    }
    return Promise.reject(err);
  }
);