import axios from "axios";
import { store } from "@/redux/store";
import { getAccessToken } from "@/redux/slices/authSlice";

export const PRODUCTION_BACKEND_API = "https://backend-jalaram.vercel.app/api";

function normalizeApiBaseUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") {
    return "";
  }

  const trimmed = rawUrl.trim().replace(/^['"]|['"]$/g, "").replace(/\/+$/, "");
  if (!trimmed) {
    return "";
  }

  if (/^https?:\/\//i.test(trimmed) && !/\/api$/i.test(trimmed)) {
    return `${trimmed}/api`;
  }

  return trimmed;
}

const DEFAULT_BACKEND_API = import.meta.env.PROD
  ? PRODUCTION_BACKEND_API
  : "/api";

export const API_BASE_URL =
  normalizeApiBaseUrl(import.meta.env.VITE_BACKEND_API) || DEFAULT_BACKEND_API;

export const BACKEND_API = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 60 * 1000,
});

BACKEND_API.interceptors.request.use((config) => {
  const token = getAccessToken(store.getState());
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

BACKEND_API.interceptors.response.use(
  function (response) {
    return response;
  },
  async (error) => {
    if (error?.response?.data) {
      return Promise.reject(error?.response?.data);
    }

    return Promise.reject(error?.message);
  }
);
