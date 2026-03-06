import { Eye, Edit2, Trash2, MapPin } from "lucide-react";
import {
  STATUS_STYLE,
  CLIENT_COLORS,
  PRIORITY_STYLE,
  ZONES_LABEL,
} from "../../../constants/sites.constants.js";

export default function SiteCard({ site, onView, onEdit, onDelete }) {
  const status = STATUS_STYLE[site.status] || STATUS_STYLE.pending;
  const priority = PRIORITY_STYLE[site.priority];

  return (
    <div
      onClick={() => onView(site)}
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "6px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.2s",
        position: "relative",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(6,182,212,0.3)";
        e.currentTarget.style.transform = "translateY(-1px)";
        e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--border)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Barre statut haut */}
      <div style={{ height: "2px", background: status.color }} />

      <div style={{ padding: "14px" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "8px",
          }}
        >
          <div style={{ flex: 1, minWidth: 0, paddingRight: "8px" }}>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "var(--text-primary)",
                marginBottom: "3px",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {site.name}
            </div>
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
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "3px",
              alignItems: "flex-end",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontSize: "9px",
                fontWeight: 700,
                padding: "2px 6px",
                borderRadius: "2px",
                textTransform: "uppercase",
                color: status.color,
                background: `${status.color}18`,
                border: `1px solid ${status.color}33`,
              }}
            >
              {status.label}
            </span>
            {priority && (
              <span
                style={{
                  fontSize: "9px",
                  fontWeight: 700,
                  padding: "2px 6px",
                  borderRadius: "2px",
                  textTransform: "uppercase",
                  background: priority.bg,
                  color: priority.color,
                  border: `1px solid ${priority.border}`,
                }}
              >
                {priority.label}
              </span>
            )}
          </div>
        </div>

        {/* Ville + Zone */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            marginBottom: "8px",
          }}
        >
          <MapPin size={10} color="var(--text-muted)" />
          <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>
            {site.city} — {ZONES_LABEL[site.zone] || "—"}
          </span>
        </div>

        {/* Typologie */}
        {site.typology && (
          <div style={{ marginBottom: "8px" }}>
            <span
              style={{
                fontSize: "9px",
                fontWeight: 600,
                padding: "2px 7px",
                borderRadius: "2px",
                textTransform: "uppercase",
                background: "var(--bg-elevated)",
                color: "var(--text-muted)",
                border: "1px solid var(--border)",
              }}
            >
              {site.typology.replace(/_/g, " ")}
            </span>
            {site.configuration && (
              <span
                style={{
                  fontSize: "9px",
                  fontWeight: 600,
                  padding: "2px 7px",
                  borderRadius: "2px",
                  textTransform: "uppercase",
                  background: "var(--bg-elevated)",
                  color: "var(--text-muted)",
                  border: "1px solid var(--border)",
                  marginLeft: "4px",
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
                  padding: "2px 7px",
                  borderRadius: "2px",
                  textTransform: "uppercase",
                  background: "var(--bg-elevated)",
                  color: "var(--text-muted)",
                  border: "1px solid var(--border)",
                  marginLeft: "4px",
                }}
              >
                {site.siteType}
              </span>
            )}
          </div>
        )}

        {/* Clients */}
        <div
          style={{
            display: "flex",
            gap: "4px",
            marginBottom: "10px",
            flexWrap: "wrap",
          }}
        >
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
                }}
              >
                {c}
              </span>
            );
          })}
        </div>

        {/* Actions */}
        <div
          style={{
            display: "flex",
            gap: "5px",
            paddingTop: "10px",
            borderTop: "1px solid var(--border)",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button onClick={() => onView(site)} style={btnStyle("#06B6D4")}>
            <Eye size={11} /> Détail
          </button>
          <button
            onClick={() => onEdit(site)}
            style={btnStyle("var(--text-muted)")}
          >
            <Edit2 size={11} /> Modifier
          </button>
          <button onClick={() => onDelete(site)} style={btnStyle("#E63329")}>
            <Trash2 size={11} /> Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

function btnStyle(color) {
  return {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "4px",
    padding: "6px",
    borderRadius: "3px",
    border: "1px solid var(--border)",
    background: "none",
    cursor: "pointer",
    fontSize: "10px",
    color,
    fontFamily: "'Space Grotesk',sans-serif",
    transition: "all 0.15s",
  };
}
