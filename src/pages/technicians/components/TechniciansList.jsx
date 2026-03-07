import { useTranslation } from "react-i18next";
import TechnicianRow from "./TechnicianRow.jsx";
import TechnicianEmpty from "./TechnicianEmpty.jsx";
import { Loader2 } from "lucide-react";

export default function TechniciansList({
  techs,
  loading,
  onView,
  onToggle,
  onEdit,
  onCode,
}) {
  const { t } = useTranslation();

  const HEADERS = [
    { key: "technician", width: "24%" },
    { key: "code", width: "10%" },
    { key: "phone", width: "13%" },
    { key: "zone", width: "14%" },
    { key: "audits", width: "8%", center: true },
    { key: "status", width: "11%" },
    { key: "actions", width: "14%" },
  ];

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
        <span style={{ fontSize: "13px" }}>{t("technicians.loading")}</span>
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
            {HEADERS.map(({ key, width, center }) => (
              <th
                key={key}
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
                {t(`technicians.table.${key}`)}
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
      <div
        style={{
          padding: "10px 16px",
          borderTop: "1px solid var(--border)",
          fontSize: "11px",
          color: "var(--text-muted)",
          background: "var(--bg-elevated)",
        }}
      >
        {t("technicians.count", { count: techs.length })}
      </div>
    </div>
  );
}
