import { useState, useMemo } from "react";
import { useApp } from "../context/AppContext";
import { CATEGORIES } from "../data/transactions";
import { formatCurrency, formatDate } from "../utils/format";
import TransactionModal from "../components/TransactionModal";
import {
  Plus, Search, SlidersHorizontal, ArrowUpDown,
  ArrowUpRight, ArrowDownRight, Pencil, Trash2, RotateCcw
} from "lucide-react";

const PAGE_SIZE = 10;

function sortTransactions(txs, by, dir) {
  return [...txs].sort((a, b) => {
    let va = a[by], vb = b[by];
    if (by === "amount") { va = Number(va); vb = Number(vb); }
    if (va < vb) return dir === "asc" ? -1 : 1;
    if (va > vb) return dir === "asc" ? 1 : -1;
    return 0;
  });
}

export default function Transactions() {
  const { state, dispatch } = useApp();
  const [modal, setModal] = useState(null); // null | "add" | tx object
  const [page, setPage] = useState(1);

  const { filters, sortBy, sortDir } = state;
  const isAdmin = state.role === "admin";

  const filtered = useMemo(() => {
    let txs = state.transactions;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      txs = txs.filter(t => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
    }
    if (filters.category !== "all") txs = txs.filter(t => t.category === filters.category);
    if (filters.type !== "all") txs = txs.filter(t => t.type === filters.type);
    if (filters.dateFrom) txs = txs.filter(t => t.date >= filters.dateFrom);
    if (filters.dateTo) txs = txs.filter(t => t.date <= filters.dateTo);
    return sortTransactions(txs, sortBy, sortDir);
  }, [state.transactions, filters, sortBy, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function setFilter(patch) {
    dispatch({ type: "SET_FILTER", payload: patch });
    setPage(1);
  }

  function toggleSort(col) {
    const newDir = sortBy === col && sortDir === "desc" ? "asc" : "desc";
    dispatch({ type: "SET_SORT", payload: { by: col, dir: newDir } });
  }

  function deleteTransaction(tx) {
    dispatch({ type: "DELETE_TRANSACTION", payload: tx });
  }

  const SortIcon = ({ col }) => (
    <ArrowUpDown
      size={12}
      style={{
        marginLeft: 4,
        opacity: sortBy === col ? 1 : 0.3,
        color: sortBy === col ? "var(--black)" : "inherit"
      }}
    />
  );

  return (
    <div className="animate-in">
      {/* Filters */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="filters-bar" style={{ marginBottom: 0 }}>
          <div className="search-input-wrap">
            <Search size={15} className="search-icon" />
            <input
              className="search-input"
              placeholder="Search transactions..."
              value={filters.search}
              onChange={e => setFilter({ search: e.target.value })}
            />
          </div>

          <select className="filter-select" value={filters.type} onChange={e => setFilter({ type: e.target.value })}>
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select className="filter-select" value={filters.category} onChange={e => setFilter({ category: e.target.value })}>
            <option value="all">All Categories</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <input
            type="date"
            className="filter-select"
            value={filters.dateFrom}
            onChange={e => setFilter({ dateFrom: e.target.value })}
            style={{ minWidth: 140 }}
          />
          <input
            type="date"
            className="filter-select"
            value={filters.dateTo}
            onChange={e => setFilter({ dateTo: e.target.value })}
            style={{ minWidth: 140 }}
          />

          <button className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: "RESET_FILTERS" })}>
            <RotateCcw size={13} />
            Reset
          </button>

          {isAdmin && (
            <button className="btn btn-primary btn-sm" onClick={() => setModal("add")} style={{ marginLeft: "auto" }}>
              <Plus size={14} />
              Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span style={{ fontSize: 12, color: "var(--gray-500)" }}>
          {filtered.length} {filtered.length === 1 ? "transaction" : "transactions"} found
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--gray-500)" }}>
          <SlidersHorizontal size={12} />
          Sorted by {sortBy} ({sortDir})
        </div>
      </div>

      {/* Table */}
      {paginated.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-icon"><Search size={24} /></div>
            <div className="empty-title">No transactions found</div>
            <div className="empty-desc">Try adjusting your filters.</div>
          </div>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th onClick={() => toggleSort("description")}>
                  Description <SortIcon col="description" />
                </th>
                <th onClick={() => toggleSort("date")}>
                  Date <SortIcon col="date" />
                </th>
                <th>Category</th>
                <th>Type</th>
                <th onClick={() => toggleSort("amount")} style={{ textAlign: "right" }}>
                  Amount <SortIcon col="amount" />
                </th>
                {isAdmin && <th style={{ textAlign: "center" }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {paginated.map(tx => (
                <tr key={tx.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{
                        width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                        background: tx.type === "income" ? "var(--green-light)" : "var(--red-light)",
                        display: "flex", alignItems: "center", justifyContent: "center"
                      }}>
                        {tx.type === "income"
                          ? <ArrowDownRight size={14} style={{ color: "var(--green)" }} />
                          : <ArrowUpRight size={14} style={{ color: "var(--red)" }} />}
                      </div>
                      <span style={{ fontWeight: 500 }}>{tx.description}</span>
                    </div>
                  </td>
                  <td style={{ color: "var(--text-secondary)", fontSize: 12 }}>{formatDate(tx.date)}</td>
                  <td><span className="badge badge-category">{tx.category}</span></td>
                  <td>
                    <span className={`badge badge-${tx.type}`}>
                      {tx.type}
                    </span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <span className={`amount-cell ${tx.type === "income" ? "amount-income" : "amount-expense"}`}>
                      {tx.type === "income" ? "+" : "-"}{formatCurrency(tx.amount)}
                    </span>
                  </td>
                  {isAdmin && (
                    <td>
                      <div style={{ display: "flex", gap: 6, justifyContent: "center" }}>
                        <button className="btn-icon" onClick={() => setModal(tx)} title="Edit">
                          <Pencil size={13} />
                        </button>
                        <button className="btn-icon" onClick={() => deleteTransaction(tx)} title="Delete"
                          style={{ color: "var(--red)", borderColor: "var(--red-light)" }}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="pagination">
            <span className="pagination-info">
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </span>
            <div className="pagination-controls">
              <button className="page-btn" onClick={() => setPage(p => p - 1)} disabled={page === 1}>‹</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                .reduce((acc, p, i, arr) => {
                  if (i > 0 && p - arr[i - 1] > 1) acc.push("…");
                  acc.push(p);
                  return acc;
                }, [])
                .map((p, i) =>
                  p === "…"
                    ? <span key={`e${i}`} style={{ padding: "0 6px", color: "var(--gray-400)" }}>…</span>
                    : <button key={p} className={`page-btn ${page === p ? "active" : ""}`} onClick={() => setPage(p)}>{p}</button>
                )}
              <button className="page-btn" onClick={() => setPage(p => p + 1)} disabled={page === totalPages}>›</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal */}
      {modal && (
        <TransactionModal
          transaction={modal === "add" ? null : modal}
          onClose={() => setModal(null)}
          onSave={(tx) => {
            if (modal === "add") dispatch({ type: "ADD_TRANSACTION", payload: tx });
            else dispatch({ type: "EDIT_TRANSACTION", payload: tx });
            setModal(null);
          }}
        />
      )}
    </div>
  );
}
