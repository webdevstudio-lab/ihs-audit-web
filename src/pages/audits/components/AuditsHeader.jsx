export default function AuditsHeader({
  total,
  isLoading,
  selectedAudit,
  onExport,
}) {
  const canExport = selectedAudit?.status === "validated";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        height: "52px",
        flexShrink: 0,
        borderBottom: "1px solid var(--border)",
        background: "var(--bg-card)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "3px",
            height: "20px",
            background: "#E63329",
            borderRadius: "2px",
          }}
        />
        <div>
          <div
            style={{
              fontSize: "14px",
              fontWeight: 700,
              color: "var(--text-primary)",
              fontFamily: "'Space Grotesk',sans-serif",
            }}
          >
            Audits terrain
          </div>
          <div
            style={{
              fontSize: "10px",
              color: "var(--text-muted)",
              marginTop: "1px",
              fontFamily: "'Space Grotesk',sans-serif",
            }}
          >
            {isLoading
              ? "…"
              : `${total} audit${total !== 1 ? "s" : ""} au total`}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        {/* Légende statuts */}
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          {[
            { color: "#6B7280", label: "Brouillon" },
            { color: "#F59E0B", label: "En cours" },
            { color: "#A78BFA", label: "Soumis" },
            { color: "#4ADE80", label: "Validé" },
            { color: "#E63329", label: "Refusé" },
          ].map(({ color, label }) => (
            <div
              key={label}
              style={{ display: "flex", alignItems: "center", gap: "5px" }}
            >
              <div
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: color,
                }}
              />
              <span
                style={{
                  fontSize: "10px",
                  color: "var(--text-muted)",
                  fontFamily: "'Space Grotesk',sans-serif",
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Bouton export — uniquement si audit validé sélectionné */}
        {canExport && (
          <button
            onClick={() => onExport?.(selectedAudit)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 13px",
              background: "rgba(74,222,128,0.08)",
              border: "1px solid rgba(74,222,128,0.3)",
              borderRadius: "6px",
              color: "#4ADE80",
              fontSize: "11px",
              fontWeight: 600,
              fontFamily: "'Space Grotesk',sans-serif",
              cursor: "pointer",
              transition: "all 0.15s",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(74,222,128,0.15)";
              e.currentTarget.style.borderColor = "rgba(74,222,128,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(74,222,128,0.08)";
              e.currentTarget.style.borderColor = "rgba(74,222,128,0.3)";
            }}
          >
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
            Exporter rapport Word
          </button>
        )}
      </div>
    </div>
  );
}
