import { useTranslation } from "react-i18next";

export default function DashboardStatusBar({
  isConnected,
  sitesWithGPS,
  sitesWithoutGPS,
  allSites,
  global: g,
}) {
  const { t } = useTranslation();

  const items = [
    { color: "#4ADE80", label: t("dashboard.statusBar.apiConnected") },
    {
      color: isConnected ? "#4ADE80" : "#F59E0B",
      label: isConnected
        ? t("dashboard.statusBar.websocketLive")
        : t("dashboard.statusBar.polling"),
    },
    {
      color: "#F59E0B",
      label: t("dashboard.statusBar.activeTechs", {
        count: g.activeTechniciansCount ?? 0,
      }),
    },
    {
      color: "#06B6D4",
      label: t("dashboard.statusBar.geolocalized", {
        gps: sitesWithGPS?.length ?? 0,
        total: allSites?.length ?? 0,
      }),
    },
    ...(sitesWithoutGPS > 0
      ? [
          {
            color: "#F59E0B",
            label: t("dashboard.statusBar.noGps", { count: sitesWithoutGPS }),
          },
        ]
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
        {t("dashboard.statusBar.footer")}
      </div>
    </div>
  );
}
