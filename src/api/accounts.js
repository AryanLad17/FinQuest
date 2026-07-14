import { api } from './client';

export const accountsApi = {
  getAccounts: (userId) => api.get(`/accounts/${userId}`),
};
