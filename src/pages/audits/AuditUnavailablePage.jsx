import { useNavigate } from "react-router-dom";

export default function AuditUnavailablePage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
        minHeight: "60vh",
        gap: "16px",
        fontFamily: "'Space Grotesk', sans-serif",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          width: "64px",
          height: "64px",
          borderRadius: "50%",
          background: "rgba(245,158,11,0.12)",
          border: "2px solid rgba(245,158,11,0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "28px",
        }}
      >
        ⏳
      </div>

      <div style={{ textAlign: "center", maxWidth: "360px" }}>
        <div
          style={{
            fontSize: "18px",
            fontWeight: 700,
            color: "var(--text-primary)",
            marginBottom: "8px",
          }}
        >
          Rapport non disponible
        </div>
        <div
          style={{
            fontSize: "13px",
            color: "var(--text-secondary)",
            lineHeight: 1.6,
          }}
        >
          Le rapport de ce site n'a pas encore été soumis. Il sera accessible
          une fois que le technicien aura finalisé et soumis l'audit.
        </div>
      </div>

      <button
        onClick={() => navigate(-1)}
        style={{
          marginTop: "8px",
          padding: "9px 20px",
          background: "transparent",
          border: "1px solid var(--border)",
          borderRadius: "4px",
          color: "var(--text-secondary)",
          fontSize: "12px",
          fontWeight: 600,
          cursor: "pointer",
          fontFamily: "'Space Grotesk', sans-serif",
          transition: "all 0.15s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "#E63329";
          e.currentTarget.style.color = "#E63329";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "var(--border)";
          e.currentTarget.style.color = "var(--text-secondary)";
        }}
      >
        ← Retour
      </button>
    </div>
  );
}
