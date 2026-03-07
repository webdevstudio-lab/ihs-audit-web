import { useTranslation } from "react-i18next";
import { Eye, ToggleLeft, ToggleRight, KeyRound, Edit2 } from "lucide-react";

export default function TechnicianRow({
  tech,
  onView,
  onToggle,
  onEdit,
  onCode,
}) {
  const { t } = useTranslation();
  const isActive = tech.isActive;
  const initials =
    tech.name
      ?.split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "??";

  return (
    <tr
      style={{
        borderBottom: "1px solid var(--border)",
        transition: "background 0.15s",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.background = "var(--bg-elevated)")
      }
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
    >
      <td style={{ padding: "12px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "4px",
              flexShrink: 0,
              background: "linear-gradient(135deg, #E63329, #b91c1c)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "12px",
              fontWeight: 700,
              color: "white",
            }}
          >
            {initials}
          </div>
          <div>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "var(--text-primary)",
              }}
            >
              {tech.name}
            </div>
            <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>
              {t("technicians.createdOn")}{" "}
              {new Date(tech.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
      </td>

      <td style={{ padding: "12px 16px" }}>
        <span
          style={{
            fontFamily: "monospace",
            fontSize: "12px",
            fontWeight: 700,
            color: "#06B6D4",
            background: "rgba(6,182,212,0.08)",
            border: "1px solid rgba(6,182,212,0.2)",
            padding: "3px 8px",
            borderRadius: "3px",
          }}
        >
          {tech.techCode}
        </span>
      </td>

      <td style={{ padding: "12px 16px" }}>
        <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>
          {tech.phone || "—"}
        </span>
      </td>

      <td style={{ padding: "12px 16px" }}>
        <span
          style={{
            fontSize: "11px",
            color: "var(--text-secondary)",
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
            padding: "2px 8px",
            borderRadius: "3px",
          }}
        >
          {t(`technicians.zones.${tech.zone}Short`, {
            defaultValue: t(`technicians.zones.${tech.zone}`, {
              defaultValue: tech.zone || t("technicians.zones.unassigned"),
            }),
          })}
        </span>
      </td>

      <td style={{ padding: "12px 16px", textAlign: "center" }}>
        <span
          style={{
            fontSize: "14px",
            fontWeight: 700,
            color:
              (tech.stats?.totalAudits || 0) > 0
                ? "#4ADE80"
                : "var(--text-muted)",
          }}
        >
          {tech.stats?.totalAudits ?? 0}
        </span>
      </td>

      <td style={{ padding: "12px 16px" }}>
        <span
          style={{
            fontSize: "10px",
            fontWeight: 700,
            padding: "3px 8px",
            borderRadius: "3px",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            background: isActive
              ? "rgba(74,222,128,0.1)"
              : "rgba(245,158,11,0.1)",
            color: isActive ? "#4ADE80" : "#F59E0B",
            border: `1px solid ${isActive ? "rgba(74,222,128,0.2)" : "rgba(245,158,11,0.2)"}`,
          }}
        >
          {isActive
            ? t("technicians.status.active")
            : t("technicians.status.inactive")}
        </span>
      </td>

      <td style={{ padding: "12px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <Btn
            title={t("technicians.actions.view")}
            onClick={() => onView(tech)}
          >
            <Eye size={13} />
          </Btn>
          <Btn
            title={t("technicians.actions.edit")}
            onClick={() => onEdit(tech)}
          >
            <Edit2 size={13} />
          </Btn>
          <Btn
            title={t("technicians.actions.code")}
            onClick={() => onCode(tech)}
            color="#06B6D4"
          >
            <KeyRound size={13} />
          </Btn>
          <Btn
            title={
              isActive
                ? t("technicians.actions.deactivate")
                : t("technicians.actions.activate")
            }
            onClick={() => onToggle(tech)}
            color={isActive ? "#F59E0B" : "#4ADE80"}
          >
            {isActive ? <ToggleRight size={15} /> : <ToggleLeft size={15} />}
          </Btn>
        </div>
      </td>
    </tr>
  );
}

function Btn({ children, onClick, title, color = "var(--text-muted)" }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      title={title}
      style={{
        background: "none",
        border: "1px solid var(--border)",
        borderRadius: "4px",
        padding: "5px 6px",
        cursor: "pointer",
        color,
        display: "flex",
        alignItems: "center",
        transition: "all 0.15s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--bg-elevated)";
        e.currentTarget.style.borderColor = color;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "none";
        e.currentTarget.style.borderColor = "var(--border)";
      }}
    >
      {children}
    </button>
  );
}
