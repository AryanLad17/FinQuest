const TYPE_STYLES = {
  savings:  { icon: "🏦", bg: "from-amber-900/40 to-amber-950/30",    border: "border-amber-500/25" },
  checking: { icon: "💳", bg: "from-teal-900/40 to-teal-950/30",      border: "border-teal-500/25" },
  wallet:   { icon: "👛", bg: "from-purple-900/40 to-purple-950/30",  border: "border-purple-500/25" },
};

export default function AccountCard({ account }) {
  const { name, balance, type } = account;
  const style = TYPE_STYLES[type] ?? TYPE_STYLES.checking;

  return (
    <div className={`w-56 bg-gradient-to-br ${style.bg} border ${style.border}
                     rounded-2xl p-5 card-3d cursor-pointer hover:brightness-110 transition-all duration-200`}>
      <div className="flex justify-between items-start mb-7">
        <span className="text-2xl">{style.icon}</span>
        <div className="w-2 h-2 rounded-full bg-vault-teal animate-pulse" />
      </div>
      <p className="text-vault-muted text-xs font-adultbody capitalize">{type} Account</p>
      <p className="text-white font-adult text-xl mt-0.5">
        ₹{balance.toLocaleString()}
      </p>
      <p className="text-vault-muted text-xs mt-2 truncate">{name}</p>
    </div>
  );
}
