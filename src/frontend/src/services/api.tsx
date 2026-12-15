import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';

// Changez simplement cette adresse selon votre test (ex. http://192.168.1.125:8000 sur le réseau local)
const API = axios.create({
  baseURL: 'http://192.168.1.125:8000',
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