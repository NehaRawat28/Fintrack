import { createContext, useContext, useReducer, useEffect, useCallback, useRef } from "react";
import { initialTransactions } from "../data/transactions";

const AppContext = createContext(null);

const savedTheme = localStorage.getItem("fin_theme") || "light";
if (savedTheme === "dark") document.documentElement.setAttribute("data-theme", "dark");

const initialState = {
  transactions: JSON.parse(localStorage.getItem("fin_transactions")) || initialTransactions,
  role: localStorage.getItem("fin_role") || "viewer",
  filters: { search: "", category: "all", type: "all", dateFrom: "", dateTo: "" },
  sortBy: "date",
  sortDir: "desc",
  theme: savedTheme,
  isLoading: true,   // simulated API fetch on mount
  toasts: [],        // { id, message, tx } — for undo-delete
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":
      localStorage.setItem("fin_role", action.payload);
      return { ...state, role: action.payload };
    case "SET_FILTER":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "RESET_FILTERS":
      return { ...state, filters: initialState.filters };
    case "SET_SORT":
      return { ...state, sortBy: action.payload.by, sortDir: action.payload.dir };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "TOGGLE_THEME": {
      const next = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("fin_theme", next);
      document.documentElement.setAttribute("data-theme", next);
      return { ...state, theme: next };
    }
    case "ADD_TRANSACTION": {
      const updated = [action.payload, ...state.transactions];
      localStorage.setItem("fin_transactions", JSON.stringify(updated));
      return { ...state, transactions: updated };
    }
    case "EDIT_TRANSACTION": {
      const updated = state.transactions.map(t => t.id === action.payload.id ? action.payload : t);
      localStorage.setItem("fin_transactions", JSON.stringify(updated));
      return { ...state, transactions: updated };
    }
    case "DELETE_TRANSACTION": {
      const updated = state.transactions.filter(t => t.id !== action.payload.id);
      localStorage.setItem("fin_transactions", JSON.stringify(updated));
      const toast = { id: Date.now(), message: `Deleted "${action.payload.description}"`, tx: action.payload };
      return { ...state, transactions: updated, toasts: [...state.toasts, toast] };
    }
    case "UNDO_DELETE": {
      // restore the deleted transaction
      const tx = action.payload;
      const restored = [...state.transactions, tx].sort((a, b) => b.date.localeCompare(a.date));
      localStorage.setItem("fin_transactions", JSON.stringify(restored));
      const toasts = state.toasts.filter(t => t.tx.id !== tx.id);
      return { ...state, transactions: restored, toasts };
    }
    case "DISMISS_TOAST":
      return { ...state, toasts: state.toasts.filter(t => t.id !== action.payload) };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Simulate API fetch delay on first mount
  useEffect(() => {
    const t = setTimeout(() => dispatch({ type: "SET_LOADING", payload: false }), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
