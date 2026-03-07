import { api } from "./client.js";

export const sitesApi = {
  list: (params) => api.get("/sites", { params }),
  getById: (id) => api.get(`/sites/${id}`),
  getByCode: (code) => api.get(`/sites/code/${code}`),
  checkStatus: (code) => api.get(`/sites/check/${code}`),
  create: (data) => api.post("/sites", data),
  update: (id, data) => api.patch(`/sites/${id}`, data),
  reopen: (id, reason) => api.post(`/sites/${id}/reopen`, { reason }),
  delete: (id) => api.delete(`/sites/${id}`),
  filterByEquipment: (params) => api.get("/sites/equipment-filter", { params }),
};
