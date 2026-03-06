import { useRef, useEffect } from "react";

const CLIENT_COLORS = {
  MTN: "#FFCC00",
  Orange: "#FF7800",
  Moov: "#06B6D4",
};

const STATUS_CFG = {
  pending: { color: "#6B7280", label: "En attente", icon: "◌" },
  in_progress: { color: "#F59E0B", label: "En cours", icon: "⟳" },
  completed: { color: "#4ADE80", label: "Audité", icon: "✓" },
  critical: { color: "#E63329", label: "Critique", icon: "⚠" },
  submitted: { color: "#A78BFA", label: "Soumis", icon: "📋" },
  validated: { color: "#4ADE80", label: "Validé", icon: "✓" },
  draft: { color: "#6B7280", label: "Brouillon", icon: "…" },
};

const ZONE_LABELS = {
  lagune1: "Grand Abidjan",
  lagune2: "Lagune 2",
  south: "Zone Sud",
  east: "Zone Est",
  west: "Zone Ouest",
  center: "Zone Centre",
  north: "Zone Nord",
};

function timeAgo(date) {
  const diff = Math.floor((Date.now() - new Date(date)) / 1000);
  if (diff < 60) return `${diff}s`;
  if (diff < 3600) return `${Math.floor(diff / 60)}min`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  return `${Math.floor(diff / 86400)}j`;
}

// ── Progress ring SVG ────────────────────────────────────
function ProgressRing({ pct = 0, size = 64, stroke = 5, color = "#E63329" }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ flexShrink: 0 }}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="square"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dashoffset 1s ease" }}
      />
    </svg>
  );
}

export default function DashboardRightPanel({
  dashData,
  activityData,
  isConnected,
}) {
  const g = dashData?.global || {};
  const pct = g.progressPercent ?? 0;
  const zones = dashData?.zones || [];
  const crit = dashData?.criticality || [];

  const CRIT_CFG = {
    critical: { color: "#E63329", label: "Critique" },
    high: { color: "#F59E0B", label: "Élevé" },
    normal: { color: "#4ADE80", label: "Normal" },
    excellent: { color: "#06B6D4", label: "Excellent" },
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
        background: "var(--bg-card)",
      }}
    >
      {/* ── 1. AVANCEMENT GLOBAL ──────────────────────── */}
      <div
        style={{
          padding: "14px 16px",
          borderBottom: "1px solid var(--border)",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          <span
            style={{
              fontSize: "9px",
              fontWeight: 700,
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "2px",
            }}
          >
            Avancement Global
          </span>
          <span
            style={{
              fontSize: "9px",
              color: "#E63329",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Détails →
          </span>
        </div>

        {/* Ring + chiffres */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            marginBottom: "14px",
          }}
        >
          <ProgressRing pct={pct} size={62} stroke={5} color="#E63329" />
          <div>
            <div
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "28px",
                fontWeight: 700,
                color: "var(--text-primary)",
                lineHeight: 1,
              }}
            >
              {pct}%
            </div>
            <div
              style={{
                fontSize: "10px",
                color: "var(--text-muted)",
                marginTop: "3px",
              }}
            >
              {g.completedAudits ?? 0} / {g.totalSites ?? 0} sites complétés
            </div>
            <div
              style={{
                fontSize: "10px",
                color: "#4ADE80",
                marginTop: "4px",
                fontWeight: 600,
              }}
            >
              ↑ +{g.weeklyCompleted ?? 0} cette semaine
            </div>
          </div>
        </div>

        {/* Barres zones */}
        {zones
          .filter((z) => z.total > 0)
          .sort((a, b) => b.progress - a.progress)
          .map((z) => (
            <div key={z.zone} style={{ marginBottom: "7px" }}>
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

      {/* ── 2. MATRICE CRITICITÉ ──────────────────────── */}
      <div
        style={{
          padding: "12px 16px",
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
          Matrice Criticité IA
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "7px",
          }}
        >
          {crit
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
                    {cfg.label}
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* ── 3. FLUX TERRAIN LIVE ──────────────────────── */}
      <div
        style={{
          padding: "10px 16px 6px",
          flexShrink: 0,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontSize: "9px",
            fontWeight: 700,
            color: "var(--text-muted)",
            textTransform: "uppercase",
            letterSpacing: "2px",
          }}
        >
          Flux Terrain Live
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                background: isConnected ? "#4ADE80" : "#F59E0B",
                boxShadow: isConnected ? "0 0 6px #4ADE80" : "none",
                animation: isConnected
                  ? "pulseDot 2s ease-in-out infinite"
                  : "none",
              }}
            />
            <span style={{ fontSize: "9px", color: "var(--text-muted)" }}>
              {isConnected ? "temps réel" : "polling"}
            </span>
          </div>
          <span
            style={{
              fontSize: "9px",
              color: "#E63329",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Tout voir →
          </span>
        </div>
      </div>

      {/* Feed items — scroll */}
      <div style={{ flex: 1, overflowY: "auto", scrollbarWidth: "none" }}>
        <style>{`
          @keyframes pulseDot { 0%,100%{opacity:1} 50%{opacity:0.5} }
          @keyframes slideInRight { from{opacity:0;transform:translateX(8px)} to{opacity:1;transform:translateX(0)} }
        `}</style>

        {(activityData || []).length === 0 ? (
          <div
            style={{
              padding: "24px 16px",
              fontSize: "11px",
              color: "var(--text-muted)",
              textAlign: "center",
            }}
          >
            Aucune activité récente
          </div>
        ) : (
          (activityData || []).map((a, i) => {
            const cfg = STATUS_CFG[a.status] || STATUS_CFG.pending;
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "9px",
                  padding: "9px 14px",
                  borderBottom: "1px solid var(--border)",
                  transition: "background 0.15s",
                  animation: "slideInRight 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "var(--bg-elevated)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                <div
                  style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "3px",
                    flexShrink: 0,
                    background: `${cfg.color}15`,
                    border: `1px solid ${cfg.color}30`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "11px",
                    color: cfg.color,
                  }}
                >
                  {cfg.icon}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: "11px",
                      fontWeight: 600,
                      color: "var(--text-primary)",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {a.technician?.name || "—"}
                  </div>
                  <div
                    style={{
                      fontSize: "10px",
                      color: "var(--text-muted)",
                      marginTop: "1px",
                    }}
                  >
                    {a.site?.code} · {a.site?.city}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      marginTop: "3px",
                      flexWrap: "wrap",
                    }}
                  >
                    <span
                      style={{ fontSize: "9px", color: "var(--text-muted)" }}
                    >
                      {timeAgo(a.updatedAt)}
                    </span>
                    <span
                      style={{
                        fontSize: "8px",
                        fontWeight: 700,
                        padding: "1px 5px",
                        borderRadius: "2px",
                        textTransform: "uppercase",
                        background: `${cfg.color}15`,
                        color: cfg.color,
                        border: `1px solid ${cfg.color}30`,
                      }}
                    >
                      {cfg.label}
                    </span>
                    {a.globalScore != null && (
                      <span
                        style={{
                          fontSize: "9px",
                          fontWeight: 700,
                          color:
                            a.globalScore > 70
                              ? "#4ADE80"
                              : a.globalScore > 40
                                ? "#F59E0B"
                                : "#E63329",
                        }}
                      >
                        {a.globalScore}pts
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
