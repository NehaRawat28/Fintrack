import { useState } from "react";
import { AppProvider } from "./context/AppContext";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Insights from "./pages/Insights";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ToastStack from "./components/ToastStack";
import "./styles/globals.css";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <AppProvider>
      <div className="app-shell">
        <Sidebar activePage={activePage} setActivePage={setActivePage} isOpen={sidebarOpen} />
        <div className={`main-area ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
          <Header toggleSidebar={() => setSidebarOpen(o => !o)} />
          <main className="page-content">
            {activePage === "dashboard" && <Dashboard />}
            {activePage === "transactions" && <Transactions />}
            {activePage === "insights" && <Insights />}
          </main>
        </div>
      </div>
      {/* Global toast notifications (undo delete, etc.) */}
      <ToastStack />
    </AppProvider>
  );
}

