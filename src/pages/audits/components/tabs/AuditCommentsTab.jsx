// src/pages/audits/components/tabs/AuditCommentsTab.jsx
const SECTIONS = [
  {
    key: "general",
    label: "Observations générales",
    icon: "📝",
    urgent: false,
  },
  { key: "generator", label: "Groupe électrogène", icon: "⚡", urgent: false },
  { key: "rectifier", label: "Redresseur", icon: "🔌", urgent: false },
  { key: "battery", label: "Batteries", icon: "🔋", urgent: false },
  { key: "solar", label: "Solaire", icon: "☀️", urgent: false },
  { key: "earthing", label: "Mise à la terre", icon: "🌍", urgent: false },
  { key: "fuelTank", label: "Tank carburant", icon: "🛢️", urgent: false },
  { key: "access", label: "Accès site", icon: "🚪", urgent: false },
  { key: "urgent", label: "Signalement urgent", icon: "🚨", urgent: true },
];

export default function AuditCommentsTab({ audit }) {
  const hasComments = SECTIONS.some(({ key }) => audit.comments?.[key]);
  if (!hasComments)
    return (
      <div
        style={{
          textAlign: "center",
          padding: "64px",
          color: "var(--text-muted)",
          fontSize: "12px",
        }}
      >
        <div style={{ fontSize: "32px", marginBottom: "12px", opacity: 0.3 }}>
          💬
        </div>
        Aucun commentaire pour cet audit
      </div>
    );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        maxWidth: "800px",
      }}
    >
      {SECTIONS.map(({ key, label, icon, urgent }) => {
        const txt = audit.comments?.[key];
        if (!txt) return null;
        return (
          <div
            key={key}
            style={{
              background: "var(--bg-card)",
              border: `1px solid ${urgent ? "rgba(230,51,41,0.3)" : "var(--border)"}`,
              borderLeft: `3px solid ${urgent ? "#E63329" : "var(--border)"}`,
              borderRadius: "6px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 16px",
                background: urgent
                  ? "rgba(230,51,41,0.05)"
                  : "var(--bg-elevated)",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span style={{ fontSize: "13px" }}>{icon}</span>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.8px",
                    color: urgent ? "#E63329" : "var(--text-secondary)",
                  }}
                >
                  {label}
                </span>
              </div>
              {urgent && (
                <span
                  style={{
                    fontSize: "9px",
                    fontWeight: 700,
                    color: "#E63329",
                    background: "rgba(230,51,41,0.1)",
                    padding: "2px 8px",
                    borderRadius: "2px",
                    border: "1px solid rgba(230,51,41,0.3)",
                  }}
                >
                  URGENT
                </span>
              )}
            </div>
            <div
              style={{
                padding: "14px 16px",
                fontSize: "12px",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
              }}
            >
              {txt}
            </div>
          </div>
        );
      })}
    </div>
  );
}
