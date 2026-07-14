import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import CoinCounter from "./CoinCounter";

const LINKS = [
  { path: "/dashboard",    icon: "🏠", label: "Home" },
  { path: "/transactions", icon: "📋", label: "Money" },
  { path: "/goals",        icon: "🎯", label: "Goals" },
  { path: "/budget",       icon: "💳", label: "Budget" },
];

export default function KidsNav({ coins }) {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const { logout } = useAuthStore();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10"
      style={{ background: "rgba(20, 8, 50, 0.85)" }}
    >
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <span className="font-kids text-candy-yellow text-xl whitespace-nowrap">
          FinQuest 🎮
        </span>

        {/* Links */}
        <div className="flex gap-1 sm:gap-3">
          {LINKS.map((l) => (
            <button
              key={l.path}
              onClick={() => nav(l.path)}
              className={`flex flex-col items-center gap-0.5 text-xs font-kids px-2 py-1 rounded-xl
                transition-all duration-200 hover:scale-110 active:scale-95
                ${pathname === l.path
                  ? "text-candy-yellow bg-candy-yellow/10"
                  : "text-white/50 hover:text-white/80"
                }`}
            >
              <span className="text-xl">{l.icon}</span>
              <span className="hidden sm:block">{l.label}</span>
            </button>
          ))}
        </div>

        {/* Right: Coins + Logout */}
        <div className="flex items-center gap-3">
          <CoinCounter coins={coins} />
          <button
            onClick={() => { logout(); nav("/"); }}
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-sm
                       hover:bg-red-500/30 hover:text-red-400 transition-all border border-white/10"
            title="Logout"
          >
            👋
          </button>
        </div>
      </div>
    </nav>
  );
}
