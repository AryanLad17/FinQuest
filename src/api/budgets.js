import { api } from './client';

export const budgetsApi = {
  getBudgets: (userId) => api.get(`/budgets/${userId}`),
  addBudget: (data) => api.post('/budgets', data),
};
