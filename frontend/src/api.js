const configured = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '');
const local = /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i;

export const API_URL = import.meta.env.PROD && (!configured || local.test(configured))
  ? '/api'
  : configured || 'http://localhost:8000/api';
