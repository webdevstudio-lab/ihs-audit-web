import { api } from "./client.js";

export const auditsApi = {
  list: (params) => api.get("/audits", { params }),
  getOne: (id) => api.get(`/audits/${id}`),
  validate: (id) => api.post(`/audits/${id}/validate`),
  submit: (id, notes) =>
    api.post(`/audits/${id}/submit`, { technicianNotes: notes }),
};
