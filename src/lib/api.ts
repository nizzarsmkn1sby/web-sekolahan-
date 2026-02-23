import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: true,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  timeout: 15000, // 15 second timeout
});

// ── Request interceptor: attach token from localStorage ────────
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor: handle 401 / 422 globally ───────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (typeof window !== "undefined") {
      const status = error.response?.status;

      if (status === 401) {
        // Session expired → clear auth and redirect to login
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        delete api.defaults.headers.common["Authorization"];
        window.location.href = "/login?session=expired";
      }

      if (status === 403) {
        window.location.href = "/";
      }

      if (status && status >= 500) {
        console.error("[API] Server error:", error.response?.data);
      }
    }
    return Promise.reject(error);
  }
);

// ── CSRF cookie helper (Laravel Sanctum) ──────────────────────
export const getCsrf = () => {
  const rootUrl = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"
  ).replace("/api", "");
  return axios.get(`${rootUrl}/sanctum/csrf-cookie`, {
    withCredentials: true,
  });
};

export default api;
