export default function ProgressBar({
  value,       // 0-100
  color = "bg-vault-teal",
  height = "h-2",
  animated = true,
  label,
}) {
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-xs text-white/40 mb-1">
          <span>{label}</span>
          <span>{Math.round(value)}%</span>
        </div>
      )}
      <div className={`${height} bg-white/10 rounded-full overflow-hidden`}>
        <div
          className={`${height} ${color} rounded-full transition-all duration-700
                      ${animated ? "relative overflow-hidden" : ""}`}
          style={{ width: `${Math.min(value, 100)}%` }}
        >
          {animated && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent
                            via-white/20 to-transparent -skew-x-12
                            animate-shimmer" />
          )}
        </div>
      </div>
    </div>
  );
}
