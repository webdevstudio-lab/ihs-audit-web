import { api } from "./client.js";

export const statsApi = {
  dashboard: () => api.get("/stats/dashboard"),
  global: () => api.get("/stats/global"),
  zones: () => api.get("/stats/zones"),
  clients: () => api.get("/stats/clients"),
  typology: () => api.get("/stats/typology"),
  trend: (days = 14) => api.get(`/stats/trend?days=${days}`),
  activity: (limit = 15) => api.get(`/stats/activity?limit=${limit}`),
  criticality: () => api.get("/stats/criticality"),
  criticalSites: (limit = 5) => api.get(`/stats/critical-sites?limit=${limit}`),
  technician: (id) => api.get(`/stats/technician/${id}`),
  equipment: () => api.get("/stats/equipment"),
  equipmentSearch: (params) => api.get("/stats/equipment/search", { params }),
};
