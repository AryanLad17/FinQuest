export default function BadgeGrid({ badges }) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none w-full">
      {badges.map((badge) => (
        <div
          key={badge.id}
          className={`flex-shrink-0 flex flex-col items-center gap-1 p-3 rounded-2xl
                      border-2 transition-all ${
                        badge.unlocked
                          ? "border-candy-yellow bg-white/10 animate-pulse"
                          : "border-white/20 bg-white/5 grayscale opacity-50"
                      }`}
        >
          <span className="text-3xl">{badge.icon}</span>
          <p className="text-white text-xs font-kids text-center w-16 leading-tight">
            {badge.name}
          </p>
        </div>
      ))}
    </div>
  );
}
