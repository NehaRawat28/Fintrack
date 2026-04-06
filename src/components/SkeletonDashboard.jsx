// src/components/SkeletonDashboard.jsx
// Shown during the simulated API fetch on first load

export default function SkeletonDashboard() {
  return (
    <div className="animate-in">
      {/* Summary cards */}
      <div className="skeleton-summary-grid">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="skeleton-card">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <div className="skeleton" style={{ width: 80, height: 12, borderRadius: 4 }} />
              <div className="skeleton" style={{ width: 36, height: 36, borderRadius: 8 }} />
            </div>
            <div className="skeleton" style={{ width: "65%", height: 28, borderRadius: 6, marginBottom: 10 }} />
            <div className="skeleton" style={{ width: "45%", height: 11, borderRadius: 4 }} />
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="skeleton-charts-grid">
        {[1, 2].map(i => (
          <div key={i} className="skeleton-card">
            <div className="skeleton" style={{ width: 120, height: 18, borderRadius: 5, marginBottom: 8 }} />
            <div className="skeleton" style={{ width: 160, height: 12, borderRadius: 4, marginBottom: 24 }} />
            <div className="skeleton" style={{ width: "100%", height: 220, borderRadius: 8 }} />
          </div>
        ))}
      </div>

      {/* Recent transactions */}
      <div className="skeleton-card">
        <div className="skeleton" style={{ width: 160, height: 18, borderRadius: 5, marginBottom: 8 }} />
        <div className="skeleton" style={{ width: 200, height: 12, borderRadius: 4, marginBottom: 24 }} />
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "13px 0",
            borderBottom: i < 5 ? "1px solid var(--border)" : "none"
          }}>
            <div className="skeleton" style={{ width: 30, height: 30, borderRadius: 8, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div className="skeleton" style={{ width: `${40 + (i * 11) % 30}%`, height: 12, borderRadius: 4 }} />
            </div>
            <div className="skeleton" style={{ width: 60, height: 12, borderRadius: 4 }} />
            <div className="skeleton" style={{ width: 70, height: 22, borderRadius: 20 }} />
            <div className="skeleton" style={{ width: 80, height: 13, borderRadius: 4 }} />
          </div>
        ))}
      </div>
    </div>
  );
}
