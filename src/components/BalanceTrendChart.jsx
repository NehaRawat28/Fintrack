import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { useMemo } from "react";
import { buildMonthlyData } from "../utils/calculations";
import { formatCurrencyShort } from "../utils/format";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--black)", color: "var(--white)",
      borderRadius: 8, padding: "10px 14px", fontSize: 12,
      fontFamily: "var(--font-body)"
    }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 2 }}>
          <span style={{ width: 8, height: 8, borderRadius: 2, background: p.fill, display: "inline-block" }} />
          <span style={{ color: "var(--gray-400)", textTransform: "capitalize" }}>{p.name}:</span>
          <span>₹{p.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

export default function BalanceTrendChart({ transactions }) {
  const data = useMemo(() => buildMonthlyData(transactions), [transactions]);

  if (!data.length) return (
    <div className="empty-state" style={{ padding: "40px 0" }}>
      <p className="empty-desc">No data to display</p>
    </div>
  );

  return (
    <div className="chart-container">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }} barSize={18} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-100)" vertical={false} />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "var(--gray-500)", fontFamily: "var(--font-body)" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "var(--gray-500)", fontFamily: "var(--font-body)" }}
            tickFormatter={formatCurrencyShort}
            width={52}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--gray-50)" }} />
          <Legend
            iconType="square"
            iconSize={8}
            wrapperStyle={{ fontSize: 11, fontFamily: "var(--font-body)", paddingTop: 8 }}
          />
          <Bar dataKey="income" fill="var(--black)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expenses" fill="var(--gray-300)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
