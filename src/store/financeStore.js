import { create } from "zustand";
import { accountsApi } from "../api/accounts";
import { transactionsApi } from "../api/transactions";
import { budgetsApi } from "../api/budgets";
import { goalsApi } from "../api/goals";

export const useFinanceStore = create((set, get) => ({
  accounts: [],
  transactions: [],
  budgets: [],
  goals: [],
  loading: false,
  error: null,

  // ─── Fetch from MySQL ───────────────────────────
  fetchAccounts: async (userId) => {
    try {
      const data = await accountsApi.getAccounts(userId);
      set({ accounts: data.accounts });
    } catch (err) {
      console.error("fetchAccounts:", err);
    }
  },

  fetchTransactions: async (userId) => {
    try {
      const data = await transactionsApi.getTransactions(userId);
      set({ transactions: data.transactions });
    } catch (err) {
      console.error("fetchTransactions:", err);
    }
  },

  fetchBudgets: async (userId) => {
    try {
      const data = await budgetsApi.getBudgets(userId);
      set({ budgets: data.budgets });
    } catch (err) {
      console.error("fetchBudgets:", err);
    }
  },

  fetchGoals: async (userId) => {
    try {
      const data = await goalsApi.getGoals(userId);
      set({ goals: data.goals });
    } catch (err) {
      console.error("fetchGoals:", err);
    }
  },

  fetchAll: async (userId) => {
    set({ loading: true });
    await Promise.all([
      get().fetchAccounts(userId),
      get().fetchTransactions(userId),
      get().fetchBudgets(userId),
      get().fetchGoals(userId),
    ]);
    set({ loading: false });
  },

  // ─── Computed getters (derived from store state) ─
  getRecentTransactions: () => {
    return [...get().transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
  },
  getTotalIncome: () => {
    return get().transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  },
  getTotalExpenses: () => {
    return get().transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  },
  getNetWorth: () => {
    return get().accounts.reduce((s, a) => s + a.balance, 0);
  },
  getSavingsRate: () => {
    const inc = get().getTotalIncome();
    const exp = get().getTotalExpenses();
    return inc > 0 ? Math.round(((inc - exp) / inc) * 100) : 0;
  },
  getCategoryData: () => {
    const map = {};
    get().transactions.filter(t => t.type === "expense").forEach(t => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  },
  getMonthlyData: () => {
    // Group transactions by month for chart
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const now = new Date();
    const result = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthLabel = months[d.getMonth()];
      const txns = get().transactions.filter(t => {
        const td = new Date(t.date);
        return td.getMonth() === d.getMonth() && td.getFullYear() === d.getFullYear();
      });
      result.push({
        month: monthLabel,
        income: txns.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0),
        expenses: txns.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0),
      });
    }
    return result;
  },

  // ─── Mutations (write to MySQL, then refresh) ───
  addTransaction: async (txn, userId) => {
    try {
      await transactionsApi.addTransaction({
        accountId: txn.accountId,
        categoryName: txn.category,
        amount: txn.amount,
        note: txn.note,
        type: txn.type,
      });
      // Refresh from DB to get updated balances (trigger ran on server)
      await get().fetchTransactions(userId);
      await get().fetchAccounts(userId);
      await get().fetchBudgets(userId);
    } catch (err) {
      console.error("addTransaction:", err);
    }
  },

  addBudget: async (budget, userId) => {
    try {
      await budgetsApi.addBudget({ userId, category: budget.category, limit: budget.limit });
      await get().fetchBudgets(userId);
    } catch (err) {
      console.error("addBudget:", err);
    }
  },

  addGoal: async (goal, userId) => {
    try {
      await goalsApi.addGoal({ userId, name: goal.name, icon: goal.icon, target: goal.target });
      await get().fetchGoals(userId);
    } catch (err) {
      console.error("addGoal:", err);
    }
  },

  contributeToGoal: async (goalId, amount, userId) => {
    try {
      await goalsApi.contribute(goalId, amount);
      await get().fetchGoals(userId);
    } catch (err) {
      console.error("contributeToGoal:", err);
    }
  },
}));
