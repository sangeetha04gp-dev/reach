import api from './api';

export const loginTest = async (email, password) => {
    try {
        const response = await api.post('users/login', { email, password });
        console.log("Success! Token received:", response.data.token);
        // Save the token so the Interceptor can use it later
        localStorage.setItem('token', response.data.token); 
        return response.data;
    } catch (error) {
        console.error("Login Failed:", error.response?.data || error.message);
        throw error;
    }
};