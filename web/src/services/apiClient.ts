// src/services/apiClient.ts
import axios from 'axios';
import { auth } from '../config/firebase';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
});

apiClient.interceptors.request.use(async (config) => {
    if (auth.currentUser) {
        try {
            const token = await auth.currentUser.getIdToken();
            config.headers.Authorization = `Bearer ${token}`;
        } catch (err) {
            console.error("Erro ao obter token do firebase:", err);
        }
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default apiClient;
