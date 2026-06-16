import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const analyzeWebsite = async (url) => {
  const response = await api.post('/pagespeed/analyze', { url });
  return response.data;
};

export const discoverSubdomains = async (url) => {
  const response = await api.post('/recon/subdomains', { url });
  return response.data;
};

export default api;
