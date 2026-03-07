import { useTranslation } from "react-i18next";
import { MapPin } from "lucide-react";

export default function SiteEmpty() {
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
          background: "rgba(6,182,212,0.08)",
          border: "1px solid rgba(6,182,212,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <MapPin size={24} color="#06B6D4" opacity={0.6} />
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
          {t("sites.noSite")}
        </p>
        <p style={{ fontSize: "12px", color: "var(--text-muted)", margin: 0 }}>
          {t("sites.noSiteHint")}
        </p>
      </div>
    </div>
  );
}
