import { useState, useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { useFinanceStore } from "../store/financeStore";
import { useGamifyStore } from "../store/gamifyStore";
import TransactionItem from "../components/shared/TransactionItem";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import KidsNav from "../components/kids/KidsNav";
import AdultNav from "../components/adult/AdultNav";

const INCOME_CATS  = ["Allowance", "Gift", "Salary", "Freelance", "Investment", "Other"];
const EXPENSE_CATS = ["Food", "Transport", "Education", "Shopping", "Entertainment", "Bills", "Other"];

export default function Transactions() {
  const { isKids, user } = useAuthStore();
  const { transactions, addTransaction, accounts, getRecentTransactions, fetchTransactions, fetchAccounts } = useFinanceStore();
  const { awardCoins, coins } = useGamifyStore();

  useEffect(() => {
    if (user?.id) {
      fetchTransactions(user.id);
      fetchAccounts(user.id);
    }
  }, [user?.id]);

  const [filter, setFilter] = useState("all"); 
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    type: "expense", amount: "", category: "", note: "", accountId: "",
  });

  const allTransactions = getRecentTransactions();
  
  const filtered = allTransactions.filter((t) => {
    const matchFilter = filter === "all" || t.type === filter;
    const matchSearch = (t.note?.toLowerCase().includes(search.toLowerCase()) ||
                        t.category?.toLowerCase().includes(search.toLowerCase()));
    return matchFilter && matchSearch;
  });

  const handleAdd = async () => {
    if (!form.amount || !form.category || !form.accountId) return;
    await addTransaction({
      ...form,
      amount: parseFloat(form.amount),
      date: new Date().toISOString(),
      accountId: parseInt(form.accountId)
    }, user.id);
    if (isKids) awardCoins(5);
    setShowModal(false);
    setForm({ type: "expense", amount: "", category: "", note: "", accountId: "" });
  };

  const theme = isKids
    ? { bg: "bg-[#1A0B2E]", card: "bg-white/10", text: "font-kids text-candy-yellow" }
    : { bg: "bg-vault-bg", card: "bg-vault-surface/60", text: "font-adult text-vault-gold" };

  return (
    <div className={`min-h-screen ${theme.bg} pb-20`}>
      {isKids ? <KidsNav coins={coins} /> : <AdultNav />}

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className={`text-3xl ${theme.text} tracking-tight`}>
              {isKids ? "💸 My Money Moves" : "Global Ledger"}
            </h1>
            <p className="text-white/40 text-xs mt-1 uppercase tracking-widest">Tracking {allTransactions.length} entries</p>
          </div>
          <Button variant="primary" size="lg" className="rounded-2xl" onClick={() => setShowModal(true)}>
            {isKids ? "+ Log Coins 💰" : "+ New Entry"}
          </Button>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex gap-2 p-1 bg-white/5 backdrop-blur-3xl border border-white/5 rounded-2xl">
            {["all", "income", "expense"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2 rounded-xl text-xs uppercase tracking-tighter font-bold transition-all
                  ${filter === f
                    ? isKids
                      ? "bg-candy-yellow text-purple-900"
                      : "bg-vault-gold text-vault-bg"
                    : "text-white/40 hover:text-white"
                  }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex-1 relative">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by note or category..."
              className="w-full bg-white/5 backdrop-blur-3xl rounded-2xl px-6 py-3
                         text-white text-sm outline-none border border-white/5
                         focus:border-white/20 transition-all placeholder:text-white/20"
            />
          </div>
        </div>

        <div className={`${theme.card} backdrop-blur-2xl rounded-[2.5rem] border border-white/5 overflow-hidden`}>
          <div className="grid grid-cols-1 divide-y divide-white/5">
            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-white/20 text-sm uppercase tracking-widest font-medium">
                  {isKids ? "No moves recorded yet! 🪙" : "No entries found in ledger"}
                </p>
              </div>
            ) : (
              filtered.map((txn) => (
                <TransactionItem key={txn.id} txn={txn} variant={isKids ? "kids" : "adult"} />
              ))
            )}
          </div>
        </div>
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)}
             title={isKids ? "Log a Transaction 💸" : "Register New Entry"}>
        <div className="space-y-6">
          <div className="flex rounded-2xl bg-black/40 p-1.5 border border-white/5">
            {["income", "expense"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setForm((p) => ({ ...p, type: t, category: "" }))}
                className={`flex-1 py-3 rounded-xl text-xs uppercase tracking-widest font-bold transition-all
                  ${form.type === t
                    ? t === "income"
                      ? "bg-vault-teal text-vault-bg shadow-lg"
                      : "bg-red-500 text-white shadow-lg"
                    : "text-white/40 hover:text-white"}`}
              >
                {t === "income" ? "Income" : "Expense"}
              </button>
            ))}
          </div>

          <Input
            label="Monetary Value (₹)"
            name="amount"
            type="number"
            value={form.amount}
            onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
            placeholder="0.00"
          />

          <div>
            <label className="text-white/30 text-[10px] uppercase font-bold tracking-widest mb-3 block">Classify Movement</label>
            <div className="flex flex-wrap gap-2">
              {(form.type === "income" ? INCOME_CATS : EXPENSE_CATS).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, category: cat }))}
                  className={`px-4 py-2 rounded-xl text-xs transition-all border
                    ${form.category === cat
                      ? "bg-vault-gold border-vault-gold text-vault-bg font-bold shadow-lg"
                      : "bg-white/5 border-white/5 text-white/60 hover:border-white/20"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-white/30 text-[10px] uppercase font-bold tracking-widest mb-3 block">Source Account</label>
            <select
              value={form.accountId}
              onChange={(e) => setForm((p) => ({ ...p, accountId: e.target.value }))}
              className="w-full bg-white/5 text-white rounded-xl px-4 py-3
                         border border-white/5 focus:border-white/20 outline-none text-sm appearance-none"
            >
              <option value="" className="bg-vault-surface">Select destination...</option>
              {accounts.map((a) => (
                <option key={a.id} value={a.id} className="bg-vault-surface">
                  {a.name} — Balance: ₹{a.balance.toLocaleString()}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Optional Annotation"
            name="note"
            value={form.note}
            onChange={(e) => setForm((p) => ({ ...p, note: e.target.value }))}
            placeholder="Add specifics..."
          />

          <Button variant="primary" className="w-full h-14 uppercase tracking-widest font-bold" onClick={handleAdd}>
            {isKids ? "Record & Earn 5 🪙" : "Commit Transaction"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
