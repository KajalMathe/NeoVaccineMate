import axios from 'axios';

// Create an instance of axios
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Your backend API URL
  headers: {
    'Content-Type': 'application/json',
  },
});

/*
  Intercepts every request and adds the JWT token to the header if it exists.
  This is crucial for accessing protected routes on the backend.
*/
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['x-auth-token'] = token; // Make sure this matches your backend middleware
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;