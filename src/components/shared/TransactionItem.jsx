const CATEGORY_ICONS = {
  Food: "🍔", Transport: "🚌", Education: "📚", Shopping: "🛍️",
  Entertainment: "🎬", Bills: "📄", Allowance: "💵", Gift: "🎁",
  Salary: "💼", Freelance: "💻", Investment: "📈", Other: "💫",
};

export default function TransactionItem({ txn, variant = "adult" }) {
  const { amount, type, category, note, date } = txn;
  const icon = CATEGORY_ICONS[category] ?? "💫";
  const isIncome = type === "income";
  const formatted = new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

  if (variant === "kids") {
    return (
      <div className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/5 transition-colors">
        <span className="text-2xl">{icon}</span>
        <div className="flex-1">
          <p className="text-white font-kids text-sm">{note || category}</p>
          <p className="text-white/40 text-xs">{formatted}</p>
        </div>
        <span className={`font-kids text-sm ${isIncome ? "text-candy-cyan" : "text-candy-pink"}`}>
          {isIncome ? "+" : "-"}₹{amount.toLocaleString()}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group">
      <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center text-lg flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-adultbody truncate">{note || category}</p>
        <p className="text-vault-muted text-xs">{formatted} · {category}</p>
      </div>
      <span className={`text-sm font-adultbody flex-shrink-0 ${isIncome ? "text-vault-teal" : "text-red-400"}`}>
        {isIncome ? "+" : "-"}₹{amount.toLocaleString()}
      </span>
    </div>
  );
}
