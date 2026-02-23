import axios from 'axios';

// In production, we use VITE_API_URL provided by Render
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
});

export default api;
