import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_BACKEND_API || "http://localhost:3000/api";

export const BACKEND_API = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_API || "http://localhost:3000/api",
  withCredentials: true,
  timeout: 60 * 1000,
});

BACKEND_API.interceptors.response.use(function (response) {
  return response;
}, async (error) => {
  if (error?.response?.data) {
    return Promise.reject(error?.response?.data)
  }

  return Promise.reject(error?.message);
});
