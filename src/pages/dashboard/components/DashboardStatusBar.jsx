export default function DashboardStatusBar({
  isConnected,
  sitesWithGPS,
  sitesWithoutGPS,
  allSites,
  global: g,
}) {
  const items = [
    { color: "#4ADE80", label: "API connectée" },
    {
      color: isConnected ? "#4ADE80" : "#F59E0B",
      label: isConnected ? "WebSocket live" : "Polling 30s",
    },
    {
      color: "#F59E0B",
      label: `${g.activeTechniciansCount ?? 0} techniciens actifs`,
    },
    {
      color: "#06B6D4",
      label: `${sitesWithGPS?.length ?? 0}/${allSites?.length ?? 0} sites géolocalisés`,
    },
    ...(sitesWithoutGPS > 0
      ? [{ color: "#F59E0B", label: `${sitesWithoutGPS} sans GPS` }]
      : []),
  ];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "0 16px",
        gap: "20px",
        height: "26px",
        background: "var(--bg-card)",
        borderTop: "1px solid var(--border)",
        fontSize: "10px",
        color: "var(--text-muted)",
      }}
    >
      {items.map(({ color, label }) => (
        <div
          key={label}
          style={{ display: "flex", alignItems: "center", gap: "5px" }}
        >
          <div
            style={{
              width: "5px",
              height: "5px",
              borderRadius: "50%",
              background: color,
            }}
          />
          {label}
        </div>
      ))}
      <div
        style={{
          marginLeft: "auto",
          fontSize: "8px",
          letterSpacing: "1px",
          color: "var(--text-muted)",
        }}
      >
        IPT POWERTECH GROUP · AUDIT INTELLIGENCE PLATFORM · v2.1.0
      </div>
    </div>
  );
}
