import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import SummaryCards from "../components/SummaryCards";
import BalanceTrendChart from "../components/BalanceTrendChart";
import SpendingBreakdown from "../components/SpendingBreakdown";
import RecentTransactions from "../components/RecentTransactions";
import SkeletonDashboard from "../components/SkeletonDashboard";
import { computeSummary } from "../utils/calculations";

export default function Dashboard() {
  const { state } = useApp();
  const summary = useMemo(() => computeSummary(state.transactions), [state.transactions]);

  if (state.isLoading) return <SkeletonDashboard />;

  return (
    <div className="animate-in">
      <SummaryCards summary={summary} />
      <div className="charts-grid">
        <div className="card">
          <div className="section-title">Balance Trend</div>
          <div className="section-subtitle">Monthly income vs. expenses</div>
          <BalanceTrendChart transactions={state.transactions} />
        </div>
        <div className="card">
          <div className="section-title">Spending Breakdown</div>
          <div className="section-subtitle">Expenses by category</div>
          <SpendingBreakdown transactions={state.transactions} />
        </div>
      </div>
      <div className="card">
        <div className="section-title">Recent Transactions</div>
        <div className="section-subtitle">Last 8 transactions</div>
        <RecentTransactions transactions={state.transactions.slice(0, 8)} />
      </div>
    </div>
  );
}

