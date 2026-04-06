import { useState } from "react";
import { CATEGORIES } from "../data/transactions";
import { X } from "lucide-react";

function generateId() {
  return "t" + Date.now();
}

export default function TransactionModal({ transaction, onClose, onSave }) {
  const isEdit = !!transaction;
  const [form, setForm] = useState({
    description: transaction?.description || "",
    amount: transaction?.amount || "",
    type: transaction?.type || "expense",
    category: transaction?.category || CATEGORIES[0],
    date: transaction?.date || new Date().toISOString().slice(0, 10),
  });
  const [errors, setErrors] = useState({});

  function validate() {
    const errs = {};
    if (!form.description.trim()) errs.description = "Required";
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) errs.amount = "Enter a positive number";
    if (!form.date) errs.date = "Required";
    return errs;
  }

  function handleSubmit() {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSave({
      ...transaction,
      id: transaction?.id || generateId(),
      description: form.description.trim(),
      amount: Number(form.amount),
      type: form.type,
      category: form.category,
      date: form.date,
    });
  }

  function set(key, val) {
    setForm(f => ({ ...f, [key]: val }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{isEdit ? "Edit Transaction" : "Add Transaction"}</h2>
          <button className="btn-icon" onClick={onClose}><X size={16} /></button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Description</label>
            <input
              className="form-input"
              placeholder="e.g. Monthly Salary"
              value={form.description}
              onChange={e => set("description", e.target.value)}
            />
            {errors.description && <span style={{ fontSize: 11, color: "var(--red)" }}>{errors.description}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Amount (₹)</label>
              <input
                className="form-input"
                type="number"
                placeholder="0"
                min="0"
                value={form.amount}
                onChange={e => set("amount", e.target.value)}
              />
              {errors.amount && <span style={{ fontSize: 11, color: "var(--red)" }}>{errors.amount}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Date</label>
              <input
                className="form-input"
                type="date"
                value={form.date}
                onChange={e => set("date", e.target.value)}
              />
              {errors.date && <span style={{ fontSize: 11, color: "var(--red)" }}>{errors.date}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-select" value={form.type} onChange={e => set("type", e.target.value)}>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" value={form.category} onChange={e => set("category", e.target.value)}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            {isEdit ? "Save Changes" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}
