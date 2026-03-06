// src/pages/audits/components/tabs/AuditEquipTab.jsx
const EQUIP_LIST = [
  { key: "generator", label: "Groupe électrogène", icon: "⚡" },
  { key: "rectifier", label: "Redresseur", icon: "🔌" },
  { key: "solar", label: "Solaire", icon: "☀️" },
  { key: "battery", label: "Batteries", icon: "🔋" },
  { key: "fuelTank", label: "Tank carburant", icon: "🛢️" },
  { key: "earthing", label: "Mise à la terre", icon: "🌍" },
  { key: "compteurCIE", label: "Compteur CIE", icon: "📊" },
];
const EQUIP_FIELDS = [
  { k: "brand", l: "Marque" },
  { k: "model", l: "Modèle" },
  { k: "serialNumber", l: "N° série" },
  { k: "condition", l: "État" },
  { k: "power", l: "Puissance" },
  { k: "capacity", l: "Capacité" },
  { k: "outputVoltage", l: "Tension sort." },
  { k: "totalCapacityAmps", l: "Cap. totale" },
  { k: "modulesTotal", l: "Modules total" },
  { k: "modulesOk", l: "Modules OK" },
  { k: "measuredVoltage", l: "Tension mes." },
  { k: "measuredCurrent", l: "Courant mes." },
  { k: "capacityAh", l: "Capacité Ah" },
  { k: "numberOfStrings", l: "Nb strings" },
  { k: "totalElements", l: "Total élém." },
  { k: "nominalVoltage", l: "Tension nom." },
  { k: "fuelLevel", l: "Carburant" },
  { k: "phaseType", l: "Phase" },
  { k: "amperage", l: "Ampérage" },
  { k: "indexValue", l: "Index kWh" },
];

export default function AuditEquipTab({ audit }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "14px",
        maxWidth: "900px",
      }}
    >
      {EQUIP_LIST.map(({ key, label, icon }) => {
        const eq = audit[key];
        const isOk = eq?.isOperational !== false;
        return (
          <div
            key={key}
            style={{
              background: "var(--bg-card)",
              border: `1px solid ${eq ? (isOk ? "rgba(74,222,128,0.2)" : "rgba(230,51,41,0.2)") : "var(--border)"}`,
              borderLeft: `3px solid ${eq ? (isOk ? "#4ADE80" : "#E63329") : "var(--border)"}`,
              borderRadius: "6px",
              overflow: "hidden",
              opacity: eq ? 1 : 0.45,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "11px 14px",
                background: "var(--bg-elevated)",
                borderBottom: eq ? "1px solid var(--border)" : "none",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <span style={{ fontSize: "15px" }}>{icon}</span>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                  }}
                >
                  {label}
                </span>
              </div>
              {eq ? (
                <span
                  style={{
                    fontSize: "9px",
                    fontWeight: 700,
                    padding: "2px 8px",
                    borderRadius: "2px",
                    color: isOk ? "#4ADE80" : "#E63329",
                    background: isOk
                      ? "rgba(74,222,128,0.1)"
                      : "rgba(230,51,41,0.1)",
                    border: `1px solid ${isOk ? "rgba(74,222,128,0.3)" : "rgba(230,51,41,0.3)"}`,
                  }}
                >
                  {isOk ? "✓ Opérationnel" : "✕ Défaillant"}
                </span>
              ) : (
                <span
                  style={{
                    fontSize: "9px",
                    color: "var(--text-muted)",
                    fontStyle: "italic",
                  }}
                >
                  Non renseigné
                </span>
              )}
            </div>
            {eq && (
              <div
                style={{
                  padding: "12px 14px",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "6px 14px",
                }}
              >
                {EQUIP_FIELDS.filter(
                  ({ k }) => eq[k] != null && eq[k] !== "",
                ).map(({ k, l }) => (
                  <div key={k}>
                    <div
                      style={{
                        fontSize: "8px",
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        marginBottom: "1px",
                      }}
                    >
                      {l}
                    </div>
                    <div
                      style={{
                        fontSize: "10px",
                        color: "var(--text-secondary)",
                        fontWeight: 500,
                      }}
                    >
                      {String(eq[k])}
                    </div>
                  </div>
                ))}
                {eq.hasAnomaly && (
                  <div
                    style={{
                      gridColumn: "1/-1",
                      marginTop: "4px",
                      padding: "5px 10px",
                      background: "rgba(230,51,41,0.06)",
                      border: "1px solid rgba(230,51,41,0.2)",
                      borderRadius: "3px",
                      fontSize: "10px",
                      color: "#E63329",
                    }}
                  >
                    ⚠ Anomalie détectée
                  </div>
                )}
                {eq.hasAlarmActive && (
                  <div
                    style={{
                      gridColumn: "1/-1",
                      marginTop: "4px",
                      padding: "5px 10px",
                      background: "rgba(245,158,11,0.06)",
                      border: "1px solid rgba(245,158,11,0.2)",
                      borderRadius: "3px",
                      fontSize: "10px",
                      color: "#F59E0B",
                    }}
                  >
                    🔔 Alarme active
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* Charges clients */}
      {(audit.clientLoads || []).length > 0 && (
        <div
          style={{
            gridColumn: "1/-1",
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "11px 14px",
              background: "var(--bg-elevated)",
              borderBottom: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span style={{ fontSize: "13px" }}>⚡</span>
            <span
              style={{
                fontSize: "10px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "var(--text-secondary)",
              }}
            >
              Charges clients ({audit.clientLoads.length})
            </span>
          </div>
          <div
            style={{
              padding: "12px 14px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              gap: "8px",
            }}
          >
            {audit.clientLoads.map((cl, i) => (
              <div
                key={i}
                style={{
                  padding: "8px 12px",
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border)",
                  borderRadius: "4px",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                  }}
                >
                  {cl.clientName || `Charge ${i + 1}`}
                </div>
                {cl.power && (
                  <div
                    style={{
                      fontSize: "9px",
                      color: "var(--text-muted)",
                      marginTop: "2px",
                    }}
                  >
                    {cl.power}W
                  </div>
                )}
                {cl.status && (
                  <div style={{ fontSize: "9px", color: "var(--text-muted)" }}>
                    {cl.status}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
