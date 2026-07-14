export default function BudgetRow({ budget }) {
  const { category, spent, limit, icon } = budget;
  const pct = Math.min((spent / limit) * 100, 100);
  const isOver = spent > limit;
  const isWarn = !isOver && pct > 80;
  const barColor = isOver ? "bg-red-500" : isWarn ? "bg-orange-400" : "bg-vault-teal";
  const barShadow = isOver
    ? "shadow-[0_0_12px_rgba(239,68,68,0.4)]"
    : isWarn ? "shadow-[0_0_12px_rgba(251,146,60,0.35)]"
    : "shadow-[0_0_12px_rgba(45,212,202,0.25)]";

  return (
    <div className="flex items-center gap-4 group w-full py-1">
      <div className="w-10 h-10 rounded-xl bg-vault-dim flex items-center justify-center text-xl flex-shrink-0
                      group-hover:bg-white/8 transition-colors duration-200 border border-vault-border">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between mb-2">
          <span className="text-white/90 text-sm font-adultbody font-medium">{category}</span>
          <span className={`text-xs font-adultbody font-semibold ${isOver ? "text-red-400" : "text-vault-muted"}`}>
            ₹{spent.toLocaleString()} / ₹{limit.toLocaleString()}
          </span>
        </div>
        <div className="h-2 bg-white/8 rounded-full overflow-hidden">
          <div
            className={`h-full ${barColor} ${barShadow} rounded-full transition-all duration-700 ease-out relative`}
            style={{ width: `${pct}%` }}
          >
            {pct > 90 && (
              <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full" />
            )}
          </div>
        </div>
      </div>
      <span className={`text-xs w-10 text-right font-adultbody font-bold ${isOver ? "text-red-400" : isWarn ? "text-orange-400" : "text-vault-muted"}`}>
        {Math.round(pct)}%
      </span>
    </div>
  );
}
