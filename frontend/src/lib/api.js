import axios from 'axios';

// Centralized API client.
// Configure base URL via REACT_APP_API_URL for deployments (Render backend URL),
// fallback to localhost for local development.
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export const api = axios.create({
  baseURL: API_BASE_URL
});


