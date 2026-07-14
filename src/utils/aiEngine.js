const KIDS_TIPS = [
  "Save 20% of every coin you get — it adds up fast! 🐷",
  "Did you complete today's quest? You're so close to leveling up! 💪",
  "Buying something? Wait 24 hours first. Still want it? Then it's worth it! ⏰",
  "Every time you save ₹10, give yourself a mental high-five! 🙌",
  "Ask a parent about needs vs wants — it'll unlock a secret badge! 🏅",
  "You've earned enough coins for a reward this week! 🎉",
  "The more you save now, the more cool stuff you can buy later! 🚀",
];

const ADULT_TIPS = [
  "Your food spending is trending 15% over last month — consider meal prep.",
  "You've saved consistently for 3 months. Consider moving excess to a higher-yield account.",
  "Emergency fund rule: 3-6 months of expenses set aside for peace of mind.",
  "Review your subscriptions — the average person wastes ₹2,000/month on unused services.",
  "Index funds historically outperform actively managed funds over 10+ year horizons.",
  "Your savings rate this month is above 20% — excellent financial health indicator.",
  "Try the 50/30/20 rule: 50% needs, 30% wants, 20% savings.",
  "Automate your savings transfer on salary day — pay yourself first.",
];

export function generateTip({ isKids, spendingData, savingsRate, coins }) {
  if (isKids) {
    if (coins > 500) return "Wow, you're rich! 🤑 Have you thought about saving for something big?";
    if (coins < 50)  return "Keep completing quests — coins are waiting for you! 🎯";
    return KIDS_TIPS[Math.floor(Math.random() * KIDS_TIPS.length)];
  }

  if (savingsRate < 10)   return "Your savings rate is below 10%. Try cutting one non-essential expense to boost it.";
  if (savingsRate > 30)   return "Outstanding! Your savings rate exceeds 30%. Consider investing the surplus.";
  if (spendingData?.food > 8000) return "Food spending this month is high. Meal planning could save ₹1,500-2,000.";

  return ADULT_TIPS[Math.floor(Math.random() * ADULT_TIPS.length)];
}
