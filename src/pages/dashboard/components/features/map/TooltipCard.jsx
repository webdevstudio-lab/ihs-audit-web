import { STATUS_CFG, CLIENT_COLORS, TYPOLOGY_LABEL } from "./mapConstants.js";

export default function TooltipCard({
  site,
  x,
  y,
  locked,
  isDark,
  onViewReport,
  onMouseEnter,
  onMouseLeave,
  onClose,
}) {
  const cfg = STATUS_CFG[site.status] || STATUS_CFG.pending;

  const scoreColor =
    site.lastAuditScore != null
      ? site.lastAuditScore > 70
        ? "#4ADE80"
        : site.lastAuditScore > 40
          ? "#F59E0B"
          : "#E63329"
      : isDark
        ? "#6B7280"
        : "#9CA3AF";

  const textP = isDark ? "#F0F6FF" : "#1F2937";
  const textM = isDark ? "#6B7280" : "#9CA3AF";
  const textS = isDark ? "#8BA3BE" : "#4B5563";
  const bg = isDark ? "rgba(8,16,26,0.97)" : "rgba(255,255,255,0.99)";
  const border = isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)";

  const left = Math.min(x + 18, window.innerWidth - 240);
  const top = Math.max(y - 80, 10);

  const typoLabel = TYPOLOGY_LABEL[site.typology] || site.typology || null;

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        position: "absolute",
        left: `${left}px`,
        top: `${top}px`,
        zIndex: 600,
        width: "220px",
        background: bg,
        border: `1px solid ${border}`,
        borderLeft: `3px solid ${cfg.color}`,
        borderRadius: "6px",
        padding: "12px",
        backdropFilter: "blur(20px)",
        boxShadow: isDark
          ? "0 16px 48px rgba(0,0,0,0.7)"
          : "0 8px 32px rgba(0,0,0,0.12)",
        pointerEvents: "all",
        animation: "fadeInTooltip 0.15s ease",
        cursor: "default",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "8px",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <div
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: textP,
                lineHeight: 1.2,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {site.name}
            </div>
            {locked && (
              <span
                style={{ fontSize: "9px", flexShrink: 0, opacity: 0.6 }}
                title="Verrouillé — cliquer ailleurs pour fermer"
              >
                🔒
              </span>
            )}
          </div>
          <div style={{ fontSize: "9px", color: textM, marginTop: "2px" }}>
            {site.code} · {site.city || "—"}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            flexShrink: 0,
            marginLeft: "6px",
          }}
        >
          <div
            style={{
              fontSize: "8px",
              fontWeight: 700,
              padding: "2px 6px",
              borderRadius: "2px",
              textTransform: "uppercase",
              color: cfg.color,
              background: `${cfg.color}20`,
              border: `1px solid ${cfg.color}40`,
            }}
          >
            {cfg.label}
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: textM,
              fontSize: "14px",
              padding: "0 2px",
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>
      </div>

      <div style={{ height: "1px", background: border, marginBottom: "8px" }} />

      {/* Infos */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          fontSize: "10px",
        }}
      >
        {site.zone && (
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: textM }}>Zone</span>
            <span style={{ color: textS, fontWeight: 500 }}>{site.zone}</span>
          </div>
        )}
        {site.priority && (
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: textM }}>Priorité</span>
            <span
              style={{
                color: textS,
                fontWeight: 500,
                textTransform: "capitalize",
              }}
            >
              {site.priority}
            </span>
          </div>
        )}
        {typoLabel && (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "8px",
            }}
          >
            <span style={{ color: textM, flexShrink: 0 }}>Typologie</span>
            <span
              style={{
                color: textS,
                fontWeight: 500,
                fontSize: "9px",
                textAlign: "right",
              }}
            >
              {typoLabel}
            </span>
          </div>
        )}
        {site.configuration && (
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: textM }}>Config</span>
            <span
              style={{
                color: textS,
                fontWeight: 500,
                textTransform: "capitalize",
              }}
            >
              {site.configuration}
            </span>
          </div>
        )}
        {site.siteType && (
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: textM }}>Type</span>
            <span
              style={{
                color: textS,
                fontWeight: 500,
                textTransform: "capitalize",
              }}
            >
              {site.siteType}
            </span>
          </div>
        )}
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: textM }}>Score IA</span>
          <span style={{ color: scoreColor, fontWeight: 700 }}>
            {site.lastAuditScore != null
              ? `${site.lastAuditScore}/100`
              : "Non audité"}
          </span>
        </div>
      </div>

      {/* Clients */}
      {(site.clients || []).length > 0 && (
        <div
          style={{
            display: "flex",
            gap: "4px",
            marginTop: "8px",
            flexWrap: "wrap",
          }}
        >
          {site.clients.map((c) => {
            const cc = CLIENT_COLORS[c] || {
              bg: "rgba(255,255,255,0.1)",
              color: "#fff",
              border: "rgba(255,255,255,0.2)",
            };
            return (
              <span
                key={c}
                style={{
                  fontSize: "8px",
                  fontWeight: 700,
                  padding: "2px 6px",
                  borderRadius: "2px",
                  textTransform: "uppercase",
                  background: cc.bg,
                  color: cc.color,
                  border: `1px solid ${cc.border}`,
                }}
              >
                {c}
              </span>
            );
          })}
        </div>
      )}

      <div
        style={{ height: "1px", background: border, margin: "10px 0 8px" }}
      />

      <button
        onClick={() => {
          onClose();
          onViewReport(site._id);
        }}
        style={{
          width: "100%",
          padding: "8px",
          background: "#E63329",
          border: "none",
          borderRadius: "3px",
          color: "white",
          fontSize: "11px",
          fontWeight: 700,
          cursor: "pointer",
          letterSpacing: "0.5px",
          fontFamily: "'Space Grotesk',sans-serif",
          transition: "background 0.15s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#FF4438")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "#E63329")}
      >
        Voir le rapport →
      </button>
    </div>
  );
}
