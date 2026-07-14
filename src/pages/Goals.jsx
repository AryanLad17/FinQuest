import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { useFinanceStore } from "../store/financeStore";
import { useGamifyStore } from "../store/gamifyStore";
import GoalCard from "../components/shared/GoalCard";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import KidsNav from "../components/kids/KidsNav";
import AdultNav from "../components/adult/AdultNav";

const GOAL_ICONS = ["🎮", "📱", "🚲", "✈️", "🎓", "🏠", "🚗", "💎", "🎸", "🌟"];

export default function Goals() {
  const navigate = useNavigate();
  const { isKids, user } = useAuthStore();
  const { goals, addGoal, contributeToGoal, fetchGoals } = useFinanceStore();
  const { coins } = useGamifyStore();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", target: "", icon: "🌟" });

  useEffect(() => {
    if (user?.id) fetchGoals(user.id);
  }, [user?.id]);

  const handleAdd = async () => {
    if (!form.name || !form.target) return;
    await addGoal({ ...form, target: parseFloat(form.target), saved: 0 }, user.id);
    setShowModal(false);
    setForm({ name: "", target: "", icon: "🌟" });
  };

  const theme = isKids
    ? { bg: "bg-[#1A0B2E]", text: "font-kids text-candy-yellow" }
    : { bg: "bg-vault-bg", text: "font-adult text-vault-gold" };

  return (
    <div className={`min-h-screen ${theme.bg} pb-20`}>
      {isKids ? <KidsNav coins={coins} /> : <AdultNav />}

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className={`text-3xl ${theme.text} tracking-tight`}>
              {isKids ? "🎯 My Big Wishes" : "Strategic Milestones"}
            </h1>
            <p className="text-white/40 text-xs mt-1 uppercase tracking-widest">Targeting {goals.length} objectives</p>
          </div>
          <Button variant="primary" size="lg" className="rounded-2xl" onClick={() => setShowModal(true)}>
            {isKids ? "+ New Wish ✨" : "+ New Objective"}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {goals.map((goal) => (
            <div key={goal.id} className="hover:scale-[1.02] transition-transform duration-200">
              <GoalCard
                goal={goal}
                variant={isKids ? "kids" : "adult"}
                onContribute={(amount) => contributeToGoal(goal.id, amount, user.id)}
              />
            </div>
          ))}
          {goals.length === 0 && (
            <div className="col-span-full py-32 text-center bg-white/5 rounded-[2.5rem] border border-dashed border-white/10">
              <p className="text-white/20 text-sm uppercase tracking-widest font-medium">
                {isKids ? "Your wish list is empty. Start dreaming! 🌟" : "No active financial objectives detected."}
              </p>
            </div>
          )}
        </div>
      </div>

      <Modal open={showModal} onClose={() => setShowModal(false)}
             title={isKids ? "Make a New Wish! ⭐" : "Initiate Milestone"}>
        <div className="space-y-6">
          <Input label="Objective Nomenclature" value={form.name} name="name"
                 onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                 placeholder={isKids ? "e.g. New Game 🎮" : "e.g. Portfolio Diversification"} />
          
          <Input label="Target Valuation (₹)" type="number" value={form.target} name="target"
                 onChange={(e) => setForm((p) => ({ ...p, target: e.target.value }))}
                 placeholder="5000" />
          
          <div>
            <label className="text-white/30 text-[10px] uppercase font-bold tracking-widest mb-3 block">Visual Identifier</label>
            <div className="flex flex-wrap gap-2">
              {GOAL_ICONS.map((ic) => (
                <button key={ic} onClick={() => setForm((p) => ({ ...p, icon: ic }))}
                        className={`text-2xl w-12 h-12 flex items-center justify-center rounded-2xl transition-all border
                          ${form.icon === ic ? "bg-vault-gold border-vault-gold scale-110 shadow-lg" : "bg-white/5 border-white/5 hover:border-white/20"}`}>
                  {ic}
                </button>
              ))}
            </div>
          </div>
          
          <Button variant="primary" className="w-full h-14 uppercase tracking-widest font-bold" onClick={handleAdd}>
            {isKids ? "Cast My Wish! ✨" : "Launch Milestone"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
