import axios from "axios";
import { API_BASE_URL, PRODUCTION_BACKEND_API } from "@/utils/api";
import { store } from "@/redux/store";
import { getAccessToken } from "@/redux/slices/authSlice";

class Service {
    #client;

    constructor() {
        this.#client = axios.create({
            baseURL: API_BASE_URL,
            withCredentials: true,
            timeout: 60 * 1000, // 60 seconds
        });

        this.#client.interceptors.request.use((config) => {
            const token = getAccessToken(store.getState());
            if (token && !config.headers.Authorization) {
                config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
        });

        this.#client.interceptors.response.use(
            function (response) {
                return response;
            },
            async (error) => {
                return Promise.reject(error);
            }
        );
    }

    #handleError(error) {
        if (axios.isAxiosError(error)) {

            if (error.response) {
                const errorData = error.response.data;

                let errorMessage = "Something went wrong.";

                if (errorData?.errors) {
                    errorMessage = Array.isArray(errorData.errors)
                        ? errorData.errors.join(', ')
                        : String(errorData.errors);
                } else if (errorData?.message) {
                    errorMessage = String(errorData.message);
                } else if (typeof errorData === 'string') {
                    errorMessage = errorData;
                }

                console.error("API Error:", errorMessage);
                throw new Error(errorMessage);
            } else if (error.request) {
                console.error("Network Error: No response received");
                throw new Error("Network error occurred. Please check your connection.");
            } else {
                console.error("Axios Setup Error:", error.message);
                throw new Error(error.message || "An unexpected error occurred.");
            }
        }

        // Handle non-Axios errors
        if (error instanceof Error) {
            console.error("Generic Error:", error.message);
            throw error;
        }

        // Fallback for unknown error types
        console.error("Unknown Error Type:", error);
        throw new Error("An unexpected error occurred.");
    }

    /**
     * Performs a GET request.
     * @throws Error if the request fails.
     */
    async get(url, config) {
        try {
            const response = await this.#client.get(url, config);
            return response.data;
        } catch (error) {
            if (API_BASE_URL !== PRODUCTION_BACKEND_API) {
                try {
                    const fallback = await axios.get(`${PRODUCTION_BACKEND_API}${url}`, {
                        ...(config || {}),
                        timeout: 60 * 1000,
                    });
                    return fallback.data;
                } catch {
                    // Fall through to original error handler
                }
            }
            return this.#handleError(error);
        }
    }

    async post(url, data, config) {
        try {
            const response = await this.#client.post(url, data, config);
            return response.data;
        } catch (error) {
            return this.#handleError(error);
        }
    }

    async put(url, data, config) {
        try {
            const response = await this.#client.put(url, data, config);
            return response.data;
        } catch (error) {
            return this.#handleError(error);
        }
    }

    async delete(url, config) {
        try {
            const response = await this.#client.delete(url, config);
            return response.data;
        } catch (error) {
            return this.#handleError(error);
        }
    }
}

export default Service;