import { api } from "./client.js";

export const iaApi = {
  analyzeAudit: (auditId) => api.post(`/ia/${auditId}/analyze`),
  generateReport: (auditId) => api.post(`/ia/${auditId}/report`),
  chatAudit: (auditId, messages) =>
    api.post(`/ia/${auditId}/chat`, { messages }),
  statsQuery: (question, statsData) =>
    api.post("/ia/stats-query", { question, statsData }),
};
