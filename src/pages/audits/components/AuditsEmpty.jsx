export default function AuditsEmpty() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "300px",
        gap: "12px",
      }}
    >
      <div style={{ fontSize: "36px", opacity: 0.25 }}>📋</div>
      <div
        style={{
          fontSize: "13px",
          fontWeight: 600,
          color: "var(--text-secondary)",
        }}
      >
        Aucun audit trouvé
      </div>
      <div
        style={{
          fontSize: "11px",
          color: "var(--text-muted)",
          textAlign: "center",
        }}
      >
        Modifiez les filtres ou attendez que des audits soient créés.
      </div>
    </div>
  );
}
