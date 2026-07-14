import { api } from './client';

export const goalsApi = {
  getGoals: (userId) => api.get(`/goals/${userId}`),
  addGoal: (data) => api.post('/goals', data),
  contribute: (goalId, amount) => api.post(`/goals/${goalId}/contribute`, { amount }),
};
