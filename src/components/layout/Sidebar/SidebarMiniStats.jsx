import { useTranslation } from "react-i18next";

export default function SidebarMiniStats({ stats }) {
  const { t } = useTranslation();

  const items = [
    {
      val: stats?.progressPercent != null ? `${stats.progressPercent}%` : "—",
      label: t("sidebar.stats.progress"),
      color: "var(--brand-green)",
    },
    {
      val: stats?.criticalSites ?? "—",
      label: t("sidebar.stats.critical"),
      color: "var(--brand-red)",
    },
    {
      val: "18",
      label: t("sidebar.stats.teams"),
      color: "var(--brand-cyan)",
    },
    {
      val: stats?.completedAudits ?? "—",
      label: t("sidebar.stats.completed"),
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
