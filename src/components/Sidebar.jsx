import { useApp } from "../context/AppContext";
import {
  LayoutDashboard, ArrowLeftRight, Lightbulb,
  TrendingUp, Shield, Eye
} from "lucide-react";

const navItems = [
  { id: "dashboard",    label: "Dashboard",     icon: LayoutDashboard },
  { id: "transactions", label: "Transactions",  icon: ArrowLeftRight },
  { id: "insights",     label: "Insights",      icon: Lightbulb },
];

export default function Sidebar({ activePage, setActivePage, isOpen }) {
  const { state } = useApp();

  return (
    <aside className={`sidebar ${isOpen ? "" : "closed"}`}>
      <div className="sidebar-logo">
        <div className="sidebar-logo-mark">
          <div className="logo-icon">
            <TrendingUp size={18} />
          </div>
          <span className="logo-text">Fin<span>track</span></span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-label">Menu</div>
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`nav-item ${activePage === id ? "active" : ""}`}
            onClick={() => setActivePage(id)}
          >
            <Icon size={16} className="nav-icon" />
            {label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="nav-item" style={{ cursor: "default", gap: 10 }}>
          {state.role === "admin"
            ? <Shield size={14} style={{ color: "var(--gray-300)" }} />
            : <Eye size={14} style={{ color: "var(--gray-500)" }} />}
          <span style={{ fontSize: 12, color: "var(--gray-400)", textTransform: "capitalize" }}>
            {state.role} Mode
          </span>
        </div>
      </div>
    </aside>
  );
}
