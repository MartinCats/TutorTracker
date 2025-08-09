import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export const api = axios.create({ baseURL: API_BASE });

// Students
export const createStudent = (name) => api.post('/students', { name }).then(r => r.data);
export const listStudents = () => api.get('/students').then(r => r.data);

// Enrollments
export const createEnrollment = (payload) => api.post('/enrollments', payload).then(r => r.data);
export const listEnrollments = () => api.get('/enrollments?includeStudent=1').then(r => r.data);
export const addSession = (id, payload) => api.post(`/enrollments/${id}/sessions`, payload).then(r => r.data);

// Dashboard
export const getDashboard = () => api.get('/dashboard').then(r => r.data);