import { useTranslation } from "react-i18next";
import { Eye, Edit2, Trash2 } from "lucide-react";
import {
  STATUS_STYLE,
  CLIENT_COLORS,
  PRIORITY_STYLE,
  ZONES_LABEL,
} from "../../../constants/sites.constants.js";

export default function SiteRow({ site, onView, onEdit, onDelete }) {
  const { t } = useTranslation();
  const status = STATUS_STYLE[site.status] || STATUS_STYLE.pending;
  const priority = PRIORITY_STYLE[site.priority];

  return (
    <tr
      style={{
        borderBottom: "1px solid var(--border)",
        transition: "background 0.15s",
        cursor: "pointer",
      }}
      onClick={() => onView(site)}
      onMouseEnter={(e) =>
        (e.currentTarget.style.background = "var(--bg-elevated)")
      }
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
    >
      <td style={{ padding: "11px 16px" }}>
        <div>
          <div
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: "var(--text-primary)",
              marginBottom: "2px",
            }}
          >
            {site.name}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: "10px",
                fontWeight: 700,
                color: "#06B6D4",
                background: "rgba(6,182,212,0.08)",
                border: "1px solid rgba(6,182,212,0.2)",
                padding: "1px 5px",
                borderRadius: "2px",
              }}
            >
              {site.code}
            </span>
            <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>
              {site.city}
            </span>
          </div>
        </div>
      </td>

      <td style={{ padding: "11px 16px" }}>
        <span
          style={{
            fontSize: "11px",
            color: "var(--text-secondary)",
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
            padding: "2px 7px",
            borderRadius: "3px",
          }}
        >
          {t(`sites.zones.${site.zone}`, { defaultValue: site.zone || "—" })}
        </span>
      </td>

      <td style={{ padding: "11px 16px" }}>
        <div style={{ display: "flex", gap: "3px", flexWrap: "wrap" }}>
          {site.clients?.map((c) => {
            const cs = CLIENT_COLORS[c] || {};
            return (
              <span
                key={c}
                style={{
                  fontSize: "9px",
                  fontWeight: 700,
                  padding: "2px 5px",
                  borderRadius: "2px",
                  textTransform: "uppercase",
                  background: cs.bg,
                  color: cs.color,
                  border: `1px solid ${cs.border}`,
                }}
              >
                {c}
              </span>
            );
          })}
        </div>
      </td>

      <td style={{ padding: "11px 16px" }}>
        <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>
          {site.typology?.replace(/_/g, " ").toUpperCase() || "—"}
        </span>
      </td>

      <td style={{ padding: "11px 16px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
          {site.configuration && (
            <span
              style={{
                fontSize: "9px",
                fontWeight: 600,
                padding: "2px 6px",
                borderRadius: "2px",
                textTransform: "uppercase",
                background: "var(--bg-elevated)",
                color: "var(--text-muted)",
                border: "1px solid var(--border)",
                width: "fit-content",
              }}
            >
              {site.configuration}
            </span>
          )}
          {site.siteType && (
            <span
              style={{
                fontSize: "9px",
                fontWeight: 600,
                padding: "2px 6px",
                borderRadius: "2px",
                textTransform: "uppercase",
                background: "var(--bg-elevated)",
                color: "var(--text-muted)",
                border: "1px solid var(--border)",
                width: "fit-content",
              }}
            >
              {site.siteType}
            </span>
          )}
        </div>
      </td>

      <td style={{ padding: "11px 16px" }}>
        {priority ? (
          <span
            style={{
              fontSize: "10px",
              fontWeight: 700,
              padding: "3px 7px",
              borderRadius: "3px",
              textTransform: "uppercase",
              background: priority.bg,
              color: priority.color,
              border: `1px solid ${priority.border}`,
            }}
          >
            {priority.label}
          </span>
        ) : (
          <span style={{ color: "var(--text-muted)", fontSize: "11px" }}>
            —
          </span>
        )}
      </td>

      <td style={{ padding: "11px 16px" }}>
        <span
          style={{
            fontSize: "10px",
            fontWeight: 700,
            padding: "3px 7px",
            borderRadius: "3px",
            textTransform: "uppercase",
            background: status.bg,
            color: status.color,
            border: `1px solid ${status.border}`,
          }}
        >
          {status.label}
        </span>
      </td>

      <td style={{ padding: "11px 16px" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", gap: "4px" }}>
          <Btn title={t("sites.actions.view")} onClick={() => onView(site)}>
            <Eye size={12} />
          </Btn>
          <Btn
            title={t("sites.actions.edit")}
            onClick={() => onEdit(site)}
            color="#06B6D4"
          >
            <Edit2 size={12} />
          </Btn>
          <Btn
            title={t("sites.actions.delete")}
            onClick={() => onDelete(site)}
            color="#E63329"
          >
            <Trash2 size={12} />
          </Btn>
        </div>
      </td>
    </tr>
  );
}

function Btn({ children, onClick, title, color = "var(--text-muted)" }) {
  return (
    <button
      onClick={onClick}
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
