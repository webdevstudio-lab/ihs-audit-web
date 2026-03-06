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
            }}
          >
            Audits terrain
          </div>
          <div
            style={{
              fontSize: "10px",
              color: "var(--text-muted)",
              marginTop: "1px",
            }}
          >
            {isLoading
              ? "…"
              : `${total} audit${total !== 1 ? "s" : ""} au total`}
          </div>
        </div>
      </div>
      <div
        style={{
          fontSize: "10px",
          color: "var(--text-muted)",
          fontStyle: "italic",
        }}
      >
        Cliquer une ligne pour ouvrir le détail complet
      </div>
    </div>
  );
}
