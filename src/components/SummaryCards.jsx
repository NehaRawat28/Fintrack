import { Wallet, TrendingUp, TrendingDown, Activity } from "lucide-react";
import { formatCurrency } from "../utils/format";

export default function SummaryCards({ summary }) {
  const cards = [
    {
      label: "Total Balance",
      amount: summary.balance,
      sub: `${summary.txCount} transactions`,
      icon: Wallet,
      accent: true,
    },
    {
      label: "Total Income",
      amount: summary.income,
      sub: `${summary.incomeCount} credit entries`,
      icon: TrendingUp,
      positive: true,
    },
    {
      label: "Total Expenses",
      amount: summary.expenses,
      sub: `${summary.expenseCount} debit entries`,
      icon: TrendingDown,
      negative: true,
    },
    {
      label: "Savings Rate",
      amount: `${summary.savingsRate}%`,
      sub: summary.savingsRate > 20 ? "Great savings!" : "Could be better",
      icon: Activity,
      raw: true,
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map(({ label, amount, sub, icon: Icon, accent, positive, negative, raw }) => (
        <div key={label} className={`summary-card ${accent ? "accent" : ""}`}>
          <div className="summary-card-header">
            <span className="summary-card-label">{label}</span>
            <div className="summary-icon">
              <Icon size={16} />
            </div>
          </div>
          <div className="summary-card-amount">
            {raw ? amount : formatCurrency(amount)}
          </div>
          <div className={`summary-card-sub ${positive ? "trend-up" : negative ? "trend-down" : ""}`}>
            {sub}
          </div>
        </div>
      ))}
    </div>
  );
}
