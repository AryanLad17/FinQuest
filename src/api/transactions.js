import { api } from './client';

export const transactionsApi = {
  getTransactions: (userId) => api.get(`/transactions/${userId}`),
  addTransaction: (data) => api.post('/transactions', data),
  getSummary: (userId) => api.get(`/transactions/summary/${userId}`),
};
