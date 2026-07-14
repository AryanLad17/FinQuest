import { useState, useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { useFinanceStore } from "../store/financeStore";
import { useGamifyStore } from "../store/gamifyStore";
import BudgetRow from "../components/adult/BudgetRow";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Modal from "../components/ui/Modal";
import KidsNav from "../components/kids/KidsNav";
import AdultNav from "../components/adult/AdultNav";

const CATEGORIES = [
  { name: "Food",          icon: "🍔" },
  { name: "Transport",     icon: "🚌" },
  { name: "Education",     icon: "📚" },
  { name: "Shopping",      icon: "🛍️" },
  { name: "Entertainment", icon: "🎬" },
  { name: "Bills",         icon: "📄" },
];

export default function Budget() {
  const { isKids, user } = useAuthStore();
  const { budgets, addBudget, fetchBudgets } = useFinanceStore();
  const { coins } = useGamifyStore();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ category: "", limit: "" });

  useEffect(() => {
    if (user?.id) fetchBudgets(user.id);
  }, [user?.id]);

  const totalBudgeted = budgets.reduce((s, b) => s + b.limit, 0);
  const totalSpent    = budgets.reduce((s, b) => s + b.spent, 0);
  const overallPct    = totalBudgeted > 0 ? (totalSpent / totalBudgeted) * 100 : 0;

  const theme = isKids
    ? { bg: "bg-[#1A0B2E]", text: "font-kids text-candy-yellow" }
    : { bg: "bg-vault-bg", text: "font-adult text-vault-gold" };

  return (
    <div className={`min-h-screen ${theme.bg} pb-20`}>
      {isKids ? <KidsNav coins={coins} /> : <AdultNav />}

      <div className="max-w-4xl mx-auto px-6 py-10 space-y-10">
        <div className="flex justify-between items-center">
            <div>
                <h1 className={`text-3xl ${theme.text} tracking-tight`}>
                    {isKids ? "💳 My Spending Limits" : "Strategic Budgetary Allocations"}
                </h1>
                <p className="text-white/40 text-xs mt-1 uppercase tracking-widest">Overseeing {budgets.length} sectors</p>
            </div>
          <Button variant="primary" size="lg" className="rounded-2xl" onClick={() => setShowModal(true)}>
            + New Allocation
          </Button>
        </div>

        {/* Global Consumption Overview */}
        <div className={`${isKids ? "bg-white/5 border-white/5" : "bg-vault-surface/40 border-vault-border"}
                        backdrop-blur-3xl rounded-[2.5rem] p-10 border shadow-2xl
                        hover:scale-[1.01] transition-transform duration-300`}>
          <div className="flex justify-between mb-6">
            <div>
              <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-1">Total Consumption</p>
              <p className={`text-4xl ${isKids ? "font-kids text-candy-pink" : "font-adult text-white"} tracking-tight`}>
                ₹{totalSpent.toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-1">Credit Allocation</p>
              <p className={`text-4xl ${isKids ? "font-kids text-candy-yellow" : "font-adult text-vault-gold"} tracking-tight`}>
                ₹{totalBudgeted.toLocaleString()}
              </p>
            </div>
          </div>
          <div className="relative h-4 bg-white/5 rounded-full overflow-hidden mb-2">
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-out ${
                overallPct > 90 ? "bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)]" : overallPct > 70 ? "bg-orange-400" : "bg-vault-teal shadow-[0_0_20px_rgba(100,255,218,0.2)]"
              }`}
              style={{ width: `${Math.min(overallPct, 100)}%` }}
            >
                {overallPct > 80 && (
                    <div className="absolute inset-0 bg-white/10 animate-pulse" />
                )}
            </div>
          </div>
          <div className="flex justify-between items-center mt-3">
              <p className="text-white/20 text-[10px] uppercase tracking-widest font-bold">Health Level: {overallPct > 90 ? 'Critical' : 'Stable'}</p>
              <p className="text-white/60 font-medium text-xs tracking-tighter">{Math.round(overallPct)}% Allocated</p>
          </div>
        </div>

        {/* Sectorized Progress */}
        <section className="space-y-6">
            <h2 className={`text-lg font-bold uppercase tracking-[0.2em] ${isKids ? 'text-candy-cyan' : 'text-white/40'} px-2`}>Sector Reports</h2>
            <div className={`${isKids ? "bg-white/5" : "bg-vault-surface/40"}
                            backdrop-blur-3xl rounded-[2.5rem] p-8 border border-white/5 space-y-8 shadow-xl`}>
            {budgets.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-white/20 text-sm uppercase tracking-widest font-medium italic">
                    Initiate sector tracking to monitor resource outflow.
                    </p>
                </div>
            ) : (
                budgets.map((b) => <BudgetRow key={b.id} budget={b} />)
            )}
            </div>
        </section>
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)}
             title={isKids ? "Set a Spending Limit 🛡️" : "Formulate Sector Allocation"}>
        <div className="space-y-8">
          <div>
            <label className="text-white/30 text-[10px] uppercase font-bold tracking-widest mb-4 block">Sector Classification</label>
            <div className="grid grid-cols-3 gap-3">
              {CATEGORIES.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setForm((p) => ({ ...p, category: c.name }))}
                  className={`flex flex-col items-center p-5 rounded-2xl text-xs transition-all border
                    ${form.category === c.name 
                        ? "bg-vault-gold border-vault-gold text-vault-bg font-bold shadow-xl scale-105" 
                        : "bg-white/5 border-white/5 text-white/50 hover:bg-white/10"}`}
                >
                  <span className="text-3xl mb-2">{c.icon}</span>
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <Input label="Monetary Limit (₹)" type="number" value={form.limit}
                 onChange={(e) => setForm((p) => ({ ...p, limit: e.target.value }))}
                 placeholder="0.00" />

          <Button variant="primary" className="w-full h-14 uppercase tracking-widest font-bold"
                  onClick={async () => {
                    if (!form.category || !form.limit) return;
                    await addBudget({ 
                        category: form.category, 
                        limit: parseFloat(form.limit), 
                        spent: 0, 
                        icon: CATEGORIES.find(c => c.name === form.category)?.icon ?? "💳" 
                    }, user.id);
                    setShowModal(false);
                    setForm({ category: "", limit: "" });
                  }}>
            Activate Allocation
          </Button>
        </div>
      </Modal>
    </div>
  );
}
