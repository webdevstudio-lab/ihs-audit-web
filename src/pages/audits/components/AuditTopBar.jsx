import { useState } from "react";
import AuditActionModal from "./AuditActionModal.jsx";

const STATUS_CFG = {
  draft: { color: "#6B7280", label: "Brouillon", bg: "#6B728018" },
  in_progress: { color: "#F59E0B", label: "En cours", bg: "#F59E0B18" },
  submitted: { color: "#A78BFA", label: "Soumis", bg: "#A78BFA18" },
  validated: { color: "#4ADE80", label: "Validé", bg: "#4ADE8018" },
  rejected: { color: "#E63329", label: "Refusé", bg: "#E6332918" },
};

export default function AuditTopBar({
  audit,
  onBack,
  onValidate,
  isValidating,
  onReject,
  isRejecting,
  onDelete,
  isDeleting,
  onReopen,
  isReopening,
  onExport, // ← nouveau prop
  isExporting, // ← nouveau prop
}) {
  const [modal, setModal] = useState(null);
  const st = STATUS_CFG[audit.status] || STATUS_CFG.draft;
  const isPending = isRejecting || isDeleting || isReopening;

  function handleModalConfirm(value) {
    if (modal === "reject") {
      onReject(value);
      setModal(null);
    }
    if (modal === "delete") {
      onDelete(value);
      setModal(null);
    }
    if (modal === "reopen") {
      onReopen(value);
      setModal(null);
    }
  }

  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          padding: "0 24px",
          height: "56px",
          flexShrink: 0,
          borderBottom: "1px solid var(--border)",
          background: "var(--bg-card)",
          fontFamily: "'Space Grotesk',sans-serif",
        }}
      >
        {/* Retour */}
        <button
          onClick={onBack}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "var(--text-muted)",
            fontSize: "12px",
            padding: "4px 0",
            fontFamily: "'Space Grotesk',sans-serif",
          }}
        >
          ← Retour
        </button>

        <div
          style={{ width: "1px", height: "20px", background: "var(--border)" }}
        />

        {/* Site info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "var(--text-primary)",
              }}
            >
              {audit.site?.name || "—"}
            </span>
            <span
              style={{
                fontSize: "9px",
                fontWeight: 700,
                padding: "2px 8px",
                borderRadius: "3px",
                textTransform: "uppercase",
                color: st.color,
                background: st.bg,
                border: `1px solid ${st.color}30`,
              }}
            >
              {st.label}
            </span>
            {audit.corrections && audit.status === "in_progress" && (
              <span
                style={{
                  fontSize: "9px",
                  padding: "2px 8px",
                  borderRadius: "3px",
                  background: "#F59E0B18",
                  color: "#F59E0B",
                  border: "1px solid #F59E0B30",
                  fontWeight: 700,
                }}
              >
                ⚠ CORRECTIONS REQUISES
              </span>
            )}
          </div>
          <div
            style={{
              fontSize: "10px",
              color: "var(--text-muted)",
              marginTop: "1px",
            }}
          >
            {audit.site?.code} · {audit.technician?.name} ·{" "}
            {audit.technician?.techCode}
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          {/* ── Export Word — uniquement si validé ── */}
          {audit.status === "validated" && (
            <button
              onClick={() => onExport?.(audit)}
              disabled={isExporting}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "7px 14px",
                borderRadius: "8px",
                border: "1px solid rgba(74,222,128,0.3)",
                background: "rgba(74,222,128,0.08)",
                color: "#4ADE80",
                cursor: isExporting ? "not-allowed" : "pointer",
                fontSize: "11px",
                fontWeight: 600,
                fontFamily: "'Space Grotesk',sans-serif",
                opacity: isExporting ? 0.65 : 1,
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) => {
                if (!isExporting) {
                  e.currentTarget.style.background = "rgba(74,222,128,0.15)";
                  e.currentTarget.style.borderColor = "rgba(74,222,128,0.5)";
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(74,222,128,0.08)";
                e.currentTarget.style.borderColor = "rgba(74,222,128,0.3)";
              }}
            >
              {isExporting ? (
                <Spinner color="#4ADE80" />
              ) : (
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="12" y1="18" x2="12" y2="12" />
                  <line x1="9" y1="15" x2="15" y2="15" />
                </svg>
              )}
              {isExporting ? "Export…" : "Rapport Word"}
            </button>
          )}

          {/* Valider */}
          {audit.status === "submitted" && (
            <button
              onClick={onValidate}
              disabled={isValidating}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "7px",
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                background: "#4ADE80",
                color: "#0a1a0a",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: 700,
                fontFamily: "'Space Grotesk',sans-serif",
                opacity: isValidating ? 0.7 : 1,
              }}
            >
              {isValidating ? <Spinner color="#0a1a0a" /> : "✓"}
              Valider
            </button>
          )}

          {/* Refuser */}
          {audit.status === "submitted" && (
            <button
              onClick={() => setModal("reject")}
              disabled={isPending}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "7px",
                padding: "8px 16px",
                borderRadius: "8px",
                border: "1px solid #F59E0B40",
                background: "#F59E0B15",
                color: "#F59E0B",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: 700,
                fontFamily: "'Space Grotesk',sans-serif",
              }}
            >
              ✕ Refuser
            </button>
          )}

          {/* Réouvrir */}
          {audit.status === "validated" && (
            <button
              onClick={() => setModal("reopen")}
              disabled={isPending}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "7px",
                padding: "8px 16px",
                borderRadius: "8px",
                border: "1px solid #6366F140",
                background: "#6366F115",
                color: "#6366F1",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: 700,
                fontFamily: "'Space Grotesk',sans-serif",
              }}
            >
              ↩ Réouvrir
            </button>
          )}

          {/* Supprimer */}
          <button
            onClick={() => setModal("delete")}
            disabled={isPending}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              padding: "8px 14px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "var(--bg-elevated)",
              color: "var(--text-muted)",
              cursor: "pointer",
              fontSize: "12px",
              fontWeight: 600,
              fontFamily: "'Space Grotesk',sans-serif",
            }}
          >
            🗑
          </button>
        </div>
      </div>

      {modal && (
        <AuditActionModal
          type={modal}
          onConfirm={handleModalConfirm}
          onClose={() => setModal(null)}
          isLoading={isPending}
        />
      )}
    </>
  );
}

function Spinner({ color = "#fff" }) {
  return (
    <>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <span
        style={{
          width: "11px",
          height: "11px",
          border: `2px solid ${color}40`,
          borderTop: `2px solid ${color}`,
          borderRadius: "50%",
          display: "inline-block",
          animation: "spin 0.7s linear infinite",
        }}
      />
    </>
  );
}
