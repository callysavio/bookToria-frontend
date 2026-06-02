import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:4004",
  withCredentials: false, // keep false unless you're using cookies
});

// ===============================
// REQUEST INTERCEPTOR
// ===============================
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// ===============================
// RESPONSE INTERCEPTOR (IMPORTANT)
// ===============================
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;

    // Auto logout on expired/invalid token
    if (status === 401) {
      localStorage.removeItem("token");

      // optional cleanup
      sessionStorage.removeItem("otp_email");

      // force redirect to login
      window.location.href = "/login";
    }

    return Promise.reject(error);
  },
);

export default API;
