export default function SidebarMiniStats({ stats }) {
  const items = [
    {
      val: stats?.progressPercent != null ? `${stats.progressPercent}%` : "—",
      label: "Avancement",
      color: "var(--brand-green)",
    },
    {
      val: stats?.criticalSites ?? "—",
      label: "Critiques",
      color: "var(--brand-red)",
    },
    { val: "18", label: "Équipes", color: "var(--brand-cyan)" },
    {
      val: stats?.completedAudits ?? "—",
      label: "Complétés",
      color: "#F59E0B",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "8px",
        padding: "12px 10px",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {items.map(({ val, label, color }) => (
        <div
          key={label}
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
            borderRadius: "3px",
            padding: "10px",
          }}
        >
          <div
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: "20px",
              fontWeight: 700,
              lineHeight: 1,
              color,
              marginBottom: "3px",
            }}
          >
            {val}
          </div>
          <div
            style={{
              fontSize: "9px",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
