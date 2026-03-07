// src/pages/audits/components/tabs/AuditSite3DTab.jsx
import { useState } from "react";

const C = {
  bg: "#060e1c",
  bgCard: "rgba(6,14,28,0.97)",
  cyan: "#00D4FF",
  green: "#39D98A",
  yellow: "#F5C518",
  orange: "#FF8C42",
  purple: "#A78BFA",
  blue: "#3B82F6",
  red: "#E63329",
  alarm: "#FF3B30",
  text: "#C8E0FF",
  textDim: "rgba(180,210,255,0.4)",
  border: "rgba(0,200,255,0.15)",
  bus: "rgba(0,212,255,0.3)",
};

const IMGS = {
  solar: "/assets/solarPanel.png",
  generator: "/assets/Generator.png",
  rectifier: "/assets/rectifier.png",
  battery: "/assets/battery.webp",
  tower: "/assets/tower.webp",
};

// ── Canvas ────────────────────────────────────────────────────────────────────
const W = 960;
const H = 480;

//
// Layout schéma — lignes droites, angles 90°
//
//  Col:   80    220    400    560    760    880
//
//  y=90   [SOLAR]      [CIE]
//           |            |
//  y=200  --+------------+----------[RECT]---[TOWER]
//                                     |
//  y=360  [TANK]--[GEN]-----------[BATTERY]
//                  |
//                  └─ monte vers le bus via x=400
//

const BUS_Y = 200; // horizontal bus
const LOW_Y = 360; // lower row
const NR = 42; // node radius

const POS = {
  solar: { x: 120, y: 90 },
  compteurCIE: { x: 340, y: 90 },
  rectifier: { x: 580, y: BUS_Y },
  tower: { x: 820, y: BUS_Y },
  battery: { x: 580, y: LOW_Y },
  generator: { x: 340, y: LOW_Y },
  fuelTank: { x: 120, y: LOW_Y },
};

// ── Styles / animations ───────────────────────────────────────────────────────
const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;600;700&family=Share+Tech+Mono&display=swap');
@keyframes dash    { to { stroke-dashoffset: -32; } }
@keyframes dashRev { to { stroke-dashoffset:  32; } }
@keyframes blink   { 0%,49%{opacity:1} 50%,100%{opacity:0} }
@keyframes slideUp { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
@keyframes scan    { from{transform:translateY(-100%)} to{transform:translateY(250%)} }
`;

// ── Orthogonal path helpers ───────────────────────────────────────────────────
// Vertical drop: x constant, y1→y2
const vline = (x, y1, y2) => `M${x},${y1} L${x},${y2}`;
// Horizontal: y constant, x1→x2
const hline = (x1, x2, y) => `M${x1},${y} L${x2},${y}`;
// L-shape: go vertical first, then horizontal
const lpath = (x1, y1, x2, y2) => `M${x1},${y1} L${x1},${y2} L${x2},${y2}`;
// L-shape: horizontal first, then vertical
const lpath2 = (x1, y1, x2, y2) => `M${x1},${y1} L${x2},${y1} L${x2},${y2}`;

// ── Animated flow ─────────────────────────────────────────────────────────────
function Flow({ d, color, active, rev = false }) {
  if (!active || !d) return null;
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth="1.5" opacity="0.12" />
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeDasharray="9 20"
        opacity="0.88"
        style={{
          filter: `drop-shadow(0 0 3px ${color})`,
          animation: `${rev ? "dashRev" : "dash"} 3.8s linear infinite`,
        }}
      />
      {[0, 1.3, 2.6].map((delay, i) => (
        <circle
          key={i}
          r="3.5"
          fill={color}
          opacity="0"
          style={{ filter: `drop-shadow(0 0 5px ${color})` }}
        >
          <animateMotion
            dur="3.8s"
            begin={`${delay}s`}
            repeatCount="indefinite"
            path={d}
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.07;0.86;1"
            dur="3.8s"
            begin={`${delay}s`}
            repeatCount="indefinite"
          />
          <animate
            attributeName="r"
            values="2;4;3;2"
            dur="3.8s"
            begin={`${delay}s`}
            repeatCount="indefinite"
          />
        </circle>
      ))}
    </g>
  );
}

// ── Junction dot on bus ───────────────────────────────────────────────────────
function Dot({ x, y, color }) {
  return (
    <>
      <circle
        cx={x}
        cy={y}
        r={7}
        fill="#060e1c"
        stroke={color}
        strokeWidth="1.5"
      />
      <circle
        cx={x}
        cy={y}
        r={3.5}
        fill={color}
        style={{ filter: `drop-shadow(0 0 4px ${color})` }}
      />
    </>
  );
}

// ── Node ──────────────────────────────────────────────────────────────────────
function Node({ id, label, img, icon, data, color, hov, onHover }) {
  const { x, y } = POS[id];
  const isHov = hov === id;
  const exists = !!data;
  const isOk = data?.isOperational !== false;
  const sc = !exists ? C.textDim : isOk ? C.green : C.red;

  const hasAlarm =
    exists &&
    [
      "hasFuelLeak",
      "hasOilLeak",
      "hasExhaustIssue",
      "hasAlarmActive",
      "controllerHasAlarm",
      "hasBrokenPanel",
      "isSwollen",
      "hasSulfation",
      "hasLeak",
      "hasCorrosion",
      "hasBrokenConductor",
      "hasAnomaly",
      "hasWaterInFuel",
    ].some((k) => data[k] === true);

  const lines = label.split(" ");

  return (
    <g
      onMouseEnter={() => exists && onHover(id)}
      onMouseLeave={() => onHover(null)}
      style={{ cursor: exists ? "pointer" : "default" }}
    >
      {/* Outer pulse ring when hovered */}
      {isHov && (
        <circle
          cx={x}
          cy={y}
          r={NR + 10}
          fill="none"
          stroke={color}
          strokeWidth="1"
          opacity="0.35"
          strokeDasharray="4 4"
        />
      )}

      {/* Circle */}
      <circle
        cx={x}
        cy={y}
        r={NR}
        fill={exists ? `url(#g_${id})` : "rgba(12,22,40,0.8)"}
        stroke={exists ? color : "rgba(0,200,255,0.1)"}
        strokeWidth={isHov ? 2.2 : 1.5}
        style={{
          filter: isHov
            ? `drop-shadow(0 0 14px ${color})`
            : exists
              ? `drop-shadow(0 0 5px ${color}40)`
              : "none",
          transition: "all 0.22s",
        }}
      />

      {/* Image */}
      {img && exists && (
        <image
          href={img}
          x={x - 26}
          y={y - 26}
          width={52}
          height={52}
          preserveAspectRatio="xMidYMid meet"
          style={{
            filter: isHov ? `drop-shadow(0 0 6px ${color})` : "none",
            transition: "filter 0.2s",
          }}
        />
      )}
      {(!img || !exists) && (
        <text
          x={x}
          y={y + 10}
          textAnchor="middle"
          fontSize="26"
          opacity={exists ? 1 : 0.25}
        >
          {icon}
        </text>
      )}

      {/* Scan sweep on hover */}
      {isHov && (
        <>
          <clipPath id={`cp_${id}`}>
            <circle cx={x} cy={y} r={NR - 1} />
          </clipPath>
          <rect
            x={x - NR}
            y={y - NR * 2}
            width={NR * 2}
            height={NR * 0.35}
            fill={`${color}22`}
            clipPath={`url(#cp_${id})`}
            style={{ animation: "scan 2s linear infinite" }}
          />
        </>
      )}

      {/* Status dot */}
      {exists && (
        <circle
          cx={x + NR * 0.68}
          cy={y + NR * 0.68}
          r={5}
          fill={sc}
          stroke="#060e1c"
          strokeWidth="1.8"
          style={{ filter: `drop-shadow(0 0 5px ${sc})` }}
        />
      )}

      {/* Alarm badge */}
      {hasAlarm && (
        <>
          <circle
            cx={x - NR * 0.68}
            cy={y - NR * 0.68}
            r={8}
            fill={C.alarm}
            stroke="#060e1c"
            strokeWidth="1.5"
            style={{
              animation: "blink 0.9s step-end infinite",
              filter: `drop-shadow(0 0 7px ${C.alarm})`,
            }}
          />
          <text
            x={x - NR * 0.68}
            y={y - NR * 0.68 + 4}
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill="#fff"
            fontFamily="Rajdhani"
            style={{
              animation: "blink 0.9s step-end infinite",
              pointerEvents: "none",
            }}
          >
            !
          </text>
        </>
      )}

      {/* Label */}
      {lines.map((word, i) => (
        <text
          key={i}
          x={x}
          y={y + NR + 16 + i * 12}
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="600"
          fill={exists ? C.text : C.textDim}
          fontFamily="Rajdhani, sans-serif"
          letterSpacing="0.05em"
          style={{
            textTransform: "uppercase",
            pointerEvents: "none",
            textShadow: isHov ? `0 0 8px ${color}` : "none",
          }}
        >
          {word}
        </text>
      ))}

      {/* Condition badge */}
      {exists &&
        data?.condition &&
        (() => {
          const by = y + NR + 16 + lines.length * 12 + 4;
          return (
            <>
              <rect
                x={x - 22}
                y={by}
                width={44}
                height={14}
                rx={7}
                fill={`${sc}20`}
                stroke={`${sc}45`}
                strokeWidth="1"
              />
              <text
                x={x}
                y={by + 10}
                textAnchor="middle"
                fontSize="7.5"
                fontWeight="700"
                fill={sc}
                fontFamily="Share Tech Mono"
                letterSpacing="0.04em"
                style={{ pointerEvents: "none" }}
              >
                {data.condition.toUpperCase()}
              </text>
            </>
          );
        })()}
    </g>
  );
}

// ── Gradient defs ─────────────────────────────────────────────────────────────
function Defs({ equips }) {
  return (
    <defs>
      <pattern id="gp" width="40" height="40" patternUnits="userSpaceOnUse">
        <path
          d="M40 0 L0 0 0 40"
          fill="none"
          stroke="rgba(0,200,255,0.07)"
          strokeWidth="0.5"
        />
      </pattern>
      <radialGradient id="gvig" cx="50%" cy="50%" r="55%">
        <stop offset="20%" stopColor="white" stopOpacity="1" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <mask id="gm">
        <rect width={W} height={H} fill="url(#gvig)" />
      </mask>
      <radialGradient id="bglo" cx="58%" cy="44%" r="38%">
        <stop offset="0%" stopColor={C.cyan} stopOpacity="0.05" />
        <stop offset="100%" stopColor={C.cyan} stopOpacity="0" />
      </radialGradient>
      {equips.map(({ id, color }) => (
        <radialGradient key={id} id={`g_${id}`} cx="32%" cy="32%" r="68%">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor="#050d1a" stopOpacity="1" />
        </radialGradient>
      ))}
    </defs>
  );
}

// ── Info card ─────────────────────────────────────────────────────────────────
function Card({ def }) {
  if (!def?.data) return null;
  const { data, label, icon, color } = def;
  const isOk = data.isOperational !== false;
  const sc = isOk ? C.green : C.red;

  const FIELDS = [
    ["brand", "Marque"],
    ["model", "Modèle"],
    ["serialNumber", "N° série"],
    ["powerKva", "Puissance kVA"],
    ["powerKw", "Puissance kW"],
    ["runningHours", "Heures"],
    ["outputVoltage", "Tension V"],
    ["totalCapacityAmps", "Cap. A"],
    ["modulesTotal", "Modules total"],
    ["modulesOk", "Modules OK"],
    ["capacityAh", "Capacité Ah"],
    ["numberOfStrings", "Strings"],
    ["totalElements", "Total élém."],
    ["panelCount", "Nb panneaux"],
    ["panelPowerWp", "Puiss. Wp"],
    ["totalPowerWp", "Total Wp"],
    ["controllerType", "Contrôleur"],
    ["capacityLiters", "Cap. L"],
    ["fuelType", "Carburant"],
    ["phaseType", "Phase"],
    ["amperage", "Ampérage"],
    ["indexValue", "Index kWh"],
    ["measuredVoltage", "Tension mes."],
    ["measuredCurrent", "Courant mes."],
  ];
  const ALARMS = [
    ["hasFuelLeak", "💧 Fuite carburant"],
    ["hasOilLeak", "🛢 Fuite huile"],
    ["hasExhaustIssue", "💨 Pb échappement"],
    ["hasAlarmActive", "🔔 Alarme active"],
    ["controllerHasAlarm", "🔔 Alarme contrôleur"],
    ["hasBrokenPanel", "🔲 Panneaux cassés"],
    ["isSwollen", "🔋 Éléments gonflés"],
    ["hasSulfation", "⚗ Sulfatation"],
    ["hasLeak", "💧 Fuite"],
    ["hasCorrosion", "🔩 Corrosion"],
    ["hasBrokenConductor", "⚡ Conducteur coupé"],
    ["hasAnomaly", "⚠ Anomalie"],
    ["hasWaterInFuel", "💧 Eau dans carburant"],
  ];

  const fields = FIELDS.filter(
    ([k]) => data[k] != null && data[k] !== "",
  ).slice(0, 8);
  const alarms = ALARMS.filter(([k]) => data[k] === true);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 14,
        left: "50%",
        transform: "translateX(-50%)",
        width: 350,
        zIndex: 200,
        background: C.bgCard,
        border: `1px solid ${color}45`,
        borderTop: `2px solid ${color}`,
        borderRadius: 8,
        padding: "13px 15px 11px",
        boxShadow: `0 14px 50px rgba(0,0,0,0.85), 0 0 28px ${color}12`,
        animation: "slideUp 0.18s ease-out",
        fontFamily: "Rajdhani, sans-serif",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          marginBottom: 9,
        }}
      >
        <div
          style={{
            width: 33,
            height: 33,
            borderRadius: 6,
            background: `${color}18`,
            border: `1px solid ${color}40`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
          }}
        >
          {icon}
        </div>
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 11.5,
              fontWeight: 700,
              color: C.text,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {label}
          </div>
          {data.brand && (
            <div style={{ fontSize: 9, color: C.textDim }}>
              {data.brand} {data.model || ""}
            </div>
          )}
        </div>
        <div
          style={{
            padding: "3px 9px",
            borderRadius: 4,
            background: `${sc}18`,
            border: `1px solid ${sc}40`,
            fontSize: 8,
            fontWeight: 700,
            color: sc,
            letterSpacing: "0.1em",
          }}
        >
          {isOk ? "● OK" : "● KO"}
        </div>
      </div>
      <div
        style={{
          height: 1,
          background: `linear-gradient(90deg,${color}45,transparent)`,
          marginBottom: 8,
        }}
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5px 14px",
          marginBottom: alarms.length ? 8 : 0,
        }}
      >
        {fields.map(([k, l]) => (
          <div key={k}>
            <div
              style={{
                fontSize: 7,
                color: C.textDim,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              {l}
            </div>
            <div
              style={{
                fontSize: 10.5,
                fontWeight: 600,
                color: C.text,
                fontFamily: "Share Tech Mono",
              }}
            >
              {String(data[k])}
            </div>
          </div>
        ))}
      </div>
      {alarms.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {alarms.map(([k, txt]) => (
            <div
              key={k}
              style={{
                padding: "2px 7px",
                borderRadius: 3,
                background: "rgba(255,59,48,0.12)",
                border: "1px solid rgba(255,59,48,0.28)",
                fontSize: 8,
                color: C.alarm,
              }}
            >
              {txt}
            </div>
          ))}
        </div>
      )}
      {data.notes && (
        <div
          style={{
            marginTop: 7,
            padding: "5px 8px",
            borderRadius: 4,
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.05)",
            fontSize: 8,
            color: C.textDim,
            fontStyle: "italic",
            lineHeight: 1.45,
          }}
        >
          📝 {data.notes}
        </div>
      )}
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function AuditSite3DTab({ audit }) {
  const [hov, setHov] = useState(null);
  const { generator, rectifier, battery, solar, fuelTank, compteurCIE } = audit;

  const EQUIPS = [
    {
      id: "solar",
      label: "Panneaux Solaires",
      icon: "☀️",
      img: IMGS.solar,
      data: solar,
      color: C.yellow,
    },
    {
      id: "compteurCIE",
      label: "Compteur CIE",
      icon: "📊",
      img: null,
      data: compteurCIE,
      color: C.purple,
    },
    {
      id: "rectifier",
      label: "Redresseur",
      icon: "🔌",
      img: IMGS.rectifier,
      data: rectifier,
      color: C.cyan,
    },
    {
      id: "tower",
      label: "Pylône BTS",
      icon: "📡",
      img: IMGS.tower,
      data: audit.site
        ? { isOperational: true, condition: "active", brand: "Tour télécom" }
        : null,
      color: C.red,
    },
    {
      id: "battery",
      label: "Batteries",
      icon: "🔋",
      img: IMGS.battery,
      data: battery,
      color: C.blue,
    },
    {
      id: "generator",
      label: "Générateur",
      icon: "🔧",
      img: IMGS.generator,
      data: generator,
      color: C.green,
    },
    {
      id: "fuelTank",
      label: "Tank Carburant",
      icon: "🛢️",
      img: null,
      data: fuelTank,
      color: C.orange,
    },
  ];

  const hovDef = EQUIPS.find((e) => e.id === hov);
  const totalEquip = EQUIPS.filter((e) => e.data).length;
  const totalOk = EQUIPS.filter(
    (e) => e.data && e.data.isOperational !== false,
  ).length;
  const ALARM_KEYS = [
    "hasFuelLeak",
    "hasOilLeak",
    "hasExhaustIssue",
    "hasAlarmActive",
    "controllerHasAlarm",
    "hasBrokenPanel",
    "isSwollen",
    "hasSulfation",
    "hasLeak",
    "hasCorrosion",
    "hasBrokenConductor",
    "hasAnomaly",
    "hasWaterInFuel",
  ];
  const totalAlarms = EQUIPS.filter(
    (e) => e.data && ALARM_KEYS.some((k) => e.data[k] === true),
  ).length;

  // ── Flow paths — all orthogonal ─────────────────────────────────────────────
  //
  // Solar (x=120,y=90)  → drops to bus y=200 at x=120, then right to rectifier x=580
  const dSolar =
    !!solar && !!rectifier
      ? lpath(POS.solar.x, POS.solar.y + NR, POS.rectifier.x, BUS_Y)
      : null;

  // CIE (x=340,y=90) → drops to bus y=200 at x=340, then right to rectifier x=580
  const dCIE =
    !!compteurCIE && !!rectifier
      ? lpath(POS.compteurCIE.x, POS.compteurCIE.y + NR, POS.rectifier.x, BUS_Y)
      : null;

  // Rectifier → Tower: horizontal right at bus y=200
  const dTower = !!rectifier
    ? hline(POS.rectifier.x + NR, POS.tower.x - NR, BUS_Y)
    : null;

  // Rectifier → Battery: vertical down from rectifier
  const dBattery =
    !!rectifier && !!battery
      ? vline(POS.rectifier.x, POS.rectifier.y + NR, POS.battery.y - NR)
      : null;

  // Generator (x=340,y=360) → rises to bus y=200 at x=340, then right to rectifier x=580
  const dGen =
    !!generator && !!rectifier
      ? lpath2(POS.generator.x, POS.generator.y - NR, POS.rectifier.x, BUS_Y)
      : null;

  // FuelTank (x=120,y=360) → horizontal right to generator x=340 at y=360
  const dFuel =
    !!fuelTank && !!generator
      ? hline(POS.fuelTank.x + NR, POS.generator.x - NR, LOW_Y)
      : null;

  return (
    <>
      <style>{STYLE}</style>
      <div
        style={{
          background: C.bg,
          borderRadius: 10,
          overflow: "hidden",
          fontFamily: "Rajdhani, sans-serif",
          userSelect: "none",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "11px 18px",
            background: "rgba(0,0,0,0.45)",
            borderBottom: `1px solid ${C.border}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: C.cyan,
                boxShadow: `0 0 8px ${C.cyan}`,
              }}
            />
            <span
              style={{
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: C.text,
                textTransform: "uppercase",
              }}
            >
              Schéma énergétique
            </span>
            {audit.site?.name && (
              <span
                style={{
                  fontSize: 9.5,
                  color: C.textDim,
                  fontFamily: "Share Tech Mono",
                }}
              >
                — {audit.site.name}
              </span>
            )}
          </div>
          <div style={{ display: "flex", gap: 22 }}>
            {[
              { l: "Équipements", v: totalEquip, c: C.text },
              { l: "Opérationnels", v: totalOk, c: C.green },
              {
                l: "Alarmes",
                v: totalAlarms,
                c: totalAlarms > 0 ? C.alarm : C.textDim,
              },
            ].map(({ l, v, c }) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontSize: 17,
                    fontWeight: 700,
                    color: c,
                    lineHeight: 1,
                    fontFamily: "Share Tech Mono",
                  }}
                >
                  {v}
                </div>
                <div
                  style={{
                    fontSize: 7.5,
                    color: C.textDim,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    marginTop: 1,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SVG scene */}
        <div
          style={{
            position: "relative",
            width: "100%",
            paddingBottom: `${(H / W) * 100}%`,
          }}
        >
          <svg
            viewBox={`0 0 ${W} ${H}`}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              display: "block",
            }}
          >
            <Defs equips={EQUIPS} />

            {/* Background */}
            <rect width={W} height={H} fill={C.bg} />
            <rect width={W} height={H} fill="url(#gp)" mask="url(#gm)" />
            <rect width={W} height={H} fill="url(#bglo)" />

            {/* ── DC Bus ── */}
            {/* Full horizontal bus line */}
            <line
              x1={POS.solar.x}
              y1={BUS_Y}
              x2={POS.tower.x}
              y2={BUS_Y}
              stroke={C.bus}
              strokeWidth="2.5"
              style={{ filter: `drop-shadow(0 0 5px rgba(0,212,255,0.4))` }}
            />
            {/* Bus label */}
            <rect
              x={W / 2 - 38}
              y={BUS_Y - 11}
              width={76}
              height={18}
              rx={4}
              fill="rgba(0,212,255,0.06)"
              stroke="rgba(0,212,255,0.22)"
              strokeWidth="1"
            />
            <text
              x={W / 2}
              y={BUS_Y + 4}
              textAnchor="middle"
              fontSize="8"
              fontWeight="700"
              fill={C.cyan}
              fontFamily="Share Tech Mono"
              letterSpacing="0.12em"
              opacity="0.75"
            >
              DC BUS 48V
            </text>

            {/* ── Flow paths ── */}
            <Flow d={dSolar} color={C.yellow} active={!!solar && !!rectifier} />
            <Flow
              d={dCIE}
              color={C.purple}
              active={!!compteurCIE && !!rectifier}
            />
            <Flow d={dTower} color={C.cyan} active={!!rectifier} />
            <Flow
              d={dBattery}
              color={C.blue}
              active={!!rectifier && !!battery}
            />
            <Flow
              d={dGen}
              color={C.green}
              active={!!generator && !!rectifier}
            />
            <Flow
              d={dFuel}
              color={C.orange}
              active={!!fuelTank && !!generator}
            />

            {/* ── Bus junction dots ── */}
            {!!solar && !!rectifier && (
              <Dot x={POS.solar.x} y={BUS_Y} color={C.yellow} />
            )}
            {!!compteurCIE && !!rectifier && (
              <Dot x={POS.compteurCIE.x} y={BUS_Y} color={C.purple} />
            )}
            {!!generator && !!rectifier && (
              <Dot x={POS.rectifier.x} y={BUS_Y} color={C.green} />
            )}
            <Dot x={POS.rectifier.x} y={BUS_Y} color={C.cyan} />

            {/* ── Nodes ── */}
            {EQUIPS.map((eq) => (
              <Node
                key={eq.id}
                id={eq.id}
                label={eq.label}
                icon={eq.icon}
                img={eq.img}
                data={eq.data}
                color={eq.color}
                hov={hov}
                onHover={setHov}
              />
            ))}

            {/* Corner label */}
            <text
              x={W - 12}
              y={H - 8}
              textAnchor="end"
              fontSize="7.5"
              fill={C.textDim}
              fontFamily="Share Tech Mono"
              letterSpacing="0.06em"
            >
              IHS AUDIT — ENERGY DIAGRAM
            </text>
          </svg>

          {/* Info card */}
          {hovDef && <Card def={hovDef} />}
        </div>

        {/* Legend */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "9px 18px",
            borderTop: `1px solid ${C.border}`,
            background: "rgba(0,0,0,0.3)",
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontSize: 8.5,
              color: C.textDim,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              flexShrink: 0,
            }}
          >
            Flux :
          </span>
          {[
            { color: C.yellow, label: "Solaire → Redresseur" },
            { color: C.purple, label: "CIE → Redresseur" },
            { color: C.green, label: "Générateur → Redresseur" },
            { color: C.orange, label: "Tank → Générateur" },
            { color: C.blue, label: "Redresseur → Batteries" },
            { color: C.cyan, label: "Redresseur → BTS" },
          ].map(({ color, label }) => (
            <div
              key={label}
              style={{ display: "flex", alignItems: "center", gap: 5 }}
            >
              <svg width="18" height="5">
                <line
                  x1="0"
                  y1="2.5"
                  x2="18"
                  y2="2.5"
                  stroke={color}
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  style={{ filter: `drop-shadow(0 0 2px ${color})` }}
                />
              </svg>
              <span style={{ fontSize: 8.5, color: C.textDim }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
