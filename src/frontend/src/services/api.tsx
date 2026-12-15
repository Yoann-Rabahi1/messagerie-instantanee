import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';

const resolveBaseUrl = (): string => {
  // Priorité à une variable d'environnement si définie (ex. VITE_API_URL=http://192.168.1.125:8000)
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }

  // En environnement navigateur, réutilise l'IP ou le hostname de la page courante sur le port 8000
  if (typeof window !== 'undefined' && window.location.hostname) {
    const protocol = window.location.protocol === 'https:' ? 'https:' : 'http:';
    return `${protocol}//${window.location.hostname}:8000`;
  }

  return 'http://localhost:8000';
};

const API = axios.create({
  baseURL: resolveBaseUrl(),
});

// Injection automatique du token JWT dans l'en-tête Authorization
API.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;