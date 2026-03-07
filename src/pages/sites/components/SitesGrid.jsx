import { useTranslation } from "react-i18next";
import SiteCard from "./SiteCard.jsx";
import SiteEmpty from "./SiteEmpty.jsx";
import { Loader2 } from "lucide-react";

export default function SitesGrid({
  sites,
  loading,
  onView,
  onEdit,
  onDelete,
}) {
  const { t } = useTranslation();

  if (loading)
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px",
          color: "var(--text-muted)",
          gap: "10px",
        }}
      >
        <Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} />
        <span style={{ fontSize: "13px" }}>{t("sites.loadingShort")}</span>
        <style>{`@keyframes spin { to { transform:rotate(360deg); } }`}</style>
      </div>
    );

  if (!sites?.length) return <SiteEmpty />;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: "14px",
      }}
    >
      {sites.map((site) => (
        <SiteCard
          key={site._id}
          site={site}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
