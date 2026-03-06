// src/pages/audits/components/AuditTopBar.jsx
import { exportAuditWord } from "../export/exportAuditWord.js";
import { useState } from "react";

const STATUS_CFG = {
  draft: { color: "#6B7280", label: "Brouillon", icon: "…" },
  in_progress: { color: "#F59E0B", label: "En cours", icon: "⟳" },
  submitted: { color: "#A78BFA", label: "Soumis", icon: "📋" },
  validated: { color: "#4ADE80", label: "Validé", icon: "✓" },
};
const CRIT_CFG = {
  excellent: { color: "#06B6D4", label: "Excellent" },
  normal: { color: "#4ADE80", label: "Normal" },
  elevated: { color: "#F59E0B", label: "Modéré" },
  high: { color: "#F97316", label: "Élevé" },
  critical: { color: "#E63329", label: "Critique" },
  unknown: { color: "#6B7280", label: "—" },
};
const ZONE_LABELS = {
  lagune1: "Grand Abidjan",
  lagune2: "Lagune 2",
  south: "Zone Sud",
  east: "Zone Est",
  west: "Zone Ouest",
  center: "Zone Centre",
  north: "Zone Nord",
};
function fmtDate(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function AuditTopBar({
  audit,
  canValidate,
  isValidating,
  onValidate,
  onBack,
}) {
  const [exporting, setExporting] = useState(false);
  const st = STATUS_CFG[audit.status] || STATUS_CFG.draft;
  const crit = CRIT_CFG[audit.criticalityLevel] || CRIT_CFG.unknown;

  async function handleExport() {
    setExporting(true);
    try {
      await exportAuditWord(audit);
    } catch (e) {
      console.error("Export échoué :", e);
    } finally {
      setExporting(false);
    }
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        height: "54px",
        flexShrink: 0,
        borderBottom: "1px solid var(--border)",
        background: "var(--bg-card)",
      }}
    >
      {/* Gauche */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <button
          onClick={onBack}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            background: "none",
            border: "1px solid var(--border)",
            borderRadius: "3px",
            padding: "5px 12px",
            cursor: "pointer",
            color: "var(--text-secondary)",
            fontSize: "11px",
            fontFamily: "'Space Grotesk',sans-serif",
            transition: "border-color 0.15s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#E63329")}
          onMouseLeave={(e) =>
            (e.currentTarget.style.borderColor = "var(--border)")
          }
        >
          ← Retour
        </button>
        <div
          style={{ width: "1px", height: "20px", background: "var(--border)" }}
        />
        <div>
          <div
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "var(--text-primary)",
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
            {audit.site?.code} ·{" "}
            {ZONE_LABELS[audit.site?.zone] || audit.site?.zone || "—"}
          </div>
        </div>
      </div>

      {/* Droite */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {/* Statut */}
        <span
          style={{
            fontSize: "10px",
            fontWeight: 700,
            padding: "4px 10px",
            borderRadius: "3px",
            textTransform: "uppercase",
            color: st.color,
            background: `${st.color}18`,
            border: `1px solid ${st.color}30`,
          }}
        >
          {st.icon} {st.label}
        </span>

        {/* Criticité */}
        <span
          style={{
            fontSize: "10px",
            fontWeight: 700,
            padding: "4px 10px",
            borderRadius: "3px",
            textTransform: "uppercase",
            color: crit.color,
            background: `${crit.color}18`,
            border: `1px solid ${crit.color}30`,
          }}
        >
          {crit.label}
        </span>

        {/* Réouvert */}
        {audit.isReopened && (
          <span
            style={{
              fontSize: "9px",
              fontWeight: 700,
              padding: "4px 8px",
              borderRadius: "3px",
              color: "#F59E0B",
              background: "rgba(245,158,11,0.1)",
              border: "1px solid rgba(245,158,11,0.3)",
            }}
          >
            🔄 Réouvert
          </span>
        )}

        <div
          style={{ width: "1px", height: "20px", background: "var(--border)" }}
        />

        {/* Export Word */}
        <button
          onClick={handleExport}
          disabled={exporting}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "6px 14px",
            borderRadius: "3px",
            border: "1px solid var(--border)",
            background: "var(--bg-elevated)",
            color: "var(--text-secondary)",
            fontSize: "11px",
            fontWeight: 600,
            cursor: exporting ? "not-allowed" : "pointer",
            fontFamily: "'Space Grotesk',sans-serif",
            opacity: exporting ? 0.6 : 1,
            transition: "all 0.15s",
          }}
          onMouseEnter={(e) => {
            if (!exporting) {
              e.currentTarget.style.borderColor = "#A78BFA";
              e.currentTarget.style.color = "#A78BFA";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--border)";
            e.currentTarget.style.color = "var(--text-secondary)";
          }}
        >
          {exporting ? "⏳ Export…" : "📄 Exporter Word"}
        </button>

        {/* Valider */}
        {canValidate && (
          <button
            onClick={onValidate}
            disabled={isValidating}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 18px",
              borderRadius: "4px",
              border: "none",
              background: isValidating ? "rgba(74,222,128,0.4)" : "#4ADE80",
              color: "#0A1520",
              fontSize: "11px",
              fontWeight: 700,
              cursor: isValidating ? "not-allowed" : "pointer",
              fontFamily: "'Space Grotesk',sans-serif",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              if (!isValidating) e.currentTarget.style.background = "#22C55E";
            }}
            onMouseLeave={(e) => {
              if (!isValidating) e.currentTarget.style.background = "#4ADE80";
            }}
          >
            {isValidating ? "⏳ Validation…" : "✓ Valider"}
          </button>
        )}

        {/* Déjà validé */}
        {audit.status === "validated" && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "4px 12px",
              borderRadius: "3px",
              background: "rgba(74,222,128,0.08)",
              border: "1px solid rgba(74,222,128,0.25)",
            }}
          >
            <span style={{ fontSize: "11px" }}>✓</span>
            <span
              style={{ fontSize: "10px", color: "#4ADE80", fontWeight: 600 }}
            >
              Validé le {fmtDate(audit.validatedAt)}
              {audit.validatedBy?.name ? ` · ${audit.validatedBy.name}` : ""}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
