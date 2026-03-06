const VIEWS = [
  { id: "clients", label: "Par opérateur", icon: "◎" },
  { id: "zones", label: "Par zone", icon: "◈" },
  { id: "typology", label: "Par typologie", icon: "◧" },
  { id: "solar", label: "Solaire", icon: "◉" },
  { id: "criticality", label: "Criticité", icon: "◬" },
  { id: "equipment", label: "Équipements", icon: "◫" },
];

export { VIEWS };

export default function StatsNav({
  activeView,
  setActiveView,
  isDark,
  border,
}) {
  const textS = isDark ? "#8BA3BE" : "#6B7280";
  const accent = "#E63329";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
      <div
        style={{
          fontSize: "9px",
          fontWeight: 700,
          color: textS,
          textTransform: "uppercase",
          letterSpacing: "1.5px",
          marginBottom: "8px",
        }}
      >
        Analyses
      </div>
      {VIEWS.map((v) => {
        const active = activeView === v.id;
        return (
          <button
            key={v.id}
            onClick={() => setActiveView(v.id)}
            style={{
              padding: "8px 10px",
              borderRadius: "4px",
              border: "none",
              background: active
                ? isDark
                  ? "rgba(230,51,41,0.15)"
                  : "rgba(230,51,41,0.08)"
                : "transparent",
              color: active ? accent : textS,
              fontSize: "11px",
              fontWeight: active ? 700 : 500,
              cursor: "pointer",
              textAlign: "left",
              transition: "all 0.12s",
              borderLeft: `2px solid ${active ? accent : "transparent"}`,
              display: "flex",
              alignItems: "center",
              gap: "7px",
            }}
          >
            <span style={{ fontSize: "10px", opacity: 0.7 }}>{v.icon}</span>
            {v.label}
          </button>
        );
      })}
    </div>
  );
}
