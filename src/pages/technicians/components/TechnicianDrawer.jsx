import {
  X,
  Phone,
  MapPin,
  CheckCircle,
  Clock,
  AlertTriangle,
} from "lucide-react";

const ZONES_LABEL = {
  lagune1: "Lagune 1 — Abidjan Est",
  lagune2: "Lagune 2 — Abidjan Ouest",
  south: "Zone Sud",
  east: "Zone Est",
  west: "Zone Ouest",
  center: "Zone Centre",
  north: "Zone Nord",
};

export default function TechnicianDrawer({ tech, onClose }) {
  if (!tech) return null;

  const stats = tech.stats || {};
  const total = stats.totalAudits || 0;
  const completed = stats.completedAudits || 0;
  const inProgress = stats.inProgress || 0;
  const critical = stats.criticalFound || 0;
  const completion = total > 0 ? Math.round((completed / total) * 100) : 0;
  const initials =
    tech.name
      ?.split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "??";

  const PERF = [
    { label: "Total audits", value: total, color: "#06B6D4" },
    { label: "Complétés", value: completed, color: "#4ADE80" },
    { label: "En cours", value: inProgress, color: "#F59E0B" },
    { label: "Critiques", value: critical, color: "#E63329" },
  ];

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 150,
          background: "rgba(0,0,0,0.4)",
        }}
      />

      {/* Drawer */}
      <div
        style={{
          position: "fixed",
          right: 0,
          top: 0,
          paddingTop: "55px",
          bottom: 0,
          width: "360px",
          zIndex: 151,
          background: "var(--bg-card)",
          borderLeft: "1px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-20px 0 60px rgba(0,0,0,0.3)",
          animation: "slideIn 0.25s ease",
          overflowY: "auto",
          overflowX: "hidden",
          boxSizing: "border-box",
        }}
      >
        <style>{`
          @keyframes slideIn {
            from { transform: translateX(100%); }
            to   { transform: translateX(0); }
          }
        `}</style>

        {/* Ligne rouge haut */}
        <div style={{ height: "2px", background: "#E63329", flexShrink: 0 }} />

        {/* ── HEADER ─────────────────────────────────── */}
        <div
          style={{
            padding: "20px",
            borderBottom: "1px solid var(--border)",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "8px",
                  flexShrink: 0,
                  background: "linear-gradient(135deg, #E63329, #b91c1c)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "white",
                }}
              >
                {initials}
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontSize: "15px",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    margin: "0 0 5px",
                  }}
                >
                  {tech.name}
                </h3>
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "#06B6D4",
                    background: "rgba(6,182,212,0.08)",
                    border: "1px solid rgba(6,182,212,0.2)",
                    padding: "2px 8px",
                    borderRadius: "3px",
                  }}
                >
                  {tech.techCode}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--text-muted)",
                display: "flex",
                padding: "4px",
                borderRadius: "4px",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--text-primary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-muted)")
              }
            >
              <X size={18} />
            </button>
          </div>

          {/* Badge statut */}
          <div style={{ marginTop: "12px" }}>
            <span
              style={{
                fontSize: "10px",
                fontWeight: 700,
                padding: "3px 9px",
                borderRadius: "3px",
                textTransform: "uppercase",
                background: tech.isActive
                  ? "rgba(74,222,128,0.1)"
                  : "rgba(245,158,11,0.1)",
                color: tech.isActive ? "#4ADE80" : "#F59E0B",
                border: `1px solid ${
                  tech.isActive
                    ? "rgba(74,222,128,0.2)"
                    : "rgba(245,158,11,0.2)"
                }`,
              }}
            >
              {tech.isActive ? "● Actif" : "○ Inactif"}
            </span>
          </div>
        </div>

        {/* ── INFORMATIONS ───────────────────────────── */}
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <SectionTitle>Informations</SectionTitle>

          <InfoRow
            icon={<Phone size={13} />}
            label="Téléphone"
            value={tech.phone || "—"}
          />
          <InfoRow
            icon={<MapPin size={13} />}
            label="Zone"
            value={ZONES_LABEL[tech.zone] || tech.zone || "Non assigné"}
          />
          <InfoRow
            icon={null}
            label="Créé le"
            value={new Date(tech.createdAt).toLocaleDateString("fr-FR")}
          />
        </div>

        {/* ── PERFORMANCE ────────────────────────────── */}
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <SectionTitle>Performance</SectionTitle>

          {/* Grid 2x2 */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "8px",
              marginBottom: "16px",
            }}
          >
            {PERF.map(({ label, value, color }) => (
              <div
                key={label}
                style={{
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border)",
                  borderRadius: "4px",
                  padding: "10px 12px",
                  minWidth: 0,
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontSize: "22px",
                    fontWeight: 700,
                    color,
                    lineHeight: 1,
                    marginBottom: "3px",
                  }}
                >
                  {value}
                </div>
                <div
                  style={{
                    fontSize: "9px",
                    color: "var(--text-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.8px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Barre progression */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "6px",
              }}
            >
              <span
                style={{ fontSize: "11px", color: "var(--text-secondary)" }}
              >
                Taux de complétion
              </span>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color:
                    completion > 70
                      ? "#4ADE80"
                      : completion > 40
                        ? "#F59E0B"
                        : "#E63329",
                }}
              >
                {completion}%
              </span>
            </div>
            <div
              style={{
                height: "5px",
                background: "var(--bg-elevated)",
                borderRadius: "3px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  borderRadius: "3px",
                  width: `${completion}%`,
                  background:
                    completion > 70
                      ? "#4ADE80"
                      : completion > 40
                        ? "#F59E0B"
                        : "#E63329",
                  transition: "width 1s ease",
                }}
              />
            </div>
          </div>
        </div>

        {/* ── AUDITS RÉCENTS ─────────────────────────── */}
        <div style={{ padding: "16px 20px", flex: 1 }}>
          <SectionTitle>Audits récents</SectionTitle>

          {tech.recentAudits?.length ? (
            tech.recentAudits.map((a, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "9px 0",
                  borderBottom:
                    i < tech.recentAudits.length - 1
                      ? "1px solid var(--border)"
                      : "none",
                }}
              >
                {a.status === "completed" ? (
                  <CheckCircle size={13} color="#4ADE80" />
                ) : a.status === "in_progress" ? (
                  <Clock size={13} color="#F59E0B" />
                ) : (
                  <AlertTriangle size={13} color="#E63329" />
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "var(--text-primary)",
                      fontWeight: 500,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {a.siteName || a.site?.name || "—"}
                  </div>
                  <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>
                    {new Date(a.date || a.createdAt).toLocaleDateString(
                      "fr-FR",
                    )}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: "9px",
                    fontWeight: 600,
                    padding: "2px 6px",
                    borderRadius: "2px",
                    flexShrink: 0,
                    background:
                      a.status === "completed"
                        ? "rgba(74,222,128,0.1)"
                        : "rgba(245,158,11,0.1)",
                    color: a.status === "completed" ? "#4ADE80" : "#F59E0B",
                  }}
                >
                  {a.status === "completed" ? "Complété" : "En cours"}
                </span>
              </div>
            ))
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "32px 0",
                gap: "8px",
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "8px",
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Clock size={16} color="var(--text-muted)" />
              </div>
              <p
                style={{
                  fontSize: "12px",
                  color: "var(--text-muted)",
                  margin: 0,
                  textAlign: "center",
                }}
              >
                Aucun audit récent
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ── Composants utilitaires ──────────────────────────────────

function SectionTitle({ children }) {
  return (
    <p
      style={{
        fontSize: "10px",
        fontWeight: 700,
        color: "var(--text-muted)",
        textTransform: "uppercase",
        letterSpacing: "1.5px",
        margin: "0 0 12px",
      }}
    >
      {children}
    </p>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "8px 0",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <span
        style={{ color: "var(--text-muted)", flexShrink: 0, width: "16px" }}
      >
        {icon}
      </span>
      <span
        style={{
          fontSize: "11px",
          color: "var(--text-muted)",
          width: "72px",
          flexShrink: 0,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: "12px",
          color: "var(--text-primary)",
          fontWeight: 500,
          minWidth: 0,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {value}
      </span>
    </div>
  );
}
