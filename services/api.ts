import axios from 'axios';

const api = axios.create({
  baseURL: 'http://72.61.129.20:3000/api', 
  timeout: 10000,
});

export default api;
