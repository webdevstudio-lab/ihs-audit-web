export default function StatCard({
  title,
  subtitle,
  children,
  card,
  border,
  textP,
  textS,
  action,
}) {
  return (
    <div
      style={{
        background: card,
        border: `1px solid ${border}`,
        borderRadius: "6px",
        padding: "16px",
        marginBottom: "16px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "14px",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "11px",
              fontWeight: 700,
              color: textP,
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            {title}
          </div>
          {subtitle && (
            <div style={{ fontSize: "9px", color: textS, marginTop: "2px" }}>
              {subtitle}
            </div>
          )}
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}
