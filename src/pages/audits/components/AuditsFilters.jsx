const STATUS_OPTS = [
  { val: "all", label: "Tous statuts" },
  { val: "draft", label: "Brouillon" },
  { val: "in_progress", label: "En cours" },
  { val: "submitted", label: "Soumis" },
  { val: "validated", label: "Validé" },
];
const ZONE_OPTS = [
  { val: "all", label: "Toutes zones" },
  { val: "lagune1", label: "Grand Abidjan" },
  { val: "lagune2", label: "Lagune 2" },
  { val: "south", label: "Zone Sud" },
  { val: "east", label: "Zone Est" },
  { val: "west", label: "Zone Ouest" },
  { val: "center", label: "Zone Centre" },
  { val: "north", label: "Zone Nord" },
];
const CRIT_OPTS = [
  { val: "all", label: "Toute criticité" },
  { val: "critical", label: "🔴 Critique" },
  { val: "high", label: "🟠 Élevée" },
  { val: "elevated", label: "🟡 Modérée" },
  { val: "normal", label: "🟢 Normale" },
  { val: "excellent", label: "🔵 Excellente" },
];

export default function AuditsFilters({
  filterStatus,
  setFilterStatus,
  filterZone,
  setFilterZone,
  filterCrit,
  setFilterCrit,
  search,
  setSearch,
  onReset,
}) {
  const hasFilter =
    filterStatus !== "all" ||
    filterZone !== "all" ||
    filterCrit !== "all" ||
    !!search;

  const sel = {
    background: "var(--bg-elevated)",
    border: "1px solid var(--border)",
    borderRadius: "3px",
    padding: "6px 10px",
    fontSize: "11px",
    color: "var(--text-secondary)",
    cursor: "pointer",
    outline: "none",
    fontFamily: "'Space Grotesk', sans-serif",
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        flexWrap: "wrap",
        padding: "8px 24px",
        flexShrink: 0,
        borderBottom: "1px solid var(--border)",
        background: "var(--bg-card)",
      }}
    >
      {/* Recherche */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          background: "var(--bg-elevated)",
          border: "1px solid var(--border)",
          borderRadius: "3px",
          padding: "6px 10px",
          width: "220px",
        }}
      >
        <span style={{ color: "var(--text-muted)", fontSize: "12px" }}>⌕</span>
        <input
          type="text"
          placeholder="Site, technicien..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            background: "none",
            border: "none",
            outline: "none",
            fontSize: "11px",
            color: "var(--text-primary)",
            width: "100%",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--text-muted)",
              fontSize: "12px",
              padding: 0,
            }}
          >
            ✕
          </button>
        )}
      </div>

      <select
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
        style={sel}
      >
        {STATUS_OPTS.map((o) => (
          <option key={o.val} value={o.val}>
            {o.label}
          </option>
        ))}
      </select>
      <select
        value={filterZone}
        onChange={(e) => setFilterZone(e.target.value)}
        style={sel}
      >
        {ZONE_OPTS.map((o) => (
          <option key={o.val} value={o.val}>
            {o.label}
          </option>
        ))}
      </select>
      <select
        value={filterCrit}
        onChange={(e) => setFilterCrit(e.target.value)}
        style={sel}
      >
        {CRIT_OPTS.map((o) => (
          <option key={o.val} value={o.val}>
            {o.label}
          </option>
        ))}
      </select>

      {hasFilter && (
        <button
          onClick={onReset}
          style={{
            background: "none",
            border: "1px solid rgba(230,51,41,0.3)",
            borderRadius: "3px",
            padding: "6px 12px",
            fontSize: "11px",
            color: "#E63329",
            cursor: "pointer",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          ✕ Reset
        </button>
      )}

      <div
        style={{
          marginLeft: "auto",
          fontSize: "10px",
          color: "var(--text-muted)",
        }}
      >
        {hasFilter && (
          <span style={{ color: "#E63329", fontWeight: 600 }}>
            ● Filtres actifs
          </span>
        )}
      </div>
    </div>
  );
}
