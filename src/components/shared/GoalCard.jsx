import { useState } from "react";
import ProgressBar from "../ui/ProgressBar";
import Button from "../ui/Button";

export default function GoalCard({ goal, variant = "adult", onContribute }) {
  const { name, icon, target, saved } = goal;
  const pct = Math.min((saved / target) * 100, 100);
  const [adding, setAdding] = useState(false);
  const [amount, setAmount] = useState("");

  const isKids = variant === "kids";
  const done = pct >= 100;

  return (
    <div className={`${isKids
        ? "bg-white/8 border-candy-yellow/25 font-kids"
        : "bg-vault-card/80 border-vault-border font-adultbody"}
                     border rounded-3xl p-5 card-3d`}>
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">{icon ?? "🎯"}</span>
        <div className="flex-1 min-w-0">
          <h3 className={`${isKids ? "font-kids text-white" : "font-adult text-white"} text-base truncate`}>
            {name}
          </h3>
          <p className={`text-xs ${isKids ? "text-candy-cyan" : "text-vault-muted"}`}>
            ₹{saved.toLocaleString()} / ₹{target.toLocaleString()}
          </p>
        </div>
        {done && <span className="ml-auto text-2xl">🏆</span>}
      </div>

      <ProgressBar
        value={pct}
        color={done ? "bg-vault-gold" : isKids ? "bg-candy-cyan" : "bg-vault-teal"}
        height="h-3"
        animated
      />
      <p className={`text-right text-xs mt-1 ${isKids ? "text-candy-yellow" : "text-vault-muted"}`}>
        {Math.round(pct)}% {done ? "🎉 Complete!" : ""}
      </p>

      {!done && (
        <div className="mt-4">
          {adding ? (
            <div className="flex gap-2">
              <input
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                type="number"
                placeholder="Amount"
                className="flex-1 bg-white/10 text-white rounded-xl px-3 py-2 text-sm outline-none border border-white/10"
              />
              <Button size="sm" onClick={() => { if(amount) onContribute(parseFloat(amount)); setAdding(false); setAmount(""); }}>
                Add
              </Button>
            </div>
          ) : (
            <Button size="sm" variant="outline" className="w-full mt-1" onClick={() => setAdding(true)}>
              {isKids ? "Add Savings 💰" : "Contribute"}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
