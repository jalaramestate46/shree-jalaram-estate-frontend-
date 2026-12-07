import { getAccessToken, getRefreshToken, resetUser, setAccessToken, setRefreshToken } from "@/redux/slices/authSlice";
import { store } from "@/redux/store";
import { API_BASE_URL } from "@/utils/api";
import axios from "axios";

class AuthService {

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      withCredentials: true,
      timeout: 60 * 1000,
    });

    this.client.interceptors.request.use((config) => {
      const token = getAccessToken(store.getState());
      if (token && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    this.client.interceptors.response.use(function (response) {
      // Any status code that lie within the range of 2xx cause this function to trigger
      // Do something with response data
      return response;
    }, async (error) => {
      const originalRequest = error.config;

      // Check if the error is a 401 and if it's not already trying to refresh
      if (error.response &&
        error.response.status === 401 && !originalRequest._retry) {

        originalRequest._retry = true;

        if (error.response.data &&
          error.response.data.errors &&
          error.response.data.errors.name === "TokenExpiredError") {
          try {

            await this.regenerateAccessToken();

            return this.client(originalRequest);
          } catch (refreshError) {
            store.dispatch(resetUser())

            return Promise.reject(refreshError);
          }
        }
      }

      if (error?.response?.data) {
        return Promise.reject(error?.response?.data)
      }

      return Promise.reject(error?.message);
    });
  }

  // Private method
  #handleError(error) {
    if (error?.errors) {
      console.error("API Error:", error.errors);
      return new Error(error?.errors || "Something went wrong.");
    } else if (error?.data) {
      console.error("API Error:", error.data);
      return new Error(error?.data?.message || "Something went wrong.");
    } else if (error?.request) {
      console.error("Network Error:", error?.message);
      return new Error("Network error occurred. Please check your connection.");
    } else {
      console.error("Unexpected Error:", error?.message);
      return new Error(error?.message || "An unexpected error occurred.");
    }
  }

  /**
   * Fetch all users
   * @returns []
   */
  getAllUsers = async () => {
    try {
      const res = await this.client.get("/users",);
      return res.data;
    } catch (error) {
      throw this.#handleError(error);
    }
  }

  /**
   * Signin
   * @param {*} formData 
   * @returns 
   */
  login = async (formData) => {
    try {
      const res = await this.client.post("/users/login", formData);
      return res.data;
    } catch (error) {
      throw this.#handleError(error);
    }
  }

  /**
   * Create a new User Account
   * @param {*} formData 
   * @returns 
   */
  signup = async (formData) => {
    try {
      const res = await this.client.post("/users/register", formData);
      return res.data;
    } catch (error) {
      throw this.#handleError(error);
    }
  }

  /**
   * Logout and delete cookies
   * @returns boolean
   */
  logout = async () => {
    try {
      const res = await this.client.post("/users/logout");
      return res.data;
    } catch (error) {
      throw this.#handleError(error);
    }
  }

  /**
   * Update user details
   */
  updateUser = async (username, data) => {
    try {
      const res = await this.client.put("/users/" + username, data);
      return res.data;
    } catch (error) {
      throw this.#handleError(error);
    }
  }

  /**
   * Update user details
   */
  changeAvatar = async (userId, data) => {
    try {
      const res = await this.client.patch("/users/" + userId, data);
      return res.data;
    } catch (error) {
      throw this.#handleError(error);
    }
  }

  /**
   * Remove a user
   */
  deleteUser = async (userId) => {
    try {
      const res = await this.client.delete("/users/" + userId);
      return res.data;
    } catch (error) {
      throw this.#handleError(error);
    }
  }

  /**
   * Refresh access token
   */
  regenerateAccessToken = async () => {
    try {
      const response = await this.client.post("/users/refreshToken", {
        refreshToken: getRefreshToken(store.getState()),
      })

      const tokenPayload = response?.data?.data || response?.data || {};
      if (!tokenPayload.accessToken) {
        throw new Error("Unable to refresh access token.");
      }

      store.dispatch(setAccessToken(tokenPayload.accessToken));
      if (tokenPayload.refreshToken) {
        store.dispatch(setRefreshToken(tokenPayload.refreshToken));
      }
    } catch (error) {
      store.dispatch(resetUser())
      throw this.#handleError(error);
    }
  }
}


export const authService = new AuthService();