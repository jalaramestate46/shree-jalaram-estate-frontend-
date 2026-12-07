import axios from "axios";
import { authService } from "./authService";
import { API_BASE_URL, PRODUCTION_BACKEND_API } from "@/utils/api";
import { store } from "@/redux/store";
import { getAccessToken, resetUser } from "../redux/slices/authSlice";

class PropertyService {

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

                try {

                    await authService.regenerateAccessToken();

                    return this.client(originalRequest);
                } catch (refreshError) {
                    store.dispatch(resetUser())

                    return Promise.reject(refreshError);
                }
            }

            return Promise.reject(error);
        });
    }

    // Private method
    #handleError(error) {
        const apiMessage =
            error?.response?.data?.message ||
            error?.response?.data?.errors ||
            error?.data?.message ||
            error?.message;

        if (error?.response) {
            console.error("API Error:", error.response.data);
            return new Error(apiMessage || "Something went wrong.");
        }

        if (error?.request) {
            console.error("Network Error:", error?.message);
            return new Error("Unable to reach the server. Please make sure the backend is running.");
        }

        console.error("Unexpected Error:", error);
        return new Error(apiMessage || "An unexpected error occurred.");
    }

    /**
     * Get all properties
     * 
     * @returns []
     */
    async allProperty(userId) {
        try {
            const res = await this.client.post("/properties", { userId })
            return res.data;
        } catch (error) {
            throw this.#handleError(error);
        }
    }

    /**
     * Advanced Search
     * 
     * @param {*} query 
     * @returns 
     */
    async search(query) {
        try {
            const res = await this.client.get("/properties/search", {
                params: query
            });
            return res.data;
        } catch (error) {
            if (API_BASE_URL !== PRODUCTION_BACKEND_API) {
                try {
                    const fallbackRes = await axios.get(`${PRODUCTION_BACKEND_API}/properties/search`, {
                        params: query,
                        timeout: 60 * 1000,
                    });
                    return fallbackRes.data;
                } catch {
                    // Fall through to original error handler
                }
            }
            throw this.#handleError(error);
        }
    }

    /**
     * Get Property by Id with Agent
     * 
     * @param {*} propertyId 
     * @returns 
     */
    async getPropertyById(propertyId) {
        try {
            const { data: res } = await this.client.get("/properties/" + propertyId);
            return res.data;
        } catch (error) {
            if (API_BASE_URL !== PRODUCTION_BACKEND_API) {
                try {
                    const { data: fallbackRes } = await axios.get(
                        `${PRODUCTION_BACKEND_API}/properties/${propertyId}`,
                        { timeout: 60 * 1000 }
                    );
                    return fallbackRes.data;
                } catch {
                    // Fall through to original error handler
                }
            }
            throw this.#handleError(error);
        }
    }

    /**
     * Create a new property
     * 
     * @param {*} formData 
     * @returns 
     */
    async createProperty(formData) {
        try {
            const res = await this.client.post("/properties/create", formData)
            return res.data;
        } catch (error) {
            throw this.#handleError(error);
        }
    }

    /**
     * Edit Property then return Updated Property
     * 
     * @param {*} propertyId 
     * @param {*} formData 
     * @returns 
     */
    async editProperty(propertyId, formData) {
        try {
            const res = await this.client.patch("/properties/" + propertyId, formData)
            return res.data;
        } catch (error) {
            throw this.#handleError(error);
        }
    }

    /**
     * Delete Property with images
     * 
     * @param {*} propertyId 
     * @returns 
     */
    async deleteProperty(propertyId) {
        try {
            const res = await this.client.delete("/properties/" + propertyId)
            return res.data;
        } catch (error) {
            throw this.#handleError(error);
        }
    }

    /**
    * Add to Favorite a property
    * 
    * @param {*} formData 
    * @returns 
    */
    async favoriteProperty(propertyId) {
        try {
            const res = await this.client.post("/properties/" + propertyId + "/favorite");
            return res.data;
        } catch (error) {
            throw this.#handleError(error);
        }
    }
}

export const propertyService = new PropertyService();
