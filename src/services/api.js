import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Auth Service
export const authService = {
  register: (data) => axios.post(`${API_URL}/auth/register`, data),
  login: (data) => axios.post(`${API_URL}/auth/login`, data),
  getProfile: (token) => axios.get(`${API_URL}/auth/profile`, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  logout: () => localStorage.removeItem('token'),
};

// Property Service
export const propertyService = {
  getAllProperties: (params) => axios.get(`${API_URL}/properties`, { params }),
  getSingleProperty: (id) => axios.get(`${API_URL}/properties/${id}`),
  searchProperties: (query, params) => axios.get(`${API_URL}/properties/search`, {
    params: { query, ...params }
  }),
  createProperty: (data, token) => axios.post(`${API_URL}/properties`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data'
    }
  }),
  updateProperty: (id, data, token) => axios.put(`${API_URL}/properties/${id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data'
    }
  }),
  deleteProperty: (id, token) => axios.delete(`${API_URL}/properties/${id}`, {
    headers: { Authorization: `Bearer ${token}` }
  }),
  getUserProperties: (token) => axios.get(`${API_URL}/properties/user/my-properties`, {
    headers: { Authorization: `Bearer ${token}` }
  }),
};
