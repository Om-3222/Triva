import axios from 'axios';

// Create a custom Axios instance
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Base URL for your API
  withCredentials: true,
});

// Request interceptor to attach the auth token to every request automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    // If a token exists, add it to the Authorization header
    if (token) {
      // Your backend directly verifies the token from req.headers.authorization
      // so we send just the token directly instead of "Bearer <token>"
      config.headers['Authorization'] = token;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
