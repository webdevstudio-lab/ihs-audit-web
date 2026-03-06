export default function StatsKpis({ global, isDark, border }) {
  const textP = isDark ? "#F0F6FF" : "#1F2937";
  const textS = isDark ? "#8BA3BE" : "#6B7280";

  const kpis = [
    { label: "Total sites", value: global.totalSites, color: textP },
    { label: "Audités", value: global.completedAudits, color: "#4ADE80" },
    { label: "En cours", value: global.inProgressAudits, color: "#F59E0B" },
    { label: "Critiques", value: global.criticalSites, color: "#E63329" },
    {
      label: "Progression",
      value:
        global.progressPercent != null ? `${global.progressPercent}%` : null,
      color: "#06B6D4",
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        marginTop: "16px",
        paddingTop: "14px",
        borderTop: `1px solid ${border}`,
      }}
    >
      {kpis.map(({ label, value, color }) => (
        <div key={label}>
          <div style={{ fontSize: "9px", color: textS, marginBottom: "2px" }}>
            {label}
          </div>
          <div
            style={{ fontSize: "20px", fontWeight: 700, color, lineHeight: 1 }}
          >
            {value ?? "—"}
          </div>
        </div>
      ))}
    </div>
  );
}
