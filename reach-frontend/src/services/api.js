import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api', // This points to your Spring Boot app
});

// This is a "Secret Sauce" interceptor
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('reach_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`; // Automatically attaches JWT
    }
    return config;
});

export default api;