export default function LoginFooter() {
  return (
    <div>
      {/* Légende radar */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "24px",
          marginTop: "24px",
          marginBottom: "12px",
        }}
      >
        {[
          { color: "#4ADE80", label: "Site normal" },
          { color: "#E63329", label: "Site critique", pulse: true },
          { color: "#06B6D4", label: "Radar actif" },
        ].map(({ color, label, pulse }) => (
          <div
            key={label}
            style={{ display: "flex", alignItems: "center", gap: "6px" }}
          >
            <div
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: color,
                boxShadow: `0 0 6px ${color}80`,
                animation: pulse ? "pulse 1.5s ease-in-out infinite" : "none",
              }}
            />
            <span style={{ fontSize: "10px", color: "var(--text-muted)" }}>
              {label}
            </span>
          </div>
        ))}
      </div>

      <p
        style={{
          textAlign: "center",
          fontSize: "10px",
          color: "var(--text-muted)",
          opacity: 0.5,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        IPT PowerTech © 2025 — Système sécurisé
      </p>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
