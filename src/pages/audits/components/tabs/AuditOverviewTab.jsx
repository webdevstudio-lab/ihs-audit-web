// src/pages/audits/components/tabs/AuditOverviewTab.jsx
const ZONE_LABELS = {
  lagune1: "Grand Abidjan",
  lagune2: "Lagune 2",
  south: "Zone Sud",
  east: "Zone Est",
  west: "Zone Ouest",
  center: "Zone Centre",
  north: "Zone Nord",
};
const CLIENT_COLORS = {
  MTN: { bg: "rgba(255,204,0,0.15)", color: "#FFCC00" },
  Orange: { bg: "rgba(255,120,0,0.15)", color: "#FF7800" },
  Moov: { bg: "rgba(6,182,212,0.15)", color: "#06B6D4" },
};
function fmtShort(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
function fmt(d) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Card({ children, style = {} }) {
  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "6px",
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
function CardHeader({ title, icon, accent }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "11px 16px",
        borderBottom: "1px solid var(--border)",
        background: "var(--bg-elevated)",
      }}
    >
      {accent && (
        <div
          style={{
            width: "3px",
            height: "16px",
            background: accent,
            borderRadius: "2px",
          }}
        />
      )}
      <span style={{ fontSize: "13px" }}>{icon}</span>
      <span
        style={{
          fontSize: "10px",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "1px",
          color: "var(--text-secondary)",
        }}
      >
        {title}
      </span>
    </div>
  );
}
function InfoRow({ label, value, color }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        padding: "5px 0",
        gap: "12px",
      }}
    >
      <span
        style={{ fontSize: "10px", color: "var(--text-muted)", flexShrink: 0 }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: "10px",
          color: color || "var(--text-secondary)",
          fontWeight: 500,
          textAlign: "right",
        }}
      >
        {value || "—"}
      </span>
    </div>
  );
}
function ScoreRing({ score }) {
  const color = score > 70 ? "#4ADE80" : score > 40 ? "#F59E0B" : "#E63329";
  const r = 28,
    stroke = 5,
    circ = 2 * Math.PI * r,
    offset = circ - (score / 100) * circ;
  return (
    <div
      style={{
        position: "relative",
        width: "72px",
        height: "72px",
        flexShrink: 0,
      }}
    >
      <svg width={72} height={72} viewBox="0 0 72 72">
        <circle
          cx={36}
          cy={36}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth={stroke}
        />
        <circle
          cx={36}
          cy={36}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 36 36)"
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{ fontSize: "16px", fontWeight: 700, color, lineHeight: 1 }}
        >
          {score}
        </span>
        <span style={{ fontSize: "8px", color: "var(--text-muted)" }}>
          /100
        </span>
      </div>
    </div>
  );
}

export default function AuditOverviewTab({ audit }) {
  const sc = audit.globalScore;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: "16px",
        maxWidth: "1200px",
      }}
    >
      {/* Résumé haut */}
      <Card style={{ gridColumn: "1/-1" }}>
        <div
          style={{
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            gap: "24px",
          }}
        >
          {sc != null && <ScoreRing score={sc} />}
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: "6px",
              }}
            >
              Audit du {fmtShort(audit.visitDate)}
              {audit.technician?.name && ` · ${audit.technician.name}`}
            </div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--text-secondary)",
                lineHeight: 1.6,
              }}
            >
              {audit.iaAnalysis?.summary || (
                <span
                  style={{ fontStyle: "italic", color: "var(--text-muted)" }}
                >
                  Aucun résumé IA
                </span>
              )}
            </div>
          </div>
          <div
            style={{
              fontSize: "9px",
              color: "var(--text-muted)",
              textAlign: "right",
              lineHeight: 1.8,
              flexShrink: 0,
            }}
          >
            Créé : {fmtShort(audit.createdAt)}
            <br />
            MAJ : {fmtShort(audit.updatedAt)}
            <br />
            {audit.submittedAt && <>Soumis : {fmtShort(audit.submittedAt)}</>}
          </div>
        </div>
      </Card>

      {/* Site */}
      <Card>
        <CardHeader title="Site" icon="📍" accent="#E63329" />
        <div style={{ padding: "14px 16px" }}>
          <InfoRow label="Nom" value={audit.site?.name} />
          <InfoRow label="Code" value={audit.site?.code} />
          <InfoRow label="Ville" value={audit.site?.city} />
          <InfoRow
            label="Zone"
            value={ZONE_LABELS[audit.site?.zone] || audit.site?.zone}
          />
          <InfoRow label="Priorité" value={audit.site?.priority} />
          <InfoRow label="Config" value={audit.site?.configuration} />
          <InfoRow label="Type" value={audit.site?.siteType} />
          {(audit.site?.clients || []).length > 0 && (
            <div
              style={{
                display: "flex",
                gap: "4px",
                marginTop: "8px",
                flexWrap: "wrap",
              }}
            >
              {audit.site.clients.map((c) => {
                const cc = CLIENT_COLORS[c] || {
                  bg: "rgba(255,255,255,0.1)",
                  color: "#fff",
                };
                return (
                  <span
                    key={c}
                    style={{
                      fontSize: "8px",
                      fontWeight: 700,
                      padding: "2px 7px",
                      borderRadius: "2px",
                      textTransform: "uppercase",
                      background: cc.bg,
                      color: cc.color,
                    }}
                  >
                    {c}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </Card>

      {/* Technicien */}
      <Card>
        <CardHeader title="Technicien" icon="👷" accent="#F59E0B" />
        <div style={{ padding: "14px 16px" }}>
          <InfoRow label="Nom" value={audit.technician?.name} />
          <InfoRow label="Code" value={audit.technician?.techCode} />
          <InfoRow label="Email" value={audit.technician?.email} />
          <InfoRow label="Téléphone" value={audit.technician?.phone} />
          <InfoRow label="Zone" value={audit.technician?.zone} />
        </div>
      </Card>

      {/* Dates */}
      <Card>
        <CardHeader title="Chronologie" icon="📅" accent="#06B6D4" />
        <div style={{ padding: "14px 16px" }}>
          <InfoRow
            label="Date de visite"
            value={fmt(audit.visitDate)}
            color="var(--text-primary)"
          />
          <InfoRow
            label="Créé le"
            value={fmt(audit.createdAt)}
            color="var(--text-secondary)"
          />
          <InfoRow
            label="Dernière MAJ"
            value={fmt(audit.updatedAt)}
            color="var(--text-secondary)"
          />
          <InfoRow
            label="Soumis le"
            value={fmt(audit.submittedAt)}
            color="#A78BFA"
          />
          <InfoRow
            label="Validé le"
            value={fmt(audit.validatedAt)}
            color="#4ADE80"
          />
          {audit.validatedBy?.name && (
            <InfoRow
              label="Validé par"
              value={audit.validatedBy.name}
              color="#4ADE80"
            />
          )}
        </div>
      </Card>

      {/* Problèmes IA rapide */}
      {(audit.iaAnalysis?.issues || []).length > 0 && (
        <Card style={{ gridColumn: "1/-1" }}>
          <CardHeader
            title={`Problèmes détectés (${audit.iaAnalysis.issues.length})`}
            icon="⚠"
            accent="#E63329"
          />
          <div
            style={{
              padding: "12px 16px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "6px",
            }}
          >
            {audit.iaAnalysis.issues.map((issue, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "8px",
                  padding: "7px 10px",
                  background: "rgba(230,51,41,0.05)",
                  border: "1px solid rgba(230,51,41,0.12)",
                  borderRadius: "3px",
                }}
              >
                <span
                  style={{ color: "#E63329", fontSize: "10px", flexShrink: 0 }}
                >
                  ✕
                </span>
                <span
                  style={{
                    fontSize: "10px",
                    color: "var(--text-secondary)",
                    lineHeight: 1.4,
                  }}
                >
                  {issue}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
