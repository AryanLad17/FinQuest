import { create } from "zustand";
import { persist } from "zustand/middleware";
import { authApi } from "../api/auth";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isKids: false,
      loading: false,
      error: null,

      signup: async ({ name, age, email, password }) => {
        set({ loading: true, error: null });
        try {
          const data = await authApi.register({ name, age, email, password: password || "finquest" });
          const user = { ...data.user, age };
          set({ user, isKids: age < 18, loading: false });
          return true;
        } catch (err) {
          set({ error: err.message, loading: false });
          return false;
        }
      },

      login: async (email, password) => {
        set({ loading: true, error: null });
        try {
          const data = await authApi.login(email, password);
          const user = data.user;
          // Determine isKids from role
          set({ user, isKids: user.role === "KID", loading: false });
          return true;
        } catch (err) {
          set({ error: err.message, loading: false });
          return false;
        }
      },

      logout: () => set({ user: null, isKids: false, error: null }),
    }),
    { name: "finquest-auth" }
  )
);
