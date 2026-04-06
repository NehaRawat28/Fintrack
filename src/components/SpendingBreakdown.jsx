import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useMemo } from "react";
import { buildCategoryData } from "../utils/calculations";
import { formatCurrency } from "../utils/format";

const GRAYS = ["#0a0a0a","#303030","#505050","#707070","#909090","#b0b0b0","#c8c8c8","#dcdcdc"];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div style={{
      background: "var(--black)", color: "var(--white)",
      borderRadius: 8, padding: "10px 14px", fontSize: 12,
      fontFamily: "var(--font-body)"
    }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{d.name}</div>
      <div>{formatCurrency(d.value)}</div>
      <div style={{ color: "var(--gray-400)", marginTop: 2 }}>{d.payload.percent}% of expenses</div>
    </div>
  );
};

export default function SpendingBreakdown({ transactions }) {
  const data = useMemo(() => buildCategoryData(transactions), [transactions]);

  if (!data.length) return (
    <div className="empty-state" style={{ padding: "40px 0" }}>
      <p className="empty-desc">No expense data</p>
    </div>
  );

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center", height: 260 }}>
      <div style={{ flex: "0 0 160px", height: "100%" }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={76}
              paddingAngle={3}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={GRAYS[i % GRAYS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div style={{ flex: 1, overflowY: "auto", maxHeight: 240 }}>
        {data.map((item, i) => (
          <div key={item.name} style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{
                  width: 8, height: 8, borderRadius: 2,
                  background: GRAYS[i % GRAYS.length], flexShrink: 0, display: "inline-block"
                }} />
                <span style={{ color: "var(--gray-700)", fontWeight: 500 }}>{item.name}</span>
              </div>
              <span style={{ fontFamily: "var(--font-mono)", color: "var(--gray-600)" }}>
                {item.percent}%
              </span>
            </div>
            <div className="progress-bar-wrap">
              <div
                className="progress-bar-fill"
                style={{ width: `${item.percent}%`, background: GRAYS[i % GRAYS.length] }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
