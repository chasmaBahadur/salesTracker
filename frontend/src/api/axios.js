import axios from "axios";

const configuredApiUrl =
  import.meta.env.VITE_API_URL || "http://localhost:3000";
const apiOrigin = /^https?:\/\//i.test(configuredApiUrl)
  ? configuredApiUrl
  : `https://${configuredApiUrl}`;
const apiRoot = apiOrigin.replace(/\/api(?:\/v\d+)?\/?$/i, "");

const api = axios.create({
  baseURL: `${apiRoot.replace(/\/$/, "")}/api/`,
  withCredentials: true, // Tells browser to send/receive HttpOnly cookies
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
