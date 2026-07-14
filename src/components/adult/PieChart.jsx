import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["#E8C547", "#64FFDA", "#A855F7", "#F97316", "#EC4899", "#3B82F6"];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-vault-surface border border-white/10 rounded-xl px-3 py-2 text-sm shadow-2xl">
      <p className="text-white font-adultbody">{payload[0].name}</p>
      <p className="text-vault-gold font-semibold">₹{payload[0].value.toLocaleString()}</p>
    </div>
  );
};

export default function SpendingPie({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={90}
          paddingAngle={4}
          dataKey="value"
          stroke="none"
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          verticalAlign="bottom"
          formatter={(value) => (
            <span className="text-vault-muted text-[10px] font-adultbody uppercase tracking-tight">{value}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
