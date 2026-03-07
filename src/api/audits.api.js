import { api } from "./client.js";

export const auditsApi = {
  list: (params) => api.get("/audits", { params }),
  getOne: (id) => api.get(`/audits/${id}`),
  validate: (id) => api.post(`/audits/${id}/validate`),
  reject: (id, corrections) =>
    api.post(`/audits/${id}/reject`, { corrections }),
  remove: (id) => api.delete(`/audits/${id}`),
  submit: (id, notes) =>
    api.post(`/audits/${id}/submit`, { technicianNotes: notes }),
  reopen: (id, reason) => api.post(`/audits/${id}/reopen`, { reason }),
  score: (id) => api.post(`/audits/${id}/score`),
  exportWord: (id) =>
    api.get(`/audits/${id}/export/word`, { responseType: "blob" }),
};
