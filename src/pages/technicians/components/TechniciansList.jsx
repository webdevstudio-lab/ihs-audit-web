import TechnicianRow from "./TechnicianRow.jsx";
import TechnicianEmpty from "./TechnicianEmpty.jsx";
import { Loader2 } from "lucide-react";

const HEADERS = [
  { label: "Technicien", width: "24%" },
  { label: "Code", width: "10%" },
  { label: "Téléphone", width: "13%" },
  { label: "Zone", width: "14%" },
  { label: "Audits", width: "8%", center: true },
  { label: "Statut", width: "11%" },
  { label: "Actions", width: "14%" },
];

export default function TechniciansList({
  techs,
  loading,
  onView,
  onToggle,
  onEdit,
  onCode,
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
        <span style={{ fontSize: "13px" }}>Chargement des techniciens...</span>
        <style>{`@keyframes spin { to { transform:rotate(360deg); } }`}</style>
      </div>
    );

  if (!techs?.length) return <TechnicianEmpty />;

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
            {HEADERS.map(({ label, width, center }) => (
              <th
                key={label}
                style={{
                  padding: "10px 16px",
                  textAlign: center ? "center" : "left",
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
          {techs.map((tech) => (
            <TechnicianRow
              key={tech._id}
              tech={tech}
              onView={onView}
              onToggle={onToggle}
              onEdit={onEdit}
              onCode={onCode}
            />
          ))}
        </tbody>
      </table>

      {/* Footer total */}
      <div
        style={{
          padding: "10px 16px",
          borderTop: "1px solid var(--border)",
          fontSize: "11px",
          color: "var(--text-muted)",
          background: "var(--bg-elevated)",
        }}
      >
        {techs.length} technicien{techs.length > 1 ? "s" : ""}
      </div>
    </div>
  );
}
