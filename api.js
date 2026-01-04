// API Service for Frontend
// Configure your backend URL here
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Helper function to get auth token from localStorage
const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  // Add auth token if available
  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API Error');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Authentication APIs
export const authAPI = {
  register: (userData) =>
    apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  login: (credentials) =>
    apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  getMe: () => apiCall('/auth/me', { method: 'GET' }),

  logout: () => apiCall('/auth/logout', { method: 'GET' }),
};

// Car APIs
export const carAPI = {
  getAllCars: (filters = {}) => {
    const queryString = new URLSearchParams(filters).toString();
    const endpoint = `/cars${queryString ? '?' + queryString : ''}`;
    return apiCall(endpoint, { method: 'GET' });
  },

  getCarById: (carId) => apiCall(`/cars/${carId}`, { method: 'GET' }),

  createCar: (formData) =>
    fetch(`${API_BASE_URL}/cars`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${getAuthToken()}`,
      },
      body: formData,
    }).then(res => res.json()),

  updateCar: (carId, formData) =>
    fetch(`${API_BASE_URL}/cars/${carId}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${getAuthToken()}`,
      },
      body: formData,
    }).then(res => res.json()),

  deleteCar: (carId) =>
    apiCall(`/cars/${carId}`, { method: 'DELETE' }),

  toggleFavorite: (carId) =>
    apiCall(`/cars/${carId}/favorite`, { method: 'POST' }),

  getUserListings: () =>
    apiCall(`/cars/user/listings`, { method: 'GET' }),

  getUserFavorites: () =>
    apiCall(`/cars/user/favorites`, { method: 'GET' }),
};

// User APIs
export const userAPI = {
  getUserProfile: (userId) =>
    apiCall(`/users/${userId}`, { method: 'GET' }),

  updateUserProfile: (userId, userData) =>
    apiCall(`/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    }),

  updatePassword: (userId, passwordData) =>
    apiCall(`/users/password/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(passwordData),
    }),

  getAllSellers: () =>
    apiCall(`/users/sellers`, { method: 'GET' }),
};

// Utility functions for frontend
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('authToken', token);
  } else {
    localStorage.removeItem('authToken');
  }
};

export const clearAuthToken = () => {
  localStorage.removeItem('authToken');
};

export const isAuthenticated = () => {
  return !!getAuthToken();
};

export default {
  authAPI,
  carAPI,
  userAPI,
  setAuthToken,
  clearAuthToken,
  isAuthenticated,
};
