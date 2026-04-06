import { Menu, Shield, Eye, Download, Sun, Moon } from "lucide-react";
import { useApp } from "../context/AppContext";
import { exportToCSV } from "../utils/export";

export default function Header({ toggleSidebar }) {
  const { state, dispatch } = useApp();

  const toggleRole = () => {
    dispatch({ type: "SET_ROLE", payload: state.role === "admin" ? "viewer" : "admin" });
  };

  const toggleTheme = () => {
    dispatch({ type: "TOGGLE_THEME" });
  };

  return (
    <header className="header">
      <div className="header-left">
        <button className="btn-icon" onClick={toggleSidebar} aria-label="Toggle sidebar">
          <Menu size={18} />
        </button>
      </div>

      <div className="header-right">
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => exportToCSV(state.transactions)}
          title="Export transactions as CSV"
        >
          <Download size={14} />
          Export CSV
        </button>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${state.theme === "light" ? "dark" : "light"} mode`}
          title={`Switch to ${state.theme === "light" ? "dark" : "light"} mode`}
        >
          {state.theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
        </button>

        <button className="role-selector" onClick={toggleRole} title="Click to switch role">
          {state.role === "admin" ? <Shield size={14} /> : <Eye size={14} />}
          <span>Role:</span>
          <span className={`role-badge ${state.role}`}>{state.role}</span>
        </button>
      </div>
    </header>
  );
}

