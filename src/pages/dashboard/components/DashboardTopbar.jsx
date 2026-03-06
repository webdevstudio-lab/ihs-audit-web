const ZONE_LABELS = {
  lagune1: "Lagune 1",
  lagune2: "Lagune 2",
  south: "Zone Sud",
  east: "Zone Est",
  west: "Zone Ouest",
  center: "Zone Centre",
  north: "Zone Nord",
};

export default function DashboardSidebar({ dashData, allSites, sitesWithGPS }) {
  const g = dashData?.global || {};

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
      {/* Ligne rouge gauche */}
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
        {[
          {
            val: g.progressPercent != null ? `${g.progressPercent}%` : "—",
            label: "Avancement",
            color: "#4ADE80",
          },
          { val: g.criticalSites ?? "—", label: "Critiques", color: "#E63329" },
          {
            val: g.activeTechniciansCount ?? "—",
            label: "Équipes",
            color: "#06B6D4",
          },
          {
            val: g.completedAudits ?? "—",
            label: "Complétés",
            color: "#F59E0B",
          },
        ].map(({ val, label, color }) => (
          <div
            key={label}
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
              {label}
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
          Avancement zones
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
                  {ZONE_LABELS[z.zone] || z.zone}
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
          Matrice Criticité
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "6px",
          }}
        >
          {(dashData?.criticality || [])
            .filter((c) =>
              ["critical", "high", "normal", "excellent"].includes(c.level),
            )
            .map((c) => {
              const CFG = {
                critical: { color: "#E63329", label: "Critique" },
                high: { color: "#F59E0B", label: "Élevé" },
                normal: { color: "#4ADE80", label: "Normal" },
                excellent: { color: "#06B6D4", label: "Excellent" },
              }[c.level];
              if (!CFG) return null;
              return (
                <div
                  key={c.level}
                  style={{
                    background: "var(--bg-elevated)",
                    border: "1px solid var(--border)",
                    borderTop: `2px solid ${CFG.color}`,
                    borderRadius: "3px",
                    padding: "10px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "22px",
                      fontWeight: 700,
                      color: CFG.color,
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
                    {CFG.label}
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
