// src/pages/audits/components/tabs/AuditHistoryTab.jsx
function fmt(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AuditHistoryTab({ audit }) {
  const events = [
    {
      label: "Audit créé",
      date: audit.createdAt,
      color: "#6B7280",
      icon: "○",
      show: true,
    },
    {
      label: "Visite terrain",
      date: audit.visitDate,
      color: "#F59E0B",
      icon: "⟳",
      show: !!audit.visitDate,
    },
    {
      label: "Audit soumis",
      date: audit.submittedAt,
      color: "#A78BFA",
      icon: "📋",
      show: !!audit.submittedAt,
    },
    {
      label: "Audit validé",
      date: audit.validatedAt,
      color: "#4ADE80",
      icon: "✓",
      show: !!audit.validatedAt,
    },
    {
      label: "Réouvert",
      date: audit.reopenedAt,
      color: "#F59E0B",
      icon: "🔄",
      show: !!audit.isReopened,
    },
    {
      label: "Dernière mise à jour",
      date: audit.updatedAt,
      color: "#6B7280",
      icon: "↻",
      show: true,
    },
  ].filter((e) => e.show);

  return (
    <div style={{ maxWidth: "700px" }}>
      <div
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "6px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "11px 16px",
            background: "var(--bg-elevated)",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span>🕐</span>
          <span
            style={{
              fontSize: "10px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "1px",
              color: "var(--text-secondary)",
            }}
          >
            Chronologie complète
          </span>
        </div>
        <div style={{ padding: "16px" }}>
          {events.map(({ label, date, color, icon }, i) => (
            <div
              key={label}
              style={{
                display: "flex",
                gap: "14px",
                paddingBottom: i < events.length - 1 ? "18px" : 0,
                position: "relative",
              }}
            >
              {i < events.length - 1 && (
                <div
                  style={{
                    position: "absolute",
                    left: "9px",
                    top: "22px",
                    bottom: 0,
                    width: "1px",
                    background: "var(--border)",
                  }}
                />
              )}
              <div
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background: `${color}20`,
                  border: `2px solid ${color}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontSize: "9px",
                }}
              >
                {icon}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                  }}
                >
                  {label}
                </div>
                <div
                  style={{
                    fontSize: "10px",
                    color: "var(--text-muted)",
                    marginTop: "2px",
                  }}
                >
                  {fmt(date)}
                </div>
                {label === "Réouvert" && audit.reopenReason && (
                  <div
                    style={{
                      fontSize: "10px",
                      color: "#F59E0B",
                      marginTop: "4px",
                      padding: "4px 8px",
                      background: "rgba(245,158,11,0.08)",
                      borderRadius: "3px",
                    }}
                  >
                    Motif : {audit.reopenReason}
                  </div>
                )}
                {label === "Audit validé" && audit.validatedBy?.name && (
                  <div
                    style={{
                      fontSize: "10px",
                      color: "#4ADE80",
                      marginTop: "2px",
                    }}
                  >
                    par {audit.validatedBy.name}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {audit.previousAudit && (
        <div
          style={{
            marginTop: "14px",
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "6px",
            padding: "12px 16px",
          }}
        >
          <div
            style={{
              fontSize: "9px",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.8px",
              marginBottom: "4px",
            }}
          >
            Audit précédent
          </div>
          <div style={{ fontSize: "11px", color: "var(--text-secondary)" }}>
            ID : {String(audit.previousAudit)}
          </div>
        </div>
      )}
    </div>
  );
}
