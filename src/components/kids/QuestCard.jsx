import { useState } from "react";

export default function QuestCard({ quest, onComplete }) {
  const { title, reward, icon, progress, target } = quest;
  const pct = Math.min((progress / target) * 100, 100);
  const [clicked, setClicked] = useState(false);

  const handleComplete = () => {
    setClicked(true);
    setTimeout(() => onComplete(), 400); // brief visual delay
  };

  return (
    <div
      className="bg-white/8 backdrop-blur-sm rounded-2xl p-4 border border-white/15
                  hover:border-candy-yellow/50 hover:bg-white/12 transition-all duration-200 w-full"
    >
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-purple-900/60 flex items-center justify-center text-2xl flex-shrink-0 border border-white/8">
          {icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <p className="font-kids text-white text-sm font-semibold">{title}</p>
          <div className="h-2 bg-purple-900/60 rounded-full mt-2 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                pct >= 100 ? "bg-candy-yellow" : "bg-candy-cyan"
              }`}
              style={{ width: `${Math.max(pct, 5)}%` }}
            />
          </div>
          <p className="text-candy-cyan text-xs mt-1.5">
            {progress}/{target} · Reward:{" "}
            <span className="text-candy-yellow font-bold">🪙 {reward}</span>
          </p>
        </div>

        {/* Action button — always visible so quests can be manually completed */}
        <button
          onClick={handleComplete}
          disabled={clicked}
          className={`flex-shrink-0 px-4 py-2 rounded-xl font-kids text-sm font-bold
                      transition-all duration-200 border
                      ${clicked
                        ? "bg-candy-green/20 border-candy-green/40 text-candy-green cursor-not-allowed scale-95"
                        : "bg-candy-yellow/20 border-candy-yellow/40 text-candy-yellow hover:bg-candy-yellow hover:text-purple-950 hover:scale-105 active:scale-95 shadow-lg shadow-yellow-400/10"
                      }`}
        >
          {clicked ? "✓ Done!" : pct >= 100 ? "Claim!" : "Complete"}
        </button>
      </div>
    </div>
  );
}
