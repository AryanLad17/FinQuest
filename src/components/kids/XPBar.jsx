export default function XPBar({ xp, level }) {
  const xpPerLevel = 1000;
  const currentXP = xp % xpPerLevel;
  const pct = (currentXP / xpPerLevel) * 100;

  return (
    <div className="bg-white/10 backdrop-blur rounded-2xl p-4 w-full">
      <div className="flex justify-between mb-2">
        <span className="font-kids text-candy-yellow text-sm">
          Level {level}
        </span>
        <span className="font-kids text-white text-sm">
          {currentXP} / {xpPerLevel} XP
        </span>
      </div>
      <div className="h-4 bg-purple-900/60 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-candy-yellow to-candy-pink
                     rounded-full transition-all duration-700 ease-out
                     relative overflow-hidden"
          style={{ width: `${pct}%` }}
        >
          {/* Shimmer */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent
                          via-white/30 to-transparent animate-shimmer
                          -skew-x-12" />
        </div>
      </div>
    </div>
  );
}
