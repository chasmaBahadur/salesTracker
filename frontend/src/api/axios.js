import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL;
const apiBaseUrl = configuredApiUrl
  ? `${(
      /^https?:\/\//i.test(configuredApiUrl)
        ? configuredApiUrl
        : `https://${configuredApiUrl}`
    )
      .replace(/\/api(?:\/v\d+)?\/?$/i, "")
      .replace(/\/$/, "")}/api/`
  : import.meta.env.DEV
    ? "http://localhost:3000/api/"
    : "/api/";

const api = axios.create({
  baseURL: apiBaseUrl,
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
