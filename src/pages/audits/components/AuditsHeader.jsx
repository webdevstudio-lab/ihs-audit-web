export default function AuditsHeader({ total, isLoading }) {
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
    </div>
  );
}
