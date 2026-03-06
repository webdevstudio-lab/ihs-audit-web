import { api } from "./client.js";

export const authApi = {
  loginAdmin: (email, password) =>
    api.post("/auth/login/admin", { email, password }),

  loginTech: (name, techCode) =>
    api.post("/auth/login/tech", { name, techCode }),

  refresh: (refreshToken) => api.post("/auth/refresh", { refreshToken }),

  logout: (refreshToken) => api.post("/auth/logout", { refreshToken }),

  me: () => api.get("/auth/me"),
};
