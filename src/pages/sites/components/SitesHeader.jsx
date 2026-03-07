import { useTranslation } from "react-i18next";
import { Plus, MapPin } from "lucide-react";

export default function SitesHeader({ onCreateClick, view, onViewChange }) {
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
            background: "rgba(6,182,212,0.1)",
            border: "1px solid rgba(6,182,212,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MapPin size={18} color="#06B6D4" />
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
            {t("sites.title")}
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
            {t("sites.subtitle")}
          </p>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div
          style={{
            display: "flex",
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
            borderRadius: "4px",
            overflow: "hidden",
          }}
        >
          {["table", "grid"].map((v) => (
            <button
              key={v}
              onClick={() => onViewChange(v)}
              style={{
                padding: "7px 14px",
                border: "none",
                cursor: "pointer",
                fontSize: "11px",
                fontWeight: 500,
                transition: "all 0.15s",
                background: view === v ? "#E63329" : "transparent",
                color: view === v ? "white" : "var(--text-muted)",
                fontFamily: "'Space Grotesk',sans-serif",
              }}
            >
              {t(`sites.view${v.charAt(0).toUpperCase() + v.slice(1)}`)}
            </button>
          ))}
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
            fontFamily: "'Space Grotesk',sans-serif",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "#CC2D23")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "#E63329")}
        >
          <Plus size={15} /> {t("sites.newSite")}
        </button>
      </div>
    </div>
  );
}
