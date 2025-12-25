import axios from "axios";
import { AUTH_TOKEN_KEY } from "../constants";
import { storage } from "../lib/storage";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle 401 errors
    if (error.response && error.response.status === 401) {
      storage.removeItem(AUTH_TOKEN_KEY);
      window.location.href = "/";
    }

    return Promise.reject(error);
  }
);

export default apiClient;
