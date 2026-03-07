import { useTranslation } from "react-i18next";
import SiteRow from "./SiteRow.jsx";
import SiteEmpty from "./SiteEmpty.jsx";
import { Loader2 } from "lucide-react";

const HEADER_KEYS = [
  "site",
  "zone",
  "clients",
  "typology",
  "configType",
  "priority",
  "status",
  "actions",
];
const HEADER_WIDTHS = ["20%", "10%", "10%", "14%", "10%", "10%", "10%", "8%"];

export default function SitesTable({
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
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "6px",
        }}
      >
        <Loader2 size={18} style={{ animation: "spin 1s linear infinite" }} />
        <span style={{ fontSize: "13px" }}>{t("sites.loading")}</span>
        <style>{`@keyframes spin { to { transform:rotate(360deg); } }`}</style>
      </div>
    );

  if (!sites?.length) return <SiteEmpty />;

  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "6px",
        overflow: "hidden",
      }}
    >
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr
            style={{
              background: "var(--bg-elevated)",
              borderBottom: "1px solid var(--border)",
            }}
          >
            {HEADER_KEYS.map((key, i) => (
              <th
                key={key}
                style={{
                  padding: "10px 16px",
                  textAlign: "left",
                  fontSize: "10px",
                  fontWeight: 700,
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  width: HEADER_WIDTHS[i],
                }}
              >
                {t(`sites.table.${key}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sites.map((site) => (
            <SiteRow
              key={site._id}
              site={site}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
      <div
        style={{
          padding: "10px 16px",
          borderTop: "1px solid var(--border)",
          fontSize: "11px",
          color: "var(--text-muted)",
          background: "var(--bg-elevated)",
        }}
      >
        {t("sites.count", { count: sites.length })}
      </div>
    </div>
  );
}
