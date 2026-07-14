import { useAISuggestions } from "../../hooks/useAISuggestions";

export default function AISuggestion({ variant = "adult" }) {
  const { suggestion, refresh } = useAISuggestions();
  const isKids = variant === "kids";

  return (
    <div
      className={`${
        isKids
          ? "border-candy-cyan/20 font-kids"
          : "border-vault-gold/15 font-adultbody"
      } border rounded-2xl p-5 backdrop-blur-sm w-full`}
      style={{
        background: isKids
          ? "linear-gradient(135deg, rgba(139,92,246,0.2) 0%, rgba(30,15,70,0.6) 100%)"
          : "linear-gradient(135deg, rgba(240,192,64,0.06) 0%, rgba(15,15,26,0.8) 100%)",
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-lg
                        ${isKids ? "bg-candy-cyan/20" : "bg-vault-gold/10"}`}>
          🤖
        </div>
        <h3 className={`${isKids ? "font-kids text-candy-yellow" : "font-adult text-vault-gold"} text-sm`}>
          {isKids ? "FinBot says..." : "AI Insight"}
        </h3>
      </div>
      <p className={`text-sm leading-relaxed ${isKids ? "text-white/90" : "text-white/75"}`}>
        {suggestion}
      </p>
      <button
        onClick={refresh}
        className={`mt-4 text-xs font-medium px-3 py-1.5 rounded-lg transition-all duration-200 border
          ${isKids
            ? "text-candy-cyan border-candy-cyan/25 bg-candy-cyan/8 hover:bg-candy-cyan/20"
            : "text-vault-teal border-vault-teal/25 bg-vault-teal/5 hover:bg-vault-teal/15"
          }`}
      >
        ↻ Another tip
      </button>
    </div>
  );
}
