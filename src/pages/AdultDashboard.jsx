import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { useFinanceStore } from "../store/financeStore";
import SplineScene from "../components/3d/SplineScene";
import StatCard from "../components/adult/StatCard";
import SpendingPie from "../components/adult/PieChart";
import IncomeLineChart from "../components/adult/LineChart";
import BudgetRow from "../components/adult/BudgetRow";
import AdultNav from "../components/adult/AdultNav";
import AISuggestion from "../components/shared/AISuggestion";
import TransactionItem from "../components/shared/TransactionItem";
import AccountCard from "../components/shared/AccountCard";

export default function AdultDashboard() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const {
    accounts, getRecentTransactions, budgets, loading,
    getTotalIncome, getTotalExpenses, getNetWorth, getSavingsRate,
    getMonthlyData, getCategoryData, fetchAll,
  } = useFinanceStore();

  useEffect(() => {
    if (user?.id) fetchAll(user.id);
  }, [user?.id]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  const totalIncome        = getTotalIncome();
  const totalExpenses      = getTotalExpenses();
  const netWorth           = getNetWorth();
  const savingsRate        = getSavingsRate();
  const recentTransactions = getRecentTransactions();
  const categoryData       = getCategoryData();
  const monthlyData        = getMonthlyData();

  return (
    <div className="min-h-screen bg-vault-bg font-adultbody text-white pb-28">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] bg-vault-gold/4 rounded-full blur-[160px]" />
        <div className="absolute top-[40%] -right-[10%] w-[500px] h-[500px] bg-vault-teal/4 rounded-full blur-[160px]" />
        <div className="absolute -bottom-[10%] left-[20%] w-[400px] h-[400px] bg-purple-900/6 rounded-full blur-[120px]" />
      </div>

      <AdultNav />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10 space-y-10">

        {/* Hero Banner */}
        <div className="relative h-56 rounded-[2rem] overflow-hidden bg-vault-surface/60 border border-vault-border shadow-2xl">
          <div className="absolute right-0 top-0 h-full w-1/2 opacity-30 md:opacity-60">
            <SplineScene variant="globe" className="h-full" />
          </div>
          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "linear-gradient(#F0C040 1px, transparent 1px), linear-gradient(90deg, #F0C040 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }}
          />
          <div className="absolute left-10 top-1/2 -translate-y-1/2 z-10">
            <p className="text-vault-muted text-xs uppercase tracking-[0.4em] mb-2 font-semibold">{greeting}</p>
            <h1 className="font-adult text-5xl text-white leading-none tracking-tight">
              {user?.name}
            </h1>
            <div className="flex items-center gap-3 mt-5">
              <div className="h-9 px-4 bg-vault-gold/10 border border-vault-gold/25 rounded-full flex items-center">
                <p className="text-[10px] text-vault-gold uppercase font-bold tracking-widest">Health Score: 82</p>
              </div>
              <div className="h-1.5 w-24 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-vault-teal w-[82%] rounded-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Accounts Carousel */}
        <section>
          <div className="flex justify-between items-end mb-5">
            <div>
              <h2 className="font-adult text-white text-2xl tracking-tight">Financial Assets</h2>
              <p className="text-vault-muted text-xs mt-1">Real-time balances across all accounts</p>
            </div>
            <button
              onClick={() => navigate("/transactions")}
              className="text-vault-teal text-xs uppercase tracking-widest font-bold hover:text-vault-gold transition-colors"
            >
              Manage →
            </button>
          </div>
          <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-none snap-x">
            {accounts.map((acc) => (
              <div key={acc.id} className="flex-shrink-0 snap-center hover:scale-[1.02] transition-transform duration-200">
                <AccountCard account={acc} />
              </div>
            ))}
          </div>
        </section>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: "Net Assets",   value: `₹${netWorth.toLocaleString()}`,     icon: "🏔️", color: "text-white",        border: "border-white/8" },
            { label: "Cash Inflow",  value: `₹${totalIncome.toLocaleString()}`,   icon: "↗️", color: "text-vault-teal",   border: "border-vault-teal/20" },
            { label: "Cash Outflow", value: `₹${totalExpenses.toLocaleString()}`, icon: "↘️", color: "text-red-400",      border: "border-red-500/20" },
            { label: "Saving Rate",  value: `${savingsRate}%`,                    icon: "🎯", color: "text-vault-gold",   border: "border-vault-gold/20" },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`bg-vault-surface/50 border ${stat.border} rounded-2xl p-5
                          hover:bg-vault-surface/70 hover:scale-[1.02] transition-all duration-200 cursor-default`}
            >
              <StatCard {...stat} />
            </div>
          ))}
        </div>

        {/* Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-vault-surface/40 border border-vault-border rounded-[1.5rem] p-7 shadow-xl">
            <h3 className="font-adult text-white text-xl mb-5 tracking-tight flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-vault-gold" /> Spending Distribution
            </h3>
            <SpendingPie data={categoryData} />
          </div>
          <div className="bg-vault-surface/40 border border-vault-border rounded-[1.5rem] p-7 shadow-xl">
            <h3 className="font-adult text-white text-xl mb-5 tracking-tight flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-vault-teal" /> Cash Flow Variance
            </h3>
            <IncomeLineChart data={monthlyData} />
          </div>
        </div>

        {/* Budget + AI */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-vault-surface/40 border border-vault-border rounded-[1.5rem] p-7">
            <div className="flex justify-between items-center mb-7">
              <h3 className="font-adult text-white text-xl tracking-tight">Active Budget Allocation</h3>
              <button
                onClick={() => navigate("/budget")}
                className="text-xs text-vault-gold uppercase tracking-widest font-bold hover:text-vault-goldHover transition-colors"
              >
                Manage Budgets →
              </button>
            </div>
            <div className="space-y-7">
              {budgets.map((b) => <BudgetRow key={b.id} budget={b} />)}
            </div>
            {budgets.length === 0 && (
              <div className="text-center py-10 border border-dashed border-white/10 rounded-xl">
                <p className="text-vault-muted text-sm">No budget limits set.</p>
                <button
                  onClick={() => navigate("/budget")}
                  className="mt-3 text-vault-gold text-xs uppercase tracking-widest font-bold hover:underline"
                >
                  + Add Budget →
                </button>
              </div>
            )}
          </div>
          <div className="space-y-5">
            <h3 className="font-adult text-white text-xl tracking-tight">Quantum Advisor</h3>
            <AISuggestion variant="adult" />
            <div className="bg-gradient-to-br from-vault-gold/8 to-transparent border border-vault-gold/15 rounded-[1.5rem] p-5 space-y-3">
              <p className="text-vault-gold text-[10px] font-bold uppercase tracking-widest">Current Strategy</p>
              <p className="text-white/80 text-sm leading-relaxed">
                System optimized for high-yield growth. <br />
                <span className="text-vault-muted">Next milestone: Emergency fund completion.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Ledger */}
        <section className="bg-vault-surface/40 border border-vault-border rounded-[2rem] p-8">
          <div className="flex justify-between items-center mb-7">
            <h3 className="font-adult text-white text-2xl tracking-tight">Global Ledger</h3>
            <button
              onClick={() => navigate("/transactions")}
              className="px-5 py-2 bg-white/5 hover:bg-vault-gold/10 border border-white/10 hover:border-vault-gold/30 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all text-vault-gold"
            >
              View All Entries →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
            {recentTransactions.slice(0, 10).map((txn) => (
              <TransactionItem key={txn.id} txn={txn} variant="adult" />
            ))}
          </div>
          {recentTransactions.length === 0 && (
            <div className="text-center py-16 text-vault-muted uppercase tracking-[0.3em] font-medium text-xs">
              No ledger entries. <button onClick={() => navigate("/transactions")} className="text-vault-gold hover:underline">Add one →</button>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
