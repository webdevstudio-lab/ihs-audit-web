import { useTranslation } from "react-i18next";
import { Plus, Users } from "lucide-react";

export default function TechniciansHeader({ onCreateClick }) {
  const { t } = useTranslation();
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "24px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "6px",
            background: "rgba(230,51,41,0.1)",
            border: "1px solid rgba(230,51,41,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Users size={18} color="#E63329" />
        </div>
        <div>
          <h1
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: "20px",
              fontWeight: 700,
              color: "var(--text-primary)",
              margin: 0,
            }}
          >
            {t("technicians.title")}
          </h1>
          <p
            style={{
              fontSize: "11px",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              margin: 0,
            }}
          >
            {t("technicians.subtitle")}
          </p>
        </div>
      </div>
      <button
        onClick={onCreateClick}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "9px 18px",
          background: "#E63329",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "12px",
          fontWeight: 600,
          color: "white",
          letterSpacing: "0.3px",
          transition: "all 0.2s",
          fontFamily: "'Space Grotesk',sans-serif",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#CC2D23")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "#E63329")}
      >
        <Plus size={15} />
        {t("technicians.newTech")}
      </button>
    </div>
  );
}
