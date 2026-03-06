import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: { "Content-Type": "application/json" },
});

// Injecte le token automatiquement
api.interceptors.request.use((config) => {
  const stored = localStorage.getItem("ipt-auth");
  if (stored) {
    const { state } = JSON.parse(stored);
    if (state?.accessToken) {
      config.headers.Authorization = `Bearer ${state.accessToken}`;
    }
  }
  return config;
});

// Refresh token automatique si 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;

      try {
        const stored = localStorage.getItem("ipt-auth");
        if (!stored) throw new Error("No session");

        const { state } = JSON.parse(stored);
        if (!state?.refreshToken) throw new Error("No refresh token");

        const { data } = await axios.post(`${API_URL}/auth/refresh`, {
          refreshToken: state.refreshToken,
        });

        const { accessToken, refreshToken } = data.data;

        // Met a jour le localStorage directement
        const updated = JSON.parse(localStorage.getItem("ipt-auth"));
        updated.state.accessToken = accessToken;
        updated.state.refreshToken = refreshToken;
        localStorage.setItem("ipt-auth", JSON.stringify(updated));

        original.headers.Authorization = `Bearer ${accessToken}`;
        return api(original);
      } catch {
        localStorage.removeItem("ipt-auth");
        window.location.href = "/login";
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  },
);
