import { useTranslation } from "react-i18next";
import { Users } from "lucide-react";

export default function TechnicianEmpty() {
  const { t } = useTranslation();
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 20px",
        gap: "16px",
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "6px",
      }}
    >
      <div
        style={{
          width: "56px",
          height: "56px",
          borderRadius: "12px",
          background: "rgba(230,51,41,0.08)",
          border: "1px solid rgba(230,51,41,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Users size={24} color="#E63329" opacity={0.6} />
      </div>
      <div style={{ textAlign: "center" }}>
        <p
          style={{
            fontSize: "14px",
            fontWeight: 600,
            color: "var(--text-primary)",
            margin: "0 0 4px",
          }}
        >
          {t("technicians.noTech")}
        </p>
        <p style={{ fontSize: "12px", color: "var(--text-muted)", margin: 0 }}>
          {t("technicians.noTechHint")}
        </p>
      </div>
    </div>
  );
}
