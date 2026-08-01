import { toast } from 'react-toastify';

export const notify = (message, type) => {
    toast[type](message);
};

const getApiUrl = () => {
    try {
        if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) {
            return import.meta.env.VITE_API_BASE_URL;
        }
    } catch (e) {
        // Safe fallback
    }
    return process.env.REACT_APP_API_URL || 'http://localhost:8080';
};

export const API_URL = getApiUrl();

export const setAuthToken = (token) => {
    localStorage.setItem('token', token);
};

export const getAuthToken = () => {
    return localStorage.getItem('token');
};

export const removeAuthToken = () => {
    localStorage.removeItem('token');
};

export const setAuthUser = (user) => {
    localStorage.setItem('user', JSON.stringify(user));
};

export const getAuthUser = () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
};

export const removeAuthUser = () => {
    localStorage.removeItem('user');
};
