import axios from "axios";

const DEFAULT_BACKEND_API = import.meta.env.PROD
  ? "https://backend-jalaram.vercel.app/api"
  : "/api";

export const API_BASE_URL = import.meta.env.VITE_BACKEND_API || DEFAULT_BACKEND_API;

export const BACKEND_API = axios.create({
  baseURL: API_BASE_URL,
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
