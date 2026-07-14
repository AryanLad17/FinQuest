import { useState, useCallback } from "react";
import { useAuthStore } from "../store/authStore";
import { useFinanceStore } from "../store/financeStore";
import { useGamifyStore } from "../store/gamifyStore";
import { generateTip } from "../utils/aiEngine";

export function useAISuggestions() {
  const { isKids } = useAuthStore();
  const { getSavingsRate, getCategoryData } = useFinanceStore();
  const { coins } = useGamifyStore();

  const savingsRate = getSavingsRate();
  const categoryData = getCategoryData();

  const spendingData = categoryData?.reduce((acc, c) => {
    acc[c.name.toLowerCase()] = c.value;
    return acc;
  }, {});

  const [suggestion, setSuggestion] = useState(() =>
    generateTip({ isKids, savingsRate, spendingData, coins })
  );

  const refresh = useCallback(() => {
    setSuggestion(generateTip({ isKids, savingsRate, spendingData, coins }));
  }, [isKids, savingsRate, coins, spendingData]);

  return { suggestion, refresh };
}
