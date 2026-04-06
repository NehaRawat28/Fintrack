import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import { computeInsights } from "../utils/calculations";
import { formatCurrency } from "../utils/format";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from "recharts";
import {
  Trophy, TrendingUp, TrendingDown, AlertTriangle,
  PiggyBank, ArrowUpRight, BarChart2
} from "lucide-react";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--black)", color: "var(--white)",
      borderRadius: 8, padding: "10px 14px", fontSize: 12,
      fontFamily: "var(--font-body)"
    }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ color: "var(--gray-300)" }}>
          Net: ₹{p.value.toLocaleString()}
        </div>
      ))}
    </div>
  );
};

export default function Insights() {
  const { state } = useApp();
  const ins = useMemo(() => computeInsights(state.transactions), [state.transactions]);

  if (!state.transactions.length) {
    return (
      <div className="card">
        <div className="empty-state">
          <div className="empty-icon"><BarChart2 size={24} /></div>
          <div className="empty-title">No data yet</div>
          <div className="empty-desc">Add transactions to see insights.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in">
      {/* Insight cards */}
      <div className="insights-grid" style={{ marginBottom: 24 }}>
        <div className="insight-card highlight">
          <div className="insight-icon"><Trophy size={20} /></div>
          <div className="insight-label">Top Spending Category</div>
          <div className="insight-value">{ins.topCategory.name}</div>
          <div className="insight-desc">{formatCurrency(ins.topCategory.amount)} spent — {ins.topCategory.percent}% of total expenses</div>
        </div>

        <div className="insight-card">
          <div className="insight-icon"><PiggyBank size={20} /></div>
          <div className="insight-label">Savings Rate</div>
          <div className="insight-value">{ins.savingsRate}%</div>
          <div className="insight-desc">
            {ins.savingsRate >= 30
              ? "Excellent! You're saving more than 30% of your income."
              : ins.savingsRate >= 15
              ? "Good savings rate. Aim for 30% for financial freedom."
              : "Below average. Try reducing discretionary spending."}
          </div>
        </div>

        <div className="insight-card">
          <div className="insight-icon"><TrendingUp size={20} /></div>
          <div className="insight-label">Avg Monthly Income</div>
          <div className="insight-value">{formatCurrency(ins.avgMonthlyIncome)}</div>
          <div className="insight-desc">Over {ins.monthCount} month{ins.monthCount !== 1 ? "s" : ""} of data tracked</div>
        </div>

        <div className="insight-card">
          <div className="insight-icon"><TrendingDown size={20} /></div>
          <div className="insight-label">Avg Monthly Spend</div>
          <div className="insight-value">{formatCurrency(ins.avgMonthlyExpense)}</div>
          <div className="insight-desc">Monthly expense average across recorded months</div>
        </div>
      </div>

      {/* Net cashflow chart */}
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="section-title">Net Cashflow Over Time</div>
        <div className="section-subtitle">Monthly income minus expenses</div>
        <div style={{ height: 240 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ins.monthlyNet} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="netGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--black)" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="var(--black)" stopOpacity={0} />
                </linearGradient>
              </defs>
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
                tickFormatter={v => `₹${Math.abs(v / 1000).toFixed(0)}k`}
                width={48}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="net"
                stroke="var(--black)"
                strokeWidth={2}
                fill="url(#netGrad)"
                dot={{ fill: "var(--black)", r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: "var(--black)" }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly comparison table */}
      <div className="card">
        <div className="section-title">Monthly Comparison</div>
        <div className="section-subtitle">Income, expenses, and net per month</div>
        <div className="table-wrapper" style={{ marginTop: 16, border: "none", borderTop: "1px solid var(--gray-100)" }}>
          <table>
            <thead>
              <tr>
                <th>Month</th>
                <th style={{ textAlign: "right" }}>Income</th>
                <th style={{ textAlign: "right" }}>Expenses</th>
                <th style={{ textAlign: "right" }}>Net</th>
                <th style={{ textAlign: "right" }}>Savings %</th>
              </tr>
            </thead>
            <tbody>
              {ins.monthlyComparison.map(row => (
                <tr key={row.month}>
                  <td style={{ fontWeight: 500 }}>{row.month}</td>
                  <td style={{ textAlign: "right" }}>
                    <span className="amount-cell amount-income">+{formatCurrency(row.income)}</span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <span className="amount-cell amount-expense">-{formatCurrency(row.expenses)}</span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <span className={`amount-cell ${row.net >= 0 ? "amount-income" : "amount-expense"}`}>
                      {row.net >= 0 ? "+" : ""}{formatCurrency(row.net)}
                    </span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 8 }}>
                      <div style={{ width: 60 }}>
                        <div className="progress-bar-wrap">
                          <div className="progress-bar-fill" style={{ width: `${Math.min(row.savingsPct, 100)}%` }} />
                        </div>
                      </div>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, minWidth: 36, textAlign: "right" }}>
                        {row.savingsPct}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
