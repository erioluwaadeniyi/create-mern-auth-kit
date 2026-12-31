import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  withCredentials: true,
  timeout: 15000,
});

export const getErrorMessage = (error) =>
  error.response?.data?.message || 'Could not reach the server. Check that the API is running.';
