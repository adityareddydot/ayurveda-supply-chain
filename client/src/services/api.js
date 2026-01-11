import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
});

export const recordCollection = (data) => api.post('/collection', data);
export const recordProcessing = (data) => api.post('/processing', data);
export const recordQuality = (data) => api.post('/quality', data);
export const getChain = () => api.get('/chain');
export const getTrace = (id) => api.get(`/trace/${id}`);

export default api;
