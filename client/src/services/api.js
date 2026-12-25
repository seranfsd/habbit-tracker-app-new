import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api' });

api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

api.interceptors.response.use((r) => r, (err) => {
  if (err.response?.status === 401 && localStorage.getItem('token')) {
    localStorage.clear();
    window.location.href = '/login';
  }
  return Promise.reject(err);
});

export const errMsg = (e) => e.response?.data?.message || 'Network error. Please try again';

export const signup = (d) => api.post('/auth/signup', d).then((r) => r.data);
export const login = (d) => api.post('/auth/login', d).then((r) => r.data);
export const getHabits = () => api.get('/habits').then((r) => r.data);
export const createHabit = (d) => api.post('/habits', d).then((r) => r.data);
export const updateHabit = (id, d) => api.put(`/habits/${id}`, d).then((r) => r.data);
export const deleteHabit = (id) => api.delete(`/habits/${id}`).then((r) => r.data);
export const toggleHabit = (id, date) => api.post(`/habits/${id}/toggle`, { date }).then((r) => r.data);
