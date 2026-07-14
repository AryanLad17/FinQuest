import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

const LINKS = [
  { path: "/dashboard",    label: "Overview" },
  { path: "/transactions", label: "Transactions" },
  { path: "/goals",        label: "Goals" },
  { path: "/budget",       label: "Budget" },
];

export default function AdultNav() {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const { user, logout } = useAuthStore();

  return (
    <nav className="sticky top-0 z-50 bg-vault-bg/95 backdrop-blur-xl border-b border-vault-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => nav("/dashboard")}>
            <span className="text-vault-gold text-lg">◈</span>
            <span className="font-adult text-white text-xl tracking-tighter">
              Fin<span className="text-vault-gold">Quest</span>
            </span>
          </div>
          <div className="hidden md:flex gap-7">
            {LINKS.map((l) => (
              <button
                key={l.path}
                onClick={() => nav(l.path)}
                className={`text-xs font-adultbody uppercase tracking-widest transition-all duration-200
                  ${pathname === l.path
                    ? "text-vault-gold border-b border-vault-gold pb-1"
                    : "text-vault-muted hover:text-white/80"}`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-white/90 text-sm font-adultbody leading-none">{user?.name}</p>
            <p className="text-vault-muted text-[10px] uppercase tracking-tighter mt-1">Premium Member</p>
          </div>
          <button
            onClick={() => { logout(); nav("/"); }}
            className="w-8 h-8 rounded-full bg-vault-surface flex items-center justify-center
                       hover:bg-red-500/20 hover:text-red-400 transition-all border border-vault-border text-sm"
            title="Logout"
          >
            👋
          </button>
        </div>
      </div>
    </nav>
  );
}
