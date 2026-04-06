// src/components/ToastStack.jsx
// Renders undo-delete toasts. Auto-dismisses after 5s.

import { useEffect } from "react";
import { useApp } from "../context/AppContext";
import { X, RotateCcw } from "lucide-react";

function Toast({ toast }) {
  const { dispatch } = useApp();

  // Auto-dismiss after 5 seconds
  useEffect(() => {
    const t = setTimeout(() => {
      dispatch({ type: "DISMISS_TOAST", payload: toast.id });
    }, 5000);
    return () => clearTimeout(t);
  }, [toast.id, dispatch]);

  function handleUndo() {
    dispatch({ type: "UNDO_DELETE", payload: toast.tx });
  }

  function handleDismiss() {
    dispatch({ type: "DISMISS_TOAST", payload: toast.id });
  }

  return (
    <div className="toast" role="status" aria-live="polite">
      <div className="toast-progress" />
      <span className="toast-msg">{toast.message}</span>
      <button className="toast-undo" onClick={handleUndo}>
        <RotateCcw size={11} style={{ display: "inline", marginRight: 4, verticalAlign: "middle" }} />
        Undo
      </button>
      <button className="toast-close" onClick={handleDismiss} aria-label="Dismiss">
        <X size={14} />
      </button>
    </div>
  );
}

export default function ToastStack() {
  const { state } = useApp();
  if (!state.toasts.length) return null;

  return (
    <div className="toast-stack">
      {state.toasts.map(toast => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
