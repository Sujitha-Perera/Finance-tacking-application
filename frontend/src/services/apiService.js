import api from "../api/axios";

// Auth Services
export const authService = {
  login: (payload) => api.post("/auth/login", payload),
  register: (payload) => api.post("/auth/register", payload),
};

// Transaction Services
export const transactionService = {
  list: (params) => api.get("/transactions", { params }),
  create: (payload) => api.post("/transactions", payload),
  update: (id, payload) => api.put(`/transactions/${id}`, payload),
  delete: (id) => api.delete(`/transactions/${id}`),
  getById: (id) => api.get(`/transactions/${id}`),
};

// Budget Services
export const budgetService = {
  list: (params) => api.get("/budgets", { params }),
  create: (payload) => api.post("/budgets", payload),
  update: (id, payload) => api.put(`/budgets/${id}`, payload),
  delete: (id) => api.delete(`/budgets/${id}`),
  getById: (id) => api.get(`/budgets/${id}`),
};

// Category Services
export const categoryService = {
  list: (params) => api.get("/categories", { params }),
  create: (payload) => api.post("/categories", payload),
  update: (id, payload) => api.put(`/categories/${id}`, payload),
  delete: (id) => api.delete(`/categories/${id}`),
  getById: (id) => api.get(`/categories/${id}`),
};

// Dashboard Services
export const dashboardService = {
  getSummary: () => api.get("/dashboard/summary"),
  getAnalytics: (params) => api.get("/dashboard/analytics", { params }),
};
