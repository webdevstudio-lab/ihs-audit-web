import AuditRow from "./AuditRow.jsx";

const TH = ({ children, w }) => (
  <th
    style={{
      width: w,
      padding: "9px 14px",
      textAlign: "left",
      fontSize: "9px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "1px",
      color: "var(--text-muted)",
      background: "var(--bg-elevated)",
      borderBottom: "1px solid var(--border)",
      position: "sticky",
      top: 0,
      zIndex: 1,
    }}
  >
    {children}
  </th>
);

export default function AuditsTable({
  audits,
  page,
  pages,
  total,
  onPageChange,
}) {
  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100%" }}
    >
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          tableLayout: "fixed",
        }}
      >
        <thead>
          <tr>
            <TH w="20%">Site</TH>
            <TH w="15%">Technicien</TH>
            <TH w="10%">Zone</TH>
            <TH w="11%">Statut</TH>
            <TH w="11%">Criticité</TH>
            <TH w="8%">Score</TH>
            <TH w="11%">Visite</TH>
            <TH w="11%">Mise à jour</TH>
            <TH w="3%"></TH>
          </tr>
        </thead>
        <tbody>
          {audits.map((a) => (
            <AuditRow key={a._id} audit={a} />
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div
        style={{
          marginTop: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 16px",
          borderTop: "1px solid var(--border)",
          background: "var(--bg-card)",
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>
          {total} résultat{total !== 1 ? "s" : ""}
        </span>
        <div style={{ display: "flex", gap: "4px" }}>
          {page > 1 && (
            <button
              onClick={() => onPageChange(page - 1)}
              style={{
                padding: "4px 10px",
                borderRadius: "3px",
                border: "1px solid var(--border)",
                background: "var(--bg-elevated)",
                color: "var(--text-secondary)",
                cursor: "pointer",
                fontSize: "11px",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              ←
            </button>
          )}
          {Array.from({ length: Math.min(pages, 8) }, (_, i) => {
            const p = i + 1;
            return (
              <button
                key={p}
                onClick={() => onPageChange(p)}
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "3px",
                  border: `1px solid ${p === page ? "rgba(230,51,41,0.4)" : "var(--border)"}`,
                  background:
                    p === page ? "rgba(230,51,41,0.1)" : "var(--bg-elevated)",
                  color: p === page ? "#E63329" : "var(--text-secondary)",
                  fontSize: "11px",
                  fontWeight: p === page ? 700 : 400,
                  cursor: "pointer",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                {p}
              </button>
            );
          })}
          {page < pages && (
            <button
              onClick={() => onPageChange(page + 1)}
              style={{
                padding: "4px 10px",
                borderRadius: "3px",
                border: "1px solid var(--border)",
                background: "var(--bg-elevated)",
                color: "var(--text-secondary)",
                cursor: "pointer",
                fontSize: "11px",
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              →
            </button>
          )}
        </div>
        <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>
          Page {page}/{pages}
        </span>
      </div>
    </div>
  );
}
