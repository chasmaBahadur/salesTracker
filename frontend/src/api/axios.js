import axios from "axios";

// const configuredApiUrl =
//   import.meta.env.VITE_API_URL || "http://localhost:3000";
// const apiOrigin = /^https?:\/\//i.test(configuredApiUrl)
//   ? configuredApiUrl
//   : `https://${configuredApiUrl}`;
// const apiRoot = apiOrigin.replace(/\/api(?:\/v\d+)?\/?$/i, "");

// const api = axios.create({
//   baseURL: `${apiRoot.replace(/\/$/, "")}/api/`,
//   withCredentials: true, // Tells browser to send/receive HttpOnly cookies
// });

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();

let baseURL = "/api"; // Default for production (uses Render's /api/* rewrite)

if (configuredApiUrl) {
  if (configuredApiUrl.startsWith("/")) {
    // Handles relative paths like "/api" cleanly
    baseURL = configuredApiUrl;
  } else {
    // Handles full URLs (e.g., if you ever override it)
    const apiOrigin = /^https?:\/\//i.test(configuredApiUrl)
      ? configuredApiUrl
      : `https://${configuredApiUrl}`;
    const apiRoot = apiOrigin.replace(/\/api(?:\/v\d+)?\/?$/i, "");
    baseURL = `${apiRoot.replace(/\/$/, "")}/api`;
  }
} else if (!import.meta.env.PROD) {
  // Local development fallback
  baseURL = "http://localhost:3000/api";
}

const api = axios.create({
  baseURL,
  withCredentials: true,
});

// Redirect to login if backend returns 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthCheck = error.config?.url?.includes("/auth/me");
    const isLoginRequest = error.config?.url?.includes("/auth/login");
    if (error.response?.status === 401 && !isAuthCheck && !isLoginRequest) {
      window.location.href = "/";
    }
    return Promise.reject(error);
  },
);

export default api;
