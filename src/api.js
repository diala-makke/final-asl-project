// api.jsx
import axios from "axios";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "./constant";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/",
  headers: {
    Accept: "application/json",
  },
});

// Request interceptor: add access token to headers if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401 errors by trying to refresh the token
// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     if (
//       error.response?.status === 401 &&
//       !originalRequest._retry
//     ) {
//       originalRequest._retry = true;

//       try {
//         const refreshToken = localStorage.getItem(REFRESH_TOKEN);

//         if (!refreshToken) {
//           // No refresh token available, cannot refresh
//           return Promise.reject(error);
//         }

//         // Request new access token using refresh token
//         const response = await axios.post(
//           `${import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/"}/auth/refresh`,
//           { refresh_token: refreshToken },
//           {
//             headers: { Accept: "application/json" },
//           }
//         );

//         const { access_token, refresh_token } = response.data;

//         // Save new tokens to localStorage
//         localStorage.setItem(ACCESS_TOKEN, access_token);
//         if (refresh_token) {
//           localStorage.setItem(REFRESH_TOKEN, refresh_token);
//         }

//         // Update authorization header and retry original request
//         originalRequest.headers.Authorization = `Bearer ${access_token}`;
//         return api(originalRequest);
//       } catch (refreshError) {
//         // Refresh failed - clear tokens and optionally redirect to login
//         localStorage.removeItem(ACCESS_TOKEN);
//         localStorage.removeItem(REFRESH_TOKEN);
//         return Promise.reject(refreshError);
//       }
//     }

//     return Promise.reject(error);
//   }
// );

export default api;
