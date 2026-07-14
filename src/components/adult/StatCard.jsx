export default function StatCard({ label, value, icon, color }) {
  return (
    <div className="group cursor-default w-full">
      <div className="flex justify-between items-start mb-3">
        <span className="text-2xl">{icon}</span>
        <div className="w-2 h-2 rounded-full bg-vault-gold/40 group-hover:bg-vault-gold
                        transition-colors duration-300 animate-pulse" />
      </div>
      <p className={`font-adult text-2xl ${color}`}>{value}</p>
      <p className="text-vault-muted text-xs mt-1 font-adultbody uppercase tracking-wider">{label}</p>
    </div>
  );
}
