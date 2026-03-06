// src/pages/audits/components/tabs/AuditEquipTab.jsx

const CONDITION_LABELS = {
  excellent: { label: "Excellent", color: "#06B6D4" },
  good: { label: "Bon", color: "#4ADE80" },
  fair: { label: "Correct", color: "#F59E0B" },
  poor: { label: "Mauvais", color: "#F97316" },
  critical: { label: "Critique", color: "#E63329" },
  unknown: { label: "Inconnu", color: "#6B7280" },
};

const CLIENT_COLORS = { MTN: "#FFC107", Orange: "#FF6B00", Moov: "#0066CC" };

function Val({ v, unit = "" }) {
  if (v === null || v === undefined || v === "")
    return (
      <span style={{ color: "var(--text-muted)", fontStyle: "italic" }}>—</span>
    );
  if (typeof v === "boolean")
    return (
      <span
        style={{
          color: v ? "#E63329" : "#4ADE80",
          fontWeight: 600,
          fontSize: "10px",
        }}
      >
        {v ? "Oui" : "Non"}
      </span>
    );
  if (CONDITION_LABELS[v]) {
    const { label, color } = CONDITION_LABELS[v];
    return (
      <span
        style={{
          color,
          fontWeight: 600,
          fontSize: "10px",
          background: color + "18",
          padding: "1px 7px",
          borderRadius: "3px",
          border: `1px solid ${color}40`,
        }}
      >
        {label}
      </span>
    );
  }
  return (
    <span
      style={{
        fontSize: "10px",
        color: "var(--text-secondary)",
        fontWeight: 500,
      }}
    >
      {String(v)}
      {unit ? ` ${unit}` : ""}
    </span>
  );
}

function FieldRow({ label, value, unit, full }) {
  if (value === null || value === undefined || value === "") return null;
  return (
    <div style={{ gridColumn: full ? "1/-1" : undefined }}>
      <div
        style={{
          fontSize: "8px",
          color: "var(--text-muted)",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          marginBottom: "2px",
        }}
      >
        {label}
      </div>
      <Val v={value} unit={unit} />
    </div>
  );
}

function AlertBadge({ color, text }) {
  return (
    <div
      style={{
        padding: "4px 8px",
        background: color + "10",
        border: `1px solid ${color}35`,
        borderRadius: "3px",
        fontSize: "9px",
        color,
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
}

const EQUIP_CONFIG = {
  generator: {
    label: "Groupe électrogène",
    icon: "🔧",
    sections: [
      {
        title: "Identification",
        fields: [
          { k: "brand", l: "Marque" },
          { k: "model", l: "Modèle" },
          { k: "serialNumber", l: "N° série", full: true },
          { k: "yearOfManufacture", l: "Année fab." },
          { k: "fuelType", l: "Carburant" },
        ],
      },
      {
        title: "Puissance & heures",
        fields: [
          { k: "powerKva", l: "Puissance", unit: "kVA" },
          { k: "powerKw", l: "Puissance", unit: "kW" },
          { k: "runningHours", l: "Heures compteur", unit: "h" },
          { k: "maintenanceIntervalHours", l: "Intervalle maint.", unit: "h" },
          { k: "lastMaintenanceHours", l: "Dernière maint.", unit: "h" },
        ],
      },
      {
        title: "Niveaux & état",
        fields: [
          { k: "oilLevel", l: "Niveau huile" },
          { k: "coolantLevel", l: "Liquide refroid." },
          { k: "condition", l: "État général" },
          { k: "batteryStarterCondition", l: "Batterie démarrage" },
        ],
      },
      {
        title: "Contrôles",
        fields: [
          { k: "isOperational", l: "Opérationnel" },
          { k: "isAutoStart", l: "Démarr. auto" },
          { k: "hasOilLeak", l: "Fuite huile" },
          { k: "hasCoolantLeak", l: "Fuite refroid." },
          { k: "hasFuelLeak", l: "Fuite carburant" },
          { k: "hasExhaustIssue", l: "Pb échappement" },
        ],
      },
    ],
    alerts: (eq) => [
      eq.hasFuelLeak && { color: "#E63329", text: "💧 Fuite carburant" },
      eq.hasOilLeak && { color: "#E63329", text: "🛢 Fuite huile" },
      eq.hasCoolantLeak && { color: "#F97316", text: "💧 Fuite refroid." },
      eq.hasExhaustIssue && { color: "#F59E0B", text: "💨 Pb échappement" },
    ],
  },

  rectifier: {
    label: "Redresseur",
    icon: "🔌",
    sections: [
      {
        title: "Identification",
        fields: [
          { k: "brand", l: "Marque" },
          { k: "model", l: "Modèle" },
          { k: "serialNumber", l: "N° série", full: true },
        ],
      },
      {
        title: "Caractéristiques",
        fields: [
          { k: "outputVoltage", l: "Tension sortie", unit: "V" },
          { k: "totalCapacityAmps", l: "Capacité totale", unit: "A" },
          { k: "modulesTotal", l: "Modules total" },
          { k: "modulesOk", l: "Modules OK" },
        ],
      },
      {
        title: "Mesures",
        fields: [
          { k: "measuredVoltage", l: "Tension mesurée", unit: "V DC" },
          { k: "measuredCurrent", l: "Courant mesuré", unit: "A" },
        ],
      },
      {
        title: "État",
        fields: [
          { k: "condition", l: "État général" },
          { k: "isOperational", l: "Opérationnel" },
          { k: "hasAlarmActive", l: "Alarme active" },
          { k: "hasDisplayFault", l: "Défaut écran" },
        ],
      },
    ],
    alerts: (eq) => [
      eq.hasAlarmActive && { color: "#F59E0B", text: "🔔 Alarme active" },
      eq.hasDisplayFault && { color: "#E63329", text: "🖥 Défaut écran" },
    ],
  },

  battery: {
    label: "Batteries",
    icon: "🔋",
    sections: [
      {
        title: "Identification",
        fields: [
          { k: "brand", l: "Marque" },
          { k: "model", l: "Modèle" },
          { k: "type", l: "Type" },
        ],
      },
      {
        title: "Configuration",
        fields: [
          { k: "nominalVoltage", l: "Tension nominale", unit: "V" },
          { k: "capacityAh", l: "Capacité", unit: "Ah" },
          { k: "numberOfStrings", l: "Nb strings" },
          { k: "numberOfElementsPerString", l: "Éléments / string" },
          { k: "totalElements", l: "Total éléments" },
          { k: "yearOfInstallation", l: "Année install." },
        ],
      },
      {
        title: "Mesures",
        fields: [
          { k: "measuredVoltageTotal", l: "Tension totale", unit: "V" },
          { k: "measuredVoltagePerElement", l: "Tension / élément", unit: "V" },
          { k: "waterLevel", l: "Niveau eau" },
        ],
      },
      {
        title: "État",
        fields: [
          { k: "condition", l: "État général" },
          { k: "isSwollen", l: "Éléments gonflés" },
          { k: "swollenCount", l: "Nb gonflés" },
          { k: "hasLeak", l: "Fuite" },
          { k: "hasSulfation", l: "Sulfatation" },
          { k: "hasCorrosion", l: "Corrosion" },
        ],
      },
    ],
    alerts: (eq) => [
      eq.isSwollen && {
        color: "#E63329",
        text: `🔋 ${eq.swollenCount || ""} élém. gonflé(s)`,
      },
      eq.hasSulfation && { color: "#F59E0B", text: "⚗ Sulfatation" },
      eq.hasLeak && { color: "#E63329", text: "💧 Fuite détectée" },
      eq.hasCorrosion && { color: "#F97316", text: "🔩 Corrosion" },
    ],
  },

  solar: {
    label: "Solaire",
    icon: "☀️",
    sections: [
      {
        title: "Panneaux",
        fields: [
          { k: "panelBrand", l: "Marque" },
          { k: "panelModel", l: "Modèle" },
          { k: "panelCount", l: "Nb panneaux" },
          { k: "panelPowerWp", l: "Puissance unit.", unit: "Wp" },
          { k: "totalPowerWp", l: "Puissance totale", unit: "Wp" },
          { k: "panelCondition", l: "État panneaux" },
          { k: "brokenPanelCount", l: "Panneaux cassés" },
        ],
      },
      {
        title: "Contrôleur",
        fields: [
          { k: "controllerBrand", l: "Marque" },
          { k: "controllerModel", l: "Modèle" },
          { k: "controllerType", l: "Type (MPPT/PWM)" },
          { k: "controllerCondition", l: "État" },
        ],
      },
      {
        title: "Mesures",
        fields: [
          { k: "measuredVoltage", l: "Tension mesurée", unit: "V" },
          { k: "measuredCurrent", l: "Courant mesuré", unit: "A" },
          { k: "isOperational", l: "Opérationnel" },
        ],
      },
    ],
    alerts: (eq) => [
      eq.hasBrokenPanel && {
        color: "#E63329",
        text: `🔲 ${eq.brokenPanelCount || ""} panneau(x) cassé(s)`,
      },
      eq.hasDirtyPanel && { color: "#F59E0B", text: "🧹 Panneaux sales" },
      eq.controllerHasAlarm && {
        color: "#F59E0B",
        text: "🔔 Alarme contrôleur",
      },
    ],
  },

  fuelTank: {
    label: "Tank carburant",
    icon: "🛢️",
    sections: [
      {
        title: "Caractéristiques",
        fields: [
          { k: "capacityLiters", l: "Capacité", unit: "L" },
          { k: "fuelLevel", l: "Niveau", unit: "%" },
          { k: "fuelLevelLiters", l: "Niveau", unit: "L" },
          { k: "fuelType", l: "Type carburant" },
          { k: "condition", l: "État général" },
        ],
      },
      {
        title: "Contrôles",
        fields: [
          { k: "hasLeak", l: "Fuite" },
          { k: "hasCorrosion", l: "Corrosion" },
          { k: "hasWaterInFuel", l: "Eau dans carburant" },
          { k: "isFuelFiltered", l: "Filtre en bon état" },
        ],
      },
      {
        title: "Dernière livraison",
        fields: [
          { k: "lastRefillDate", l: "Date rempl." },
          { k: "lastRefillLiters", l: "Quantité livrée", unit: "L" },
        ],
      },
    ],
    alerts: (eq) => [
      eq.hasLeak && { color: "#E63329", text: "💧 Fuite détectée" },
      eq.hasCorrosion && { color: "#F97316", text: "🔩 Corrosion" },
      eq.hasWaterInFuel && { color: "#E63329", text: "💧 Eau dans carburant" },
    ],
  },

  earthing: {
    label: "Mise à la terre",
    icon: "🌍",
    sections: [
      {
        title: "Mesure",
        fields: [
          { k: "resistance", l: "Résistance", unit: "Ω" },
          { k: "electrodeCount", l: "Nb électrodes" },
          { k: "measureDevice", l: "Appareil", full: true },
          { k: "isCompliant", l: "Conforme < 5Ω" },
          { k: "condition", l: "État général" },
        ],
      },
      {
        title: "Contrôles",
        fields: [
          { k: "hasCorrosion", l: "Corrosion" },
          { k: "hasBrokenConductor", l: "Conducteur coupé" },
          { k: "hasLooseConnection", l: "Connexion desserrée" },
        ],
      },
    ],
    alerts: (eq) => [
      eq.isCompliant === false && {
        color: "#E63329",
        text: `⚠ Non conforme — ${eq.resistance}Ω ≥ 5Ω`,
      },
      eq.hasBrokenConductor && {
        color: "#E63329",
        text: "⚡ Conducteur coupé",
      },
      eq.hasLooseConnection && {
        color: "#F59E0B",
        text: "🔧 Connexion desserrée",
      },
      eq.hasCorrosion && { color: "#F97316", text: "🔩 Corrosion" },
    ],
  },

  compteurCIE: {
    label: "Compteur CIE",
    icon: "📊",
    sections: [
      {
        title: "Identification",
        fields: [
          { k: "brand", l: "Marque" },
          { k: "serialNumber", l: "N° série", full: true },
          { k: "phaseType", l: "Type phase" },
          { k: "amperage", l: "Ampérage" },
        ],
      },
      {
        title: "Relevé",
        fields: [
          { k: "indexValue", l: "Index relevé", unit: "kWh" },
          { k: "measuredVoltage", l: "Tension mesurée", unit: "V" },
          { k: "measuredCurrent", l: "Courant mesuré", unit: "A" },
        ],
      },
      {
        title: "État",
        fields: [
          { k: "condition", l: "État général" },
          { k: "isOperational", l: "Opérationnel" },
          { k: "isSealIntact", l: "Scellé CIE intact" },
          { k: "hasAnomaly", l: "Anomalie" },
        ],
      },
    ],
    alerts: (eq) => [
      eq.hasAnomaly && { color: "#E63329", text: "⚠ Anomalie détectée" },
      eq.isSealIntact === false && {
        color: "#F59E0B",
        text: "🔓 Scellé CIE ouvert",
      },
    ],
  },
};

// ── Barre niveau carburant ────────────────────────────────────────────────────
function FuelBar({ level }) {
  if (!level) return null;
  const color = level > 50 ? "#4ADE80" : level > 20 ? "#F59E0B" : "#E63329";
  return (
    <div style={{ gridColumn: "1/-1", marginBottom: "4px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "3px",
        }}
      >
        <span
          style={{
            fontSize: "8px",
            color: "var(--text-muted)",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          Niveau carburant
        </span>
        <span style={{ fontSize: "9px", fontWeight: 700, color }}>
          {level}%
        </span>
      </div>
      <div
        style={{
          height: "5px",
          background: "var(--bg-elevated)",
          borderRadius: "3px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${Math.min(level, 100)}%`,
            height: "100%",
            background: color,
            borderRadius: "3px",
            transition: "width 0.3s",
          }}
        />
      </div>
    </div>
  );
}

// ── Carte équipement ──────────────────────────────────────────────────────────
function EquipCard({ configKey, eq }) {
  const cfg = EQUIP_CONFIG[configKey];
  if (!cfg) return null;

  const isOk = eq?.isOperational !== false;
  const accentColor = eq ? (isOk ? "#4ADE80" : "#E63329") : "var(--border)";
  const alerts = eq ? (cfg.alerts?.(eq) || []).filter(Boolean) : [];

  return (
    <div
      style={{
        height: "320px", // ← hauteur fixe
        display: "flex",
        flexDirection: "column",
        background: "var(--bg-card)",
        border: `1px solid ${eq ? accentColor + "30" : "var(--border)"}`,
        borderLeft: `3px solid ${accentColor}`,
        borderRadius: "8px",
        overflow: "hidden",
      }}
    >
      {/* ── Header fixe ── */}
      <div
        style={{
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 13px",
          background: "var(--bg-elevated)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
          <span style={{ fontSize: "14px" }}>{cfg.icon}</span>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 700,
              color: "var(--text-primary)",
            }}
          >
            {cfg.label}
          </span>
        </div>
        {eq ? (
          <span
            style={{
              fontSize: "9px",
              fontWeight: 700,
              padding: "2px 7px",
              borderRadius: "3px",
              color: isOk ? "#4ADE80" : "#E63329",
              background: (isOk ? "#4ADE80" : "#E63329") + "15",
              border: `1px solid ${isOk ? "#4ADE80" : "#E63329"}40`,
            }}
          >
            {isOk ? "✓ OK" : "✕ Défaillant"}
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

      {/* ── Body scrollable ── */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: eq ? "12px 13px" : "0",
          opacity: eq ? 1 : 0.4,
        }}
      >
        {!eq ? (
          <div
            style={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-muted)",
              fontSize: "11px",
              fontStyle: "italic",
            }}
          >
            Aucune donnée
          </div>
        ) : (
          <>
            {/* Jauge carburant pour fuelTank */}
            {configKey === "fuelTank" && <FuelBar level={eq.fuelLevel} />}

            {/* Sections */}
            {cfg.sections.map((section) => {
              const visible = section.fields.filter(({ k }) => {
                const v = eq[k];
                return v !== null && v !== undefined && v !== "";
              });
              if (visible.length === 0) return null;
              return (
                <div key={section.title} style={{ marginBottom: "12px" }}>
                  <div
                    style={{
                      fontSize: "7px",
                      fontWeight: 700,
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                      color: "var(--text-muted)",
                      marginBottom: "6px",
                      paddingBottom: "3px",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    {section.title}
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "5px 12px",
                    }}
                  >
                    {visible.map(({ k, l, unit, full }) => (
                      <FieldRow
                        key={k}
                        label={l}
                        value={eq[k]}
                        unit={unit}
                        full={full}
                      />
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Alertes */}
            {alerts.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "4px",
                  marginTop: "8px",
                }}
              >
                {alerts.map((a, i) => (
                  <AlertBadge key={i} color={a.color} text={a.text} />
                ))}
              </div>
            )}

            {/* Notes */}
            {eq.notes && (
              <div
                style={{
                  marginTop: "8px",
                  padding: "6px 9px",
                  background: "var(--bg-elevated)",
                  borderRadius: "4px",
                  border: "1px solid var(--border)",
                  fontSize: "9px",
                  color: "var(--text-muted)",
                  fontStyle: "italic",
                  lineHeight: "1.5",
                }}
              >
                📝 {eq.notes}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ── Composant principal ───────────────────────────────────────────────────────
export default function AuditEquipTab({ audit }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Grille 3 colonnes hauteur fixe */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "12px",
        }}
      >
        {Object.keys(EQUIP_CONFIG).map((key) => (
          <EquipCard key={key} configKey={key} eq={audit[key]} />
        ))}
      </div>

      {/* Charges clients */}
      {(audit.clientLoads || []).length > 0 && (
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "10px 14px",
              background: "var(--bg-elevated)",
              borderBottom: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span>👥</span>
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
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "10px",
            }}
          >
            {audit.clientLoads.map((cl, i) => {
              const col = CLIENT_COLORS[cl.client] || "#6B7280";
              return (
                <div
                  key={i}
                  style={{
                    padding: "10px 12px",
                    background: "var(--bg-elevated)",
                    border: `1px solid ${col}30`,
                    borderLeft: `3px solid ${col}`,
                    borderRadius: "6px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      color: col,
                      marginBottom: "8px",
                    }}
                  >
                    {cl.client || `Charge ${i + 1}`}
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "5px 10px",
                    }}
                  >
                    <FieldRow label="Nb BTS" value={cl.btsCount} />
                    <FieldRow
                      label="Courant mesuré"
                      value={cl.measuredCurrentAmps}
                      unit="A"
                    />
                    <FieldRow
                      label="Puissance estimée"
                      value={cl.estimatedPowerW}
                      unit="W"
                    />
                    <FieldRow label="Opérationnel" value={cl.isOperational} />
                  </div>
                  {cl.hasEquipmentAlarm && (
                    <div
                      style={{
                        marginTop: "6px",
                        fontSize: "9px",
                        color: "#F59E0B",
                        background: "#F59E0B10",
                        border: "1px solid #F59E0B30",
                        borderRadius: "3px",
                        padding: "3px 7px",
                      }}
                    >
                      🔔 Alarme équipement
                    </div>
                  )}
                  {cl.notes && (
                    <div
                      style={{
                        marginTop: "5px",
                        fontSize: "9px",
                        color: "var(--text-muted)",
                        fontStyle: "italic",
                      }}
                    >
                      {cl.notes}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
