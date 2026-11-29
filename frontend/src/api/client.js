import axios from 'axios';

export const TOKEN_KEY = 'cds.token';

const rawBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, '');

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  // Free Render instances can take ~50s to wake from sleep
  timeout: 70000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((request) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) request.headers.Authorization = `Bearer ${token}`;
  return request;
});

/**
 * Turns any Axios error into a human-readable message plus optional field errors.
 */
export const parseApiError = (error) => {
  if (error.code === 'ECONNABORTED') {
    return { message: 'The studio server took too long to respond. Please try again in a moment.' };
  }
  if (!error.response) {
    return {
      message: "We couldn't reach the studio server. Check your connection or try again shortly.",
    };
  }
  const { data, status } = error.response;
  return {
    status,
    message: data?.message || 'Unexpected error. Please try again.',
    fieldErrors: data?.errors || (data?.field ? { [data.field]: true } : {}),
  };
};

export default api;
