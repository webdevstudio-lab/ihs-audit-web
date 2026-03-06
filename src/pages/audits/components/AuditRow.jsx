import { useNavigate } from "react-router-dom";

const STATUS_CFG = {
  draft: { color: "#6B7280", label: "Brouillon", icon: "…" },
  in_progress: { color: "#F59E0B", label: "En cours", icon: "⟳" },
  submitted: { color: "#A78BFA", label: "Soumis", icon: "📋" },
  validated: { color: "#4ADE80", label: "Validé", icon: "✓" },
};
const CRIT_CFG = {
  excellent: { color: "#06B6D4", dot: "🔵", label: "Excellent" },
  normal: { color: "#4ADE80", dot: "🟢", label: "Normal" },
  elevated: { color: "#F59E0B", dot: "🟡", label: "Modéré" },
  high: { color: "#F97316", dot: "🟠", label: "Élevé" },
  critical: { color: "#E63329", dot: "🔴", label: "Critique" },
  unknown: { color: "#6B7280", dot: "⚪", label: "—" },
};
const ZONE_LABELS = {
  lagune1: "Gd Abidjan",
  lagune2: "Lagune 2",
  south: "Sud",
  east: "Est",
  west: "Ouest",
  center: "Centre",
  north: "Nord",
};

function fmt(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function AuditRow({ audit }) {
  const navigate = useNavigate();
  const st = STATUS_CFG[audit.status] || STATUS_CFG.draft;
  const crit = CRIT_CFG[audit.criticalityLevel] || CRIT_CFG.unknown;
  const sc = audit.globalScore;
  const scoreColor =
    sc != null
      ? sc > 70
        ? "#4ADE80"
        : sc > 40
          ? "#F59E0B"
          : "#E63329"
      : "var(--text-muted)";

  return (
    <tr
      onClick={() => navigate(`/audits/${audit._id}`)}
      style={{
        borderBottom: "1px solid var(--border)",
        cursor: "pointer",
        transition: "background 0.1s",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.background = "var(--bg-elevated)")
      }
      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
    >
      <td style={{ padding: "11px 14px" }}>
        <div
          style={{
            fontSize: "11px",
            fontWeight: 600,
            color: "var(--text-primary)",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {audit.site?.name || "—"}
        </div>
        <div
          style={{
            fontSize: "9px",
            color: "var(--text-muted)",
            marginTop: "1px",
          }}
        >
          {audit.site?.code}
        </div>
      </td>
      <td style={{ padding: "11px 14px" }}>
        <div
          style={{
            fontSize: "11px",
            color: "var(--text-secondary)",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {audit.technician?.name || "—"}
        </div>
      </td>
      <td style={{ padding: "11px 14px" }}>
        <span style={{ fontSize: "10px", color: "var(--text-muted)" }}>
          {ZONE_LABELS[audit.site?.zone] || audit.site?.zone || "—"}
        </span>
      </td>
      <td style={{ padding: "11px 14px" }}>
        <span
          style={{
            fontSize: "9px",
            fontWeight: 700,
            padding: "2px 8px",
            borderRadius: "2px",
            textTransform: "uppercase",
            color: st.color,
            background: `${st.color}18`,
            border: `1px solid ${st.color}30`,
          }}
        >
          {st.icon} {st.label}
        </span>
      </td>
      <td style={{ padding: "11px 14px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <div
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: crit.color,
              boxShadow:
                audit.criticalityLevel === "critical"
                  ? `0 0 6px ${crit.color}`
                  : "none",
            }}
          />
          <span
            style={{ fontSize: "10px", color: crit.color, fontWeight: 600 }}
          >
            {crit.label}
          </span>
        </div>
      </td>
      <td style={{ padding: "11px 14px" }}>
        <span style={{ fontSize: "14px", fontWeight: 700, color: scoreColor }}>
          {sc != null ? sc : "—"}
        </span>
        {sc != null && (
          <span style={{ fontSize: "9px", color: "var(--text-muted)" }}>
            /100
          </span>
        )}
      </td>
      <td style={{ padding: "11px 14px" }}>
        <span style={{ fontSize: "10px", color: "var(--text-secondary)" }}>
          {fmt(audit.visitDate)}
        </span>
      </td>
      <td style={{ padding: "11px 14px" }}>
        <span style={{ fontSize: "10px", color: "var(--text-muted)" }}>
          {fmt(audit.updatedAt)}
        </span>
      </td>
      <td style={{ padding: "11px 14px", textAlign: "center" }}>
        <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>→</span>
      </td>
    </tr>
  );
}
