import { CheckCircle, Clock, AlertTriangle, Play } from "lucide-react";

const STATUS_CONFIG = {
  validated: {
    icon: <CheckCircle size={12} />,
    color: "#4ADE80",
    label: "Validé",
  },
  submitted: { icon: <Clock size={12} />, color: "#A78BFA", label: "Soumis" },
  in_progress: {
    icon: <Play size={12} />,
    color: "#F59E0B",
    label: "En cours",
  },
  draft: { icon: <Clock size={12} />, color: "#6B7280", label: "Brouillon" },
};

function timeAgo(date) {
  const diff = Math.floor((Date.now() - new Date(date)) / 1000);
  if (diff < 60) return `${diff}s`;
  if (diff < 3600) return `${Math.floor(diff / 60)}min`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  return `${Math.floor(diff / 86400)}j`;
}

export default function DashboardActivity({ data }) {
  const activities = data || [];

  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "6px",
        padding: "16px",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <p
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "12px",
          fontWeight: 700,
          color: "var(--text-primary)",
          margin: "0 0 12px",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          flexShrink: 0,
        }}
      >
        Activité terrain
      </p>

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "1px",
        }}
      >
        {activities.length === 0 ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flex: 1,
              color: "var(--text-muted)",
              fontSize: "12px",
            }}
          >
            Aucune activité récente
          </div>
        ) : (
          activities.map((a, i) => {
            const cfg = STATUS_CONFIG[a.status] || STATUS_CONFIG.draft;
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "7px 8px",
                  borderRadius: "4px",
                  transition: "background 0.15s",
                  cursor: "default",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "var(--bg-elevated)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                {/* Icône statut */}
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    flexShrink: 0,
                    background: `${cfg.color}18`,
                    border: `1px solid ${cfg.color}33`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: cfg.color,
                  }}
                >
                  {cfg.icon}
                </div>

                {/* Contenu */}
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
                    {a.site?.name || "—"}
                  </div>
                  <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>
                    {a.technician?.name || "—"} · {a.site?.zone || ""}
                  </div>
                </div>

                {/* Score + temps */}
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  {a.globalScore != null && (
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        color:
                          a.globalScore > 70
                            ? "#4ADE80"
                            : a.globalScore > 40
                              ? "#F59E0B"
                              : "#E63329",
                      }}
                    >
                      {a.globalScore}
                    </div>
                  )}
                  <div style={{ fontSize: "9px", color: "var(--text-muted)" }}>
                    {timeAgo(a.updatedAt)}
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
