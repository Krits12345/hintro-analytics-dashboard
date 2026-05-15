import axios from 'axios';

const baseURL = 'https://mock-backend-hintro.vercel.app';

const api = axios.create({
  baseURL,
  timeout: 12000,
});

const authHeaders = (userId) => ({
  headers: {
    'x-user-id': userId,
  },
});

export const getProfile = async (userId) => {
  const response = await api.get('/api/auth/profile', authHeaders(userId));
  return response.data;
};

export const getDashboard = async (userId) => {
  const response = await api.get('/api/auth/dashboard', authHeaders(userId));
  return response.data;
};

export const getStats = async (userId) => {
  const response = await api.get('/api/call-sessions/stats', authHeaders(userId));
  return response.data;
};

export const getCallHistory = async (userId, limit = 10) => {
  const response = await api.get(`/api/call-sessions?limit=${limit}`, authHeaders(userId));
  return response.data;
};
