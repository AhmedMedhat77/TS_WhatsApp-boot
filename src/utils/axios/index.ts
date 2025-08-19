import axios, { AxiosRequestConfig } from "axios";
import * as configs from "../../config";

const envConfig = configs.default;

// Validate required env variables early
if (!envConfig.WHATS_APP_URL) {
  throw new Error("WHATS_APP_URL is not defined in config");
}
if (!envConfig.WHATS_APP_TOKEN) {
  console.warn("⚠️ WHATS_APP_TOKEN is not defined in config");
}

// Create axios instance
const axiosInstance = axios.create({
  baseURL: envConfig.WHATS_APP_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor → attach token
axiosInstance.interceptors.request.use(
  async (config) => {
    try {
      const token = envConfig.WHATS_APP_TOKEN;

      // If a token exists, attach it to the Authorization header
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      config.headers["Content-Type"] = "application/json";
      return config; // Return the modified config
    } catch (error) {
      console.error("Error retrieving token:", error);
      return config; // Return config even in case of error
    }
  },
  (error) => {
    // Handle errors before the request is sent
    console.error("Request error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor → global error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // if (error.response?.status === 403) {
    //   console.error("❌ Unauthorized: Invalid WhatsApp token");
    // }

    throw error;
  }
);

export default axiosInstance;
