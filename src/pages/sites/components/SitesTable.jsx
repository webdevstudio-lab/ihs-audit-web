import SiteRow from "./SiteRow.jsx";
import SiteEmpty from "./SiteEmpty.jsx";
import { Loader2 } from "lucide-react";

const HEADERS = [
  { label: "Site", width: "20%" },
  { label: "Zone", width: "10%" },
  { label: "Clients", width: "10%" },
  { label: "Typologie", width: "14%" },
  { label: "Config/Type", width: "10%" },
  { label: "Priorité", width: "10%" },
  { label: "Statut", width: "10%" },
  { label: "Actions", width: "8%" },
];

export default function SitesTable({
  sites,
  loading,
  onView,
  onEdit,
  onDelete,
}) {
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
        <span style={{ fontSize: "13px" }}>Chargement des sites...</span>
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
            {HEADERS.map(({ label, width }) => (
              <th
                key={label}
                style={{
                  padding: "10px 16px",
                  textAlign: "left",
                  fontSize: "10px",
                  fontWeight: 700,
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  width,
                }}
              >
                {label}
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
        {sites.length} site{sites.length > 1 ? "s" : ""}
      </div>
    </div>
  );
}
