import { api } from "./client.js";

export const usersApi = {
  list: (params) => api.get("/users", { params }),
  getById: (id) => api.get(`/users/${id}`),
  createAdmin: (data) => api.post("/users/admin", data),
  createTechnician: (data) => api.post("/users/technician", data),
  update: (id, data) => api.patch(`/users/${id}`, data),
  toggle: (id) => api.patch(`/users/${id}/toggle`),
  nextTechCode: () => api.get("/users/next-tech-code"),
};
