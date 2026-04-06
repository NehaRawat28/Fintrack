import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { formatCurrency, formatDate } from "../utils/format";

export default function RecentTransactions({ transactions }) {
  if (!transactions.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><ArrowUpRight size={24} /></div>
        <div className="empty-title">No transactions yet</div>
        <div className="empty-desc">Add your first transaction to get started.</div>
      </div>
    );
  }

  return (
    <div className="table-wrapper" style={{ marginTop: 0, border: "none", borderTop: "1px solid var(--gray-100)" }}>
      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Date</th>
            <th>Category</th>
            <th style={{ textAlign: "right" }}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(tx => (
            <tr key={tx.id}>
              <td>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 30, height: 30, borderRadius: 8,
                    background: tx.type === "income" ? "var(--green-light)" : "var(--red-light)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0
                  }}>
                    {tx.type === "income"
                      ? <ArrowDownRight size={14} style={{ color: "var(--green)" }} />
                      : <ArrowUpRight size={14} style={{ color: "var(--red)" }} />}
                  </div>
                  <span style={{ fontWeight: 500, fontSize: 13 }}>{tx.description}</span>
                </div>
              </td>
              <td style={{ color: "var(--gray-500)", fontSize: 12 }}>{formatDate(tx.date)}</td>
              <td><span className="badge badge-category">{tx.category}</span></td>
              <td style={{ textAlign: "right" }}>
                <span className={`amount-cell ${tx.type === "income" ? "amount-income" : "amount-expense"}`}>
                  {tx.type === "income" ? "+" : "-"}{formatCurrency(tx.amount)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
