import { useTranslation } from "react-i18next";

export default function DashboardSidebar({ dashData, allSites, sitesWithGPS }) {
  const { t } = useTranslation();
  const g = dashData?.global || {};

  const MINI_KPIS = [
    {
      val: g.progressPercent != null ? `${g.progressPercent}%` : "—",
      key: "progress",
      color: "#4ADE80",
    },
    { val: g.criticalSites ?? "—", key: "critical", color: "#E63329" },
    { val: g.activeTechniciansCount ?? "—", key: "teams", color: "#06B6D4" },
    { val: g.completedAudits ?? "—", key: "completed", color: "#F59E0B" },
  ];

  const CRIT_CFG = {
    critical: { color: "#E63329" },
    high: { color: "#F59E0B" },
    normal: { color: "#4ADE80" },
    excellent: { color: "#06B6D4" },
  };

  return (
    <div
      style={{
        background: "var(--bg-card)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "2px",
          height: "100%",
          background: "linear-gradient(180deg, #E63329 0%, transparent 40%)",
        }}
      />

      {/* Mini KPIs */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "7px",
          padding: "12px 14px",
          borderBottom: "1px solid var(--border)",
          flexShrink: 0,
        }}
      >
        {MINI_KPIS.map(({ val, key, color }) => (
          <div
            key={key}
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              borderRadius: "4px",
              padding: "9px",
            }}
          >
            <div
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "18px",
                fontWeight: 700,
                color,
                lineHeight: 1,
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
                letterSpacing: "0.8px",
              }}
            >
              {t(`dashboard.sidebar.${key}`)}
            </div>
          </div>
        ))}
      </div>

      {/* Avancement zones */}
      <div
        style={{
          padding: "12px 14px",
          borderBottom: "1px solid var(--border)",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            fontSize: "9px",
            fontWeight: 700,
            color: "var(--text-muted)",
            textTransform: "uppercase",
            letterSpacing: "2px",
            marginBottom: "10px",
          }}
        >
          {t("dashboard.sidebar.zoneProgress")}
        </div>
        {(dashData?.zones || [])
          .filter((z) => z.total > 0)
          .sort((a, b) => b.progress - a.progress)
          .map((z) => (
            <div key={z.zone} style={{ marginBottom: "8px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "3px",
                }}
              >
                <span
                  style={{ fontSize: "10px", color: "var(--text-secondary)" }}
                >
                  {t(`sites.zones.${z.zone}Short`, {
                    defaultValue: t(`sites.zones.${z.zone}`, {
                      defaultValue: z.zone,
                    }),
                  })}
                </span>
                <div
                  style={{ display: "flex", gap: "6px", alignItems: "center" }}
                >
                  {z.critical > 0 && (
                    <span
                      style={{
                        fontSize: "9px",
                        color: "#E63329",
                        fontWeight: 700,
                      }}
                    >
                      {z.critical}⚠
                    </span>
                  )}
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 700,
                      color:
                        z.progress > 70
                          ? "#4ADE80"
                          : z.progress > 40
                            ? "#F59E0B"
                            : "#E63329",
                    }}
                  >
                    {z.progress}%
                  </span>
                </div>
              </div>
              <div
                style={{
                  height: "3px",
                  background: "var(--bg-elevated)",
                  borderRadius: "2px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    borderRadius: "2px",
                    width: `${z.progress}%`,
                    background:
                      z.progress > 70
                        ? "#4ADE80"
                        : z.progress > 40
                          ? "#F59E0B"
                          : "#E63329",
                    transition: "width 1.5s ease",
                  }}
                />
              </div>
            </div>
          ))}
      </div>

      {/* Matrice criticité */}
      <div style={{ padding: "12px 14px" }}>
        <div
          style={{
            fontSize: "9px",
            fontWeight: 700,
            color: "var(--text-muted)",
            textTransform: "uppercase",
            letterSpacing: "2px",
            marginBottom: "10px",
          }}
        >
          {t("dashboard.sidebar.criticalityMatrix")}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "6px",
          }}
        >
          {(dashData?.criticality || [])
            .filter((c) => CRIT_CFG[c.level])
            .map((c) => {
              const cfg = CRIT_CFG[c.level];
              return (
                <div
                  key={c.level}
                  style={{
                    background: "var(--bg-elevated)",
                    border: "1px solid var(--border)",
                    borderTop: `2px solid ${cfg.color}`,
                    borderRadius: "3px",
                    padding: "10px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "22px",
                      fontWeight: 700,
                      color: cfg.color,
                      lineHeight: 1,
                    }}
                  >
                    {c.count}
                  </div>
                  <div
                    style={{
                      fontSize: "9px",
                      color: "var(--text-muted)",
                      textTransform: "uppercase",
                      letterSpacing: "0.8px",
                      marginTop: "3px",
                    }}
                  >
                    {t(`dashboard.sidebar.criticality.${c.level}`)}
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
