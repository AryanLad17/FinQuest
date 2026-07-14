import { create } from "zustand";
import { persist } from "zustand/middleware";

const XP_PER_LEVEL = 1000;

const DEFAULT_QUESTS = [
  { id: 1, title: "Log 3 transactions",   icon: "📋", target: 3, progress: 0, reward: 50,  completed: false },
  { id: 2, title: "Save ₹100 today",      icon: "💰", target: 1, progress: 0, reward: 100, completed: false },
  { id: 3, title: "Check your budget",    icon: "📊", target: 1, progress: 0, reward: 25,  completed: false },
];

const DEFAULT_BADGES = [
  { id: 1, name: "First Save",    icon: "🌱", unlocked: true  },
  { id: 2, name: "Quest Master",  icon: "⚔️", unlocked: false },
  { id: 3, name: "Budget Hero",   icon: "🛡️", unlocked: false },
  { id: 4, name: "Coin Hoarder",  icon: "💎", unlocked: false },
  { id: 5, name: "Goal Crusher",  icon: "🎯", unlocked: false },
  { id: 6, name: "Week Streak",   icon: "🔥", unlocked: false },
];

export const useGamifyStore = create(
  persist(
    (set, get) => ({
      coins: 340,
      xp:    450,
      level: 1,
      badges: DEFAULT_BADGES,
      quests: DEFAULT_QUESTS,

      initGamify: () => set({ coins: 0, xp: 0, level: 1, badges: DEFAULT_BADGES, quests: DEFAULT_QUESTS }),

      awardCoins: (amount) => set((s) => ({ coins: s.coins + amount })),

      awardXP: (amount) => set((s) => {
        const newXP = s.xp + amount;
        const newLevel = Math.floor(newXP / XP_PER_LEVEL) + 1;
        return { xp: newXP, level: newLevel };
      }),

      completeQuest: (questId) => set((s) => {
        const quest = s.quests.find(q => q.id === questId);
        if (!quest) return s;
        return {
          quests: s.quests.map(q => q.id === questId ? { ...q, completed: true } : q),
          coins:  s.coins + quest.reward,
          xp:     s.xp + quest.reward * 2,
        };
      }),

      unlockBadge: (badgeId) => set((s) => ({
        badges: s.badges.map(b => b.id === badgeId ? { ...b, unlocked: true } : b)
      })),
    }),
    { name: "finquest-gamify" }
  )
);
