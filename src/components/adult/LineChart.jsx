import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-vault-surface border border-white/10 rounded-xl px-3 py-2 text-sm shadow-2xl">
      <p className="text-vault-muted text-xs mb-1 uppercase tracking-wider">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }} className="font-adultbody font-semibold">
          {p.name}: ₹{p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
};

export default function IncomeLineChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
        <XAxis dataKey="month" tick={{ fill: "#6B7280", fontSize: 10 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: "#6B7280", fontSize: 10 }} axisLine={false} tickLine={false} hide />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          verticalAlign="top"
          align="right"
          iconType="circle"
          formatter={(v) => <span className="text-vault-muted text-[10px] uppercase tracking-wider">{v}</span>}
        />
        <Line
          type="monotone" dataKey="income" name="Income"
          stroke="#64FFDA" strokeWidth={3} dot={false}
          activeDot={{ r: 5, fill: "#64FFDA", stroke: "white", strokeWidth: 2 }}
        />
        <Line
          type="monotone" dataKey="expenses" name="Expenses"
          stroke="#E8C547" strokeWidth={3} dot={false}
          activeDot={{ r: 5, fill: "#E8C547", stroke: "white", strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
