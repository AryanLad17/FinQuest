import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import { useGamifyStore } from "../store/gamifyStore";
import { useFinanceStore } from "../store/financeStore";
import CoinRain from "../components/3d/CoinRain";
import XPBar from "../components/kids/XPBar";
import BadgeGrid from "../components/kids/BadgeGrid";
import QuestCard from "../components/kids/QuestCard";
import KidsNav from "../components/kids/KidsNav";
import TransactionItem from "../components/shared/TransactionItem";
import AISuggestion from "../components/shared/AISuggestion";

const STREAK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const ACTIVE_DAYS = [0, 1, 2, 3, 5]; // simulated streak

export default function KidsDashboard() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { coins, xp, level, badges, quests, completeQuest, awardCoins } = useGamifyStore();
  const { accounts, getRecentTransactions, fetchAll } = useFinanceStore();
  const [coinRainTrigger, setCoinRainTrigger] = useState(0);
  const [lastReward, setLastReward]    = useState(null);
  const [spunToday, setSpunToday]      = useState(false);
  const [spinResult, setSpinResult]    = useState(null);
  const [spinAnim, setSpinAnim]        = useState(false);

  useEffect(() => {
    if (user?.id) fetchAll(user.id);
  }, [user?.id]);

  const handleQuestComplete = (questId) => {
    const quest = quests.find((q) => q.id === questId);
    completeQuest(questId);
    setCoinRainTrigger((p) => p + 1);
    setLastReward({ coins: quest?.reward ?? 25 });
    setTimeout(() => setLastReward(null), 2500);
  };

  const handleDailySpin = () => {
    if (spunToday) return;
    setSpinAnim(true);
    setTimeout(() => {
      const rewards = [10, 20, 50, 15, 5, 100, 30, 25];
      const amount = rewards[Math.floor(Math.random() * rewards.length)];
      setSpinResult(amount);
      awardCoins(amount);
      setCoinRainTrigger((p) => p + 1);
      setSpunToday(true);
      setSpinAnim(false);
    }, 1500);
  };

  const recentTransactions = getRecentTransactions();
  const savingsAccount = accounts.find((a) => a.type === "savings");
  const completedCount = quests.filter((q) => q.completed).length;
  const totalQuests    = quests.length;

  const hour = new Date().getHours();
  const greetEmoji = hour < 12 ? "🌅" : hour < 17 ? "☀️" : "🌙";

  return (
    <div className="min-h-screen font-kidsbody pb-24 overflow-x-hidden"
      style={{ background: "linear-gradient(135deg, #0E0820 0%, #1A0D35 40%, #0A0A20 100%)" }}
    >
      {/* Star field */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width:  Math.random() > 0.8 ? "2px" : "1px",
              height: Math.random() > 0.8 ? "2px" : "1px",
              top:    `${Math.random() * 100}%`,
              left:   `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.1,
              animationDelay: `${Math.random() * 5}s`,
              animation: `pulse ${2 + Math.random() * 4}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      <CoinRain trigger={coinRainTrigger} count={20} />
      <KidsNav coins={coins} />

      {/* Reward Flash */}
      <AnimatePresence>
        {lastReward && (
          <motion.div
            initial={{ y: -40, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -40, opacity: 0 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-candy-yellow text-purple-950
                       px-8 py-3 rounded-2xl font-kids text-xl font-bold shadow-2xl shadow-yellow-400/30"
          >
            🎉 +{lastReward.coins} coins earned!
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-8 space-y-8">

        {/* Hero Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-[2rem] overflow-hidden border-2 border-purple-500/30 shadow-2xl shadow-purple-900/40"
          style={{ background: "linear-gradient(135deg, #2D1B69 0%, #1A0B3E 100%)" }}
        >
          {/* Decorative circles */}
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-candy-yellow/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-candy-cyan/10 rounded-full blur-2xl" />

          <div className="relative z-10 p-8 flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <p className="text-candy-cyan text-sm font-bold uppercase tracking-widest mb-2">
                {greetEmoji} Welcome back
              </p>
              <h1 className="font-kids text-4xl text-white drop-shadow-lg mb-1">
                {user?.name}! 👋
              </h1>
              <p className="text-purple-300 text-sm">
                Level <span className="text-candy-yellow font-bold">{level}</span> Explorer
                · <span className="text-candy-green">{completedCount}/{totalQuests}</span> quests done
              </p>
            </div>

            {/* Coin balance */}
            <div className="flex flex-col items-center bg-black/20 rounded-2xl px-8 py-5 border border-candy-yellow/20">
              <span className="text-4xl mb-1">💰</span>
              <p className="font-kids text-4xl text-candy-yellow">{coins}</p>
              <p className="text-purple-300 text-xs uppercase tracking-widest">coins</p>
            </div>

            {/* Savings */}
            <div className="flex flex-col items-center bg-black/20 rounded-2xl px-8 py-5 border border-candy-green/20">
              <span className="text-4xl mb-1">🏦</span>
              <p className="font-kids text-3xl text-candy-green">
                ₹{savingsAccount?.balance?.toLocaleString() ?? 0}
              </p>
              <p className="text-purple-300 text-xs uppercase tracking-widest">savings</p>
            </div>
          </div>
        </motion.div>

        {/* XP Bar */}
        <XPBar xp={xp} level={level} />

        {/* Weekly Streak */}
        <div className="bg-white/5 border border-white/8 rounded-2xl p-5">
          <h2 className="font-kids text-candy-cyan text-lg mb-4 flex items-center gap-2">
            🔥 Weekly Streak
          </h2>
          <div className="flex gap-2 justify-between">
            {STREAK_DAYS.map((day, i) => (
              <div key={day} className="flex flex-col items-center gap-2">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold border
                  ${ACTIVE_DAYS.includes(i)
                    ? "bg-candy-yellow text-purple-950 border-candy-yellow shadow-lg shadow-yellow-400/20"
                    : i === 6
                      ? "bg-purple-500/20 border-purple-500/40 text-purple-300 animate-pulse"
                      : "bg-white/5 border-white/10 text-white/30"
                  }`}
                >
                  {ACTIVE_DAYS.includes(i) ? "✓" : i === 6 ? "?" : ""}
                </div>
                <span className="text-[10px] text-white/40 uppercase">{day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Spin & Stats row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Daily Spin Wheel */}
          <div className="bg-gradient-to-br from-purple-900/60 to-purple-800/20 border border-purple-500/30 rounded-2xl p-6">
            <h2 className="font-kids text-candy-yellow text-xl mb-1">🎡 Daily Bonus Spin</h2>
            <p className="text-purple-300 text-xs mb-5">Spin once per day for free coins!</p>
            <div className="flex flex-col items-center gap-4">
              <div className={`w-24 h-24 rounded-full border-4 border-candy-yellow flex items-center justify-center text-5xl
                              shadow-lg shadow-yellow-400/20 ${spinAnim ? "animate-spin" : ""}`}
                style={{ background: "radial-gradient(circle, #2D1B69, #1A0B3E)" }}
              >
                {spinAnim ? "🌀" : spinResult ? `+${spinResult}` : "🎰"}
              </div>
              {spinResult && !spinAnim && (
                <p className="text-candy-green font-kids text-lg">
                  You won <span className="text-candy-yellow font-bold">+{spinResult} coins</span>! 🎉
                </p>
              )}
              <button
                onClick={handleDailySpin}
                disabled={spunToday || spinAnim}
                className={`px-8 py-3 rounded-2xl font-kids text-lg font-bold transition-all
                  ${spunToday || spinAnim
                    ? "bg-white/10 text-white/30 cursor-not-allowed"
                    : "bg-candy-yellow text-purple-950 hover:bg-yellow-300 shadow-lg shadow-yellow-400/30 hover:scale-105 active:scale-95"
                  }`}
              >
                {spunToday ? "✓ Claimed Today!" : spinAnim ? "Spinning..." : "SPIN NOW!"}
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4 content-start">
            {[
              { icon: "🏆", value: badges.filter((b) => b.unlocked).length, label: "Badges Won",     color: "from-amber-500/15 to-amber-500/5",  border: "border-amber-500/25", text: "text-amber-400" },
              { icon: "🎯", value: completedCount,                           label: "Quests Done",    color: "from-green-500/15 to-green-500/5",   border: "border-green-500/25", text: "text-candy-green" },
              { icon: "💎", value: `${level}`,                              label: "Current Level",  color: "from-cyan-500/15 to-cyan-500/5",     border: "border-cyan-500/25",  text: "text-candy-cyan" },
              { icon: "📅", value: ACTIVE_DAYS.length,                      label: "Day Streak",     color: "from-orange-500/15 to-orange-500/5", border: "border-orange-500/25", text: "text-candy-orange" },
            ].map((s) => (
              <div key={s.label}
                className={`bg-gradient-to-br ${s.color} border ${s.border} rounded-2xl p-5 text-center
                            hover:scale-[1.03] transition-transform duration-200`}
              >
                <div className="text-3xl mb-2">{s.icon}</div>
                <p className={`font-kids text-3xl ${s.text}`}>{s.value}</p>
                <p className="text-white/40 text-xs uppercase tracking-widest mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quests + AI Bot */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-kids text-candy-yellow text-2xl drop-shadow-md flex items-center gap-2">
              🎯 Daily Quests
              <span className="text-xs bg-candy-yellow/20 text-candy-yellow px-3 py-1 rounded-full font-kidsbody font-bold">
                {quests.filter((q) => !q.completed).length} remaining
              </span>
            </h2>
            {quests.filter((q) => !q.completed).slice(0, 3).map((quest) => (
              <QuestCard
                key={quest.id}
                quest={quest}
                onComplete={() => handleQuestComplete(quest.id)}
              />
            ))}
            {quests.filter((q) => !q.completed).length === 0 && (
              <div className="bg-white/5 rounded-3xl py-12 text-center border-2 border-dashed border-candy-green/30">
                <p className="text-candy-green font-kids text-2xl">🎉 All quests crushed!</p>
                <p className="text-white/40 text-sm mt-2">Come back tomorrow for new quests.</p>
              </div>
            )}
          </div>

          <div className="space-y-5">
            <h2 className="font-kids text-candy-cyan text-2xl drop-shadow-md">🤖 FinBot</h2>
            <AISuggestion variant="kids" />
            {/* Mini-tip card */}
            <div className="bg-candy-cyan/8 border border-candy-cyan/20 rounded-2xl p-5">
              <p className="text-candy-cyan font-bold text-xs uppercase tracking-widest mb-2">💡 Money Tip</p>
              <p className="text-white/70 text-sm leading-relaxed">
                Try the <span className="text-candy-yellow font-semibold">50-30-20 rule</span>:
                50% needs, 30% wants, 20% savings!
              </p>
            </div>
          </div>
        </div>

        {/* Badge Cabinet */}
        <div className="bg-white/4 backdrop-blur-xl border border-white/8 rounded-[2rem] p-7">
          <div className="flex justify-between items-center mb-5">
            <h2 className="font-kids text-white text-2xl">🏅 Trophy Case</h2>
            <span className="text-candy-yellow text-xs font-kids bg-candy-yellow/10 px-3 py-1 rounded-full">
              {badges.filter((b) => b.unlocked).length}/{badges.length} unlocked
            </span>
          </div>
          <BadgeGrid badges={badges} />
        </div>

        {/* Recent Transactions */}
        <div className="space-y-4">
          <h2 className="font-kids text-white text-2xl flex items-center gap-2 px-1">
            📋 Money Moves
          </h2>
          <div className="bg-white/4 border border-white/8 rounded-[2rem] p-6 space-y-1">
            {recentTransactions.slice(0, 5).map((txn) => (
              <TransactionItem key={txn.id} txn={txn} variant="kids" />
            ))}
            {recentTransactions.length === 0 && (
              <p className="text-center py-10 text-white/20 italic text-sm">
                No moves yet — log your first to earn coins! 🪙
              </p>
            )}
            <button
              onClick={() => navigate("/transactions")}
              className="w-full py-4 mt-2 text-candy-cyan text-sm font-bold hover:text-white transition-colors
                         border-t border-white/5 hover:bg-white/5 rounded-xl"
            >
              See Full History →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
