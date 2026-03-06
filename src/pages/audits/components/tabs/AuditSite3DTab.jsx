// src/pages/audits/components/tabs/AuditSite3DTab.jsx
import { useState, useCallback } from "react";

// ─── Isometric Math ────────────────────────────────────────────────────────────
const SVG_W = 920;
const SVG_H = 560;
const OX = 460; // origin X
const OY = 110; // origin Y (top of grid)
const TW = 38; // tile half-width
const TH = 19; // tile half-height
const ZH = 36; // height unit

function iso(gx, gy, gz = 0) {
  return {
    x: OX + (gx - gy) * TW,
    y: OY + (gx + gy) * TH - gz * ZH,
  };
}

function pt(gx, gy, gz = 0) {
  const p = iso(gx, gy, gz);
  return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
}

function boxPolygons(gx, gy, gz, gw, gd, gh) {
  const top = [
    pt(gx, gy, gz + gh),
    pt(gx + gw, gy, gz + gh),
    pt(gx + gw, gy + gd, gz + gh),
    pt(gx, gy + gd, gz + gh),
  ].join(" ");
  const left = [
    pt(gx, gy, gz),
    pt(gx, gy + gd, gz),
    pt(gx, gy + gd, gz + gh),
    pt(gx, gy, gz + gh),
  ].join(" ");
  const right = [
    pt(gx + gw, gy, gz),
    pt(gx + gw, gy, gz + gh),
    pt(gx + gw, gy + gd, gz + gh),
    pt(gx + gw, gy + gd, gz),
  ].join(" ");
  return { top, left, right };
}

// ─── IsoBox Component ──────────────────────────────────────────────────────────
function IsoBox({
  gx,
  gy,
  gz = 0,
  gw = 1,
  gd = 1,
  gh = 1,
  topColor,
  leftColor,
  rightColor,
  glowColor,
  opacity = 1,
  onMouseEnter,
  onMouseLeave,
  onClick,
}) {
  const { top, left, right } = boxPolygons(gx, gy, gz, gw, gd, gh);
  const cursor = onMouseEnter ? "pointer" : "default";
  const filter = glowColor ? `drop-shadow(0 0 6px ${glowColor})` : undefined;
  return (
    <g
      opacity={opacity}
      style={{ cursor, filter }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
    >
      <polygon
        points={left}
        fill={leftColor}
        stroke="rgba(0,0,0,0.35)"
        strokeWidth="0.6"
      />
      <polygon
        points={right}
        fill={rightColor}
        stroke="rgba(0,0,0,0.35)"
        strokeWidth="0.6"
      />
      <polygon
        points={top}
        fill={topColor}
        stroke="rgba(0,0,0,0.35)"
        strokeWidth="0.6"
      />
    </g>
  );
}

// ─── Floor Tile ────────────────────────────────────────────────────────────────
function FloorTile({ gx, gy, isDark }) {
  const poly = [
    pt(gx, gy, 0),
    pt(gx + 1, gy, 0),
    pt(gx + 1, gy + 1, 0),
    pt(gx, gy + 1, 0),
  ].join(" ");
  const fill = isDark
    ? (gx + gy) % 2 === 0
      ? "rgba(15,28,44,0.9)"
      : "rgba(20,36,55,0.9)"
    : (gx + gy) % 2 === 0
      ? "rgba(220,228,240,0.9)"
      : "rgba(205,215,232,0.9)";
  return (
    <polygon
      points={poly}
      fill={fill}
      stroke={isDark ? "rgba(0,220,255,0.08)" : "rgba(100,140,200,0.15)"}
      strokeWidth="0.5"
    />
  );
}

// ─── Telecom Pylon ────────────────────────────────────────────────────────────
function Pylon({ gx, gy, isDark, onEnter, onLeave }) {
  const base = iso(gx + 0.5, gy + 0.5, 0);
  const bx = base.x;
  const by = base.y;
  const stroke = isDark ? "#00DDFF" : "#1a6eb5";
  const strokeW = 1.5;
  const dim = isDark ? "rgba(0,170,220,0.4)" : "rgba(20,100,200,0.5)";

  // Tower legs - 4 legs converging to top
  const legs = [
    // [baseOffX, baseOffY, topOffX, topOffY]
    [-18, -4, -5, -180], // front-left leg
    [18, -4, 5, -180], // front-right leg
    [0, 12, -5, -180], // back-left leg
    [0, 12, 5, -180], // back-right leg (shares top with front-right)
  ];

  // Horizontal bracing at multiple heights
  const braces = [0.15, 0.35, 0.55, 0.75, 0.9];

  function legX(i, t) {
    return legs[i][0] + (legs[i][2] - legs[i][0]) * t;
  }
  function legY(i, t) {
    return legs[i][1] + (legs[i][3] - legs[i][1]) * t;
  }

  return (
    <g
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{ cursor: "pointer" }}
    >
      {/* Base platform */}
      <IsoBox
        gx={gx - 0.3}
        gy={gy - 0.3}
        gz={0}
        gw={1.6}
        gd={1.6}
        gh={0.2}
        topColor={isDark ? "#1a3050" : "#b0c4de"}
        leftColor={isDark ? "#0f1e32" : "#8fa8c8"}
        rightColor={isDark ? "#142540" : "#9ab5d0"}
      />

      {/* 4 tower legs */}
      {[0, 1].map((i) => (
        <line
          key={`leg${i}`}
          x1={bx + legs[i][0]}
          y1={by + legs[i][1]}
          x2={bx + legs[i][2]}
          y2={by + legs[i][3]}
          stroke={stroke}
          strokeWidth={strokeW}
          filter={`drop-shadow(0 0 3px ${stroke})`}
        />
      ))}
      <line
        x1={bx + 0}
        y1={by + 12}
        x2={bx + 0}
        y2={by - 180}
        stroke={stroke}
        strokeWidth={strokeW * 0.7}
        opacity={0.6}
        filter={`drop-shadow(0 0 3px ${stroke})`}
      />

      {/* Cross bracing */}
      {braces.map((t, i) => {
        const y0 = legs[0][1] + (legs[0][3] - legs[0][1]) * t;
        const x0 = legs[0][0] + (legs[0][2] - legs[0][0]) * t;
        const x1 = legs[1][0] + (legs[1][2] - legs[1][0]) * t;
        const backY = legs[2][1] + (legs[2][3] - legs[2][1]) * t;
        return (
          <g key={i}>
            <line
              x1={bx + x0}
              y1={by + y0}
              x2={bx + x1}
              y2={by + y0}
              stroke={dim}
              strokeWidth="1"
            />
            <line
              x1={bx + x0}
              y1={by + y0}
              x2={bx + 0}
              y2={by + backY}
              stroke={dim}
              strokeWidth="0.8"
              opacity="0.6"
            />
            <line
              x1={bx + x1}
              y1={by + y0}
              x2={bx + 0}
              y2={by + backY}
              stroke={dim}
              strokeWidth="0.8"
              opacity="0.6"
            />
          </g>
        );
      })}

      {/* Antenna mast */}
      <line
        x1={bx}
        y1={by - 180}
        x2={bx}
        y2={by - 230}
        stroke={stroke}
        strokeWidth="2"
        filter={`drop-shadow(0 0 5px ${stroke})`}
      />
      {/* Antenna arms */}
      <line
        x1={bx - 20}
        y1={by - 215}
        x2={bx + 20}
        y2={by - 215}
        stroke={stroke}
        strokeWidth="1.5"
      />
      <line
        x1={bx - 14}
        y1={by - 205}
        x2={bx + 14}
        y2={by - 205}
        stroke={stroke}
        strokeWidth="1.5"
      />
      <line
        x1={bx - 14}
        y1={by - 225}
        x2={bx + 14}
        y2={by - 225}
        stroke={stroke}
        strokeWidth="1.5"
      />

      {/* Blinking light */}
      <circle cx={bx} cy={by - 232} r={3} fill="#E63329">
        <animate
          attributeName="opacity"
          values="1;0.2;1"
          dur="1.5s"
          repeatCount="indefinite"
        />
      </circle>
    </g>
  );
}

// ─── Animated Flow Line ────────────────────────────────────────────────────────
function FlowLine({
  from,
  to,
  color = "#00DDFF",
  active = true,
  reverse = false,
}) {
  if (!active) return null;
  const f = iso(...from);
  const t = iso(...to);
  const mid = {
    x: (f.x + t.x) / 2,
    y: Math.min(f.y, t.y) - 20,
  };
  const d = `M${f.x.toFixed(1)},${f.y.toFixed(1)} Q${mid.x.toFixed(1)},${mid.y.toFixed(1)} ${t.x.toFixed(1)},${t.y.toFixed(1)}`;
  const animDir = reverse ? "100%;0%" : "0%;100%";
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth="1" opacity="0.3" />
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeDasharray="8 14"
        opacity="0.9"
        filter={`drop-shadow(0 0 4px ${color})`}
      >
        <animate
          attributeName="stroke-dashoffset"
          from={reverse ? "22" : "0"}
          to={reverse ? "0" : "22"}
          dur="1.2s"
          repeatCount="indefinite"
        />
      </path>
    </g>
  );
}

// ─── Solar Panel Array ─────────────────────────────────────────────────────────
function SolarArray({ gx, gy, count = 3, isDark, onEnter, onLeave }) {
  const panels = [];
  for (let i = 0; i < count; i++) {
    panels.push(
      <IsoBox
        key={i}
        gx={gx + i * 1.1}
        gy={gy}
        gz={0.8}
        gw={1}
        gd={0.1}
        gh={0.6}
        topColor={isDark ? "#1a3d6e" : "#2563af"}
        leftColor={isDark ? "#0f2445" : "#1a4f99"}
        rightColor={isDark ? "#142e57" : "#1e5aaa"}
        glowColor={isDark ? "rgba(59,130,246,0.6)" : undefined}
      />,
    );
  }
  return (
    <g
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{ cursor: "pointer" }}
    >
      {/* Panel base frame */}
      <IsoBox
        gx={gx - 0.1}
        gy={gy - 0.1}
        gz={0}
        gw={count * 1.1 + 0.2}
        gd={0.4}
        gh={0.8}
        topColor={isDark ? "#1a2535" : "#90a8c8"}
        leftColor={isDark ? "#101820" : "#7090b8"}
        rightColor={isDark ? "#141e2d" : "#7c9cc4"}
      />
      {panels}
      {/* Panel grid lines */}
      {Array.from({ length: count }, (_, i) => {
        const base = iso(gx + i * 1.1 + 0.5, gy, 1.4);
        return (
          <g key={`grid${i}`}>
            <circle
              cx={base.x}
              cy={base.y}
              r="2"
              fill={isDark ? "#3B82F6" : "#1e4fd6"}
              opacity="0.6"
            />
          </g>
        );
      })}
    </g>
  );
}

// ─── Equipment Label ───────────────────────────────────────────────────────────
function EquipLabel({ gx, gy, gz, label, color, isDark }) {
  const p = iso(gx, gy, gz);
  return (
    <text
      x={p.x}
      y={p.y - 6}
      textAnchor="middle"
      fontSize="9"
      fontFamily="'Space Grotesk', sans-serif"
      fontWeight="700"
      fill={color}
      opacity="0.85"
      style={{ pointerEvents: "none", userSelect: "none" }}
    >
      {label}
    </text>
  );
}

// ─── Hover Card ────────────────────────────────────────────────────────────────
function HoverCard({ equip, label, icon, pos, isDark }) {
  if (!equip || !pos) return null;
  const fields = [
    { k: "brand", l: "Marque" },
    { k: "model", l: "Modèle" },
    { k: "serialNumber", l: "N° série" },
    { k: "condition", l: "État" },
    { k: "power", l: "Puissance" },
    { k: "capacity", l: "Capacité" },
    { k: "outputVoltage", l: "Tension" },
    { k: "fuelLevel", l: "Carburant" },
    { k: "capacityAh", l: "Capacité Ah" },
    { k: "totalCapacityAmps", l: "Cap. totale" },
    { k: "modulesTotal", l: "Modules" },
  ].filter(({ k }) => equip[k] != null && equip[k] !== "");

  const ok = equip.isOperational !== false;
  const statusColor = ok ? "#4ADE80" : "#E63329";

  // Position card to avoid SVG edges
  let cardX = pos.x + 16;
  let cardY = pos.y - 20;
  if (cardX + 200 > SVG_W) cardX = pos.x - 216;
  if (cardY + 160 > SVG_H) cardY = pos.y - 160;
  if (cardY < 8) cardY = 8;

  return (
    <foreignObject
      x={cardX}
      y={cardY}
      width="200"
      height="200"
      style={{ overflow: "visible" }}
    >
      <div
        style={{
          background: isDark ? "rgba(10,22,38,0.97)" : "rgba(248,252,255,0.97)",
          border: `1px solid ${isDark ? "rgba(0,200,255,0.25)" : "rgba(100,150,220,0.4)"}`,
          borderLeft: `3px solid ${statusColor}`,
          borderRadius: "6px",
          padding: "10px 12px",
          boxShadow: isDark
            ? "0 4px 24px rgba(0,0,0,0.6), 0 0 12px rgba(0,200,255,0.1)"
            : "0 4px 20px rgba(0,0,0,0.15)",
          fontFamily: "'Space Grotesk', sans-serif",
          pointerEvents: "none",
          minWidth: "180px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginBottom: "8px",
          }}
        >
          <span style={{ fontSize: "14px" }}>{icon}</span>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 700,
              color: isDark ? "#e0eeff" : "#1a2840",
            }}
          >
            {label}
          </span>
          <span
            style={{
              marginLeft: "auto",
              fontSize: "8px",
              fontWeight: 700,
              padding: "1px 6px",
              borderRadius: "2px",
              color: statusColor,
              background: ok ? "rgba(74,222,128,0.1)" : "rgba(230,51,41,0.1)",
              border: `1px solid ${ok ? "rgba(74,222,128,0.3)" : "rgba(230,51,41,0.3)"}`,
            }}
          >
            {ok ? "OK" : "KO"}
          </span>
        </div>
        {fields.map(({ k, l }) => (
          <div
            key={k}
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "8px",
              marginBottom: "3px",
            }}
          >
            <span
              style={{ fontSize: "9px", color: isDark ? "#607090" : "#7090b0" }}
            >
              {l}
            </span>
            <span
              style={{
                fontSize: "9px",
                fontWeight: 600,
                color: isDark ? "#a0c0e0" : "#2a4060",
              }}
            >
              {String(equip[k])}
            </span>
          </div>
        ))}
        {equip.hasAnomaly && (
          <div
            style={{
              marginTop: "6px",
              padding: "3px 6px",
              background: "rgba(230,51,41,0.08)",
              border: "1px solid rgba(230,51,41,0.2)",
              borderRadius: "3px",
              fontSize: "9px",
              color: "#E63329",
            }}
          >
            Anomalie detectée
          </div>
        )}
      </div>
    </foreignObject>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────────
export default function AuditSite3DTab({ audit }) {
  const isDark =
    document.documentElement.classList.contains("dark") ||
    getComputedStyle(document.documentElement)
      .getPropertyValue("--bg-primary")
      .trim()
      .startsWith("#0");

  const [hovered, setHovered] = useState(null); // { key, x, y }

  const hover = useCallback((key, e) => {
    const rect = e.currentTarget.closest("svg")?.getBoundingClientRect();
    if (!rect) return;
    const svgX = (e.clientX - rect.left) * (SVG_W / rect.width);
    const svgY = (e.clientY - rect.top) * (SVG_H / rect.height);
    setHovered({ key, x: svgX, y: svgY });
  }, []);

  const unhover = useCallback(() => setHovered(null), []);

  const {
    generator,
    rectifier,
    battery,
    solar,
    fuelTank,
    earthing,
    compteurCIE,
  } = audit;

  // Equipment definitions: position, size, colors, label, icon
  const equipDefs = [
    {
      key: "generator",
      data: generator,
      label: "Groupe Electro.",
      icon: "⚡",
      gx: 1,
      gy: 6.5,
      gz: 0,
      gw: 2,
      gd: 1.2,
      gh: 1.2,
      topColor: isDark ? "#2d4a20" : "#5a8a3a",
      leftColor: isDark ? "#1a2d12" : "#3d6a28",
      rightColor: isDark ? "#22380f" : "#4d7a30",
      glow: "#4ADE80",
    },
    {
      key: "rectifier",
      data: rectifier,
      label: "Redresseur",
      icon: "🔌",
      gx: 7.5,
      gy: 2,
      gz: 0,
      gw: 0.7,
      gd: 0.7,
      gh: 2.5,
      topColor: isDark ? "#0f2d4a" : "#1a5080",
      leftColor: isDark ? "#071a2d" : "#0f3a60",
      rightColor: isDark ? "#0a2238" : "#124570",
      glow: "#06B6D4",
    },
    {
      key: "battery",
      data: battery,
      label: "Batteries",
      icon: "🔋",
      gx: 1.5,
      gy: 8.5,
      gz: 0,
      gw: 3,
      gd: 0.8,
      gh: 0.9,
      topColor: isDark ? "#1a3050" : "#2a5080",
      leftColor: isDark ? "#0f1e35" : "#1a3a60",
      rightColor: isDark ? "#142545" : "#224a70",
      glow: "#3B82F6",
    },
    {
      key: "fuelTank",
      data: fuelTank,
      label: "Cuve carburant",
      icon: "🛢️",
      gx: 7,
      gy: 6.5,
      gz: 0,
      gw: 1.2,
      gd: 0.8,
      gh: 1,
      topColor: isDark ? "#3d2a10" : "#8b5520",
      leftColor: isDark ? "#251a08" : "#6b3d10",
      rightColor: isDark ? "#301f0c" : "#7d4818",
      glow: "#F59E0B",
    },
    {
      key: "compteurCIE",
      data: compteurCIE,
      label: "Compteur CIE",
      icon: "📊",
      gx: 8,
      gy: 4.5,
      gz: 0,
      gw: 0.6,
      gd: 0.5,
      gh: 0.8,
      topColor: isDark ? "#2a1a40" : "#5a3080",
      leftColor: isDark ? "#1a1028" : "#3d1e60",
      rightColor: isDark ? "#221430" : "#4a2570",
      glow: "#A78BFA",
    },
    {
      key: "earthing",
      data: earthing,
      label: "Mise à la terre",
      icon: "🌍",
      gx: 3,
      gy: 9,
      gz: 0,
      gw: 0.6,
      gd: 0.4,
      gh: 0.4,
      topColor: isDark ? "#2a2010" : "#705030",
      leftColor: isDark ? "#1a1208" : "#503820",
      rightColor: isDark ? "#22180c" : "#604030",
      glow: "#A16207",
    },
  ];

  const FLOOR_SIZE = 11;
  const pylonGx = 4.3,
    pylonGy = 4.3;

  // Flows: [fromCenter, toCenter, color, active]
  const flows = [
    // CIE Meter → Rectifier (AC input)
    {
      from: [8.3, 4.75, 0.8],
      to: [7.85, 2.35, 1.5],
      color: "#A78BFA",
      active: !!compteurCIE && !!rectifier,
    },
    // Generator → Rectifier (backup)
    {
      from: [2, 7.1, 1.2],
      to: [7.85, 2.35, 1.2],
      color: "#4ADE80",
      active: !!generator && !!rectifier,
    },
    // Solar → Rectifier (solar input)
    {
      from: [1, 2.5, 1.5],
      to: [7.85, 2.35, 2],
      color: "#FCD34D",
      active: !!solar && !!rectifier,
    },
    // Rectifier → Battery (charging)
    {
      from: [7.85, 2.35, 0.8],
      to: [3, 8.9, 0.9],
      color: "#06B6D4",
      active: !!rectifier && !!battery,
    },
    // Rectifier → Pylon (transmission output)
    {
      from: [7.85, 2.35, 2.5],
      to: [pylonGx + 0.5, pylonGy + 0.5, 2],
      color: "#E63329",
      active: !!rectifier,
    },
  ];

  const activeEquip = equipDefs.find((e) => e.key === hovered?.key);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "16px 8px",
        background: "var(--bg-primary)",
        minHeight: "500px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "12px",
          fontSize: "11px",
          color: "var(--text-muted)",
        }}
      >
        <span style={{ color: "#00DDFF", fontSize: "14px" }}>◈</span>
        Vue 3D isométrique du site —
        <strong style={{ color: "var(--text-secondary)" }}>
          {audit.site?.name || "Site"}
        </strong>
        <span style={{ marginLeft: "8px", opacity: 0.6 }}>
          Survolez un équipement pour voir ses détails
        </span>
      </div>

      {/* Legend */}
      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "12px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {[
          { color: "#A78BFA", label: "Réseau CIE" },
          { color: "#4ADE80", label: "Génératrice" },
          { color: "#FCD34D", label: "Solaire" },
          { color: "#06B6D4", label: "Charge batteries" },
          { color: "#E63329", label: "Transmission" },
        ].map(({ color, label }) => (
          <div
            key={label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              fontSize: "9px",
              color: "var(--text-muted)",
            }}
          >
            <svg width="20" height="6">
              <line
                x1="0"
                y1="3"
                x2="20"
                y2="3"
                stroke={color}
                strokeWidth="1.8"
                strokeDasharray="4 3"
              />
            </svg>
            {label}
          </div>
        ))}
      </div>

      {/* SVG Scene */}
      <div
        style={{
          width: "100%",
          maxWidth: `${SVG_W}px`,
          borderRadius: "8px",
          overflow: "hidden",
          border: `1px solid ${isDark ? "rgba(0,200,255,0.12)" : "rgba(100,150,220,0.25)"}`,
          boxShadow: isDark
            ? "0 0 40px rgba(0,0,0,0.5)"
            : "0 4px 24px rgba(0,0,0,0.1)",
          position: "relative",
        }}
      >
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          width="100%"
          style={{ display: "block" }}
        >
          {/* Background */}
          <defs>
            <radialGradient id="bgGrad" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor={isDark ? "#0d1e30" : "#e8f0ff"} />
              <stop offset="100%" stopColor={isDark ? "#050d16" : "#c8d8f0"} />
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <rect width={SVG_W} height={SVG_H} fill="url(#bgGrad)" />

          {/* Floor grid */}
          {Array.from({ length: FLOOR_SIZE }, (_, gy) =>
            Array.from({ length: FLOOR_SIZE }, (_, gx) => (
              <FloorTile key={`${gx}-${gy}`} gx={gx} gy={gy} isDark={isDark} />
            )),
          )}

          {/* Solar panels (drawn before pylon so pylon is on top) */}
          {solar && (
            <SolarArray
              gx={0.5}
              gy={2}
              count={3}
              isDark={isDark}
              onEnter={(e) => hover("solar", e)}
              onLeave={unhover}
            />
          )}
          {solar && (
            <EquipLabel
              gx={2}
              gy={2}
              gz={2.2}
              label="Solaire"
              color={isDark ? "#FCD34D" : "#b45309"}
              isDark={isDark}
            />
          )}

          {/* Equipment boxes */}
          {equipDefs.map((eq) => {
            if (eq.key === "solar") return null; // handled above
            const isHov = hovered?.key === eq.key;
            const exists = !!eq.data;
            return (
              <g key={eq.key}>
                <IsoBox
                  gx={eq.gx}
                  gy={eq.gy}
                  gz={eq.gz}
                  gw={eq.gw}
                  gd={eq.gd}
                  gh={eq.gh}
                  topColor={eq.topColor}
                  leftColor={eq.leftColor}
                  rightColor={eq.rightColor}
                  glowColor={
                    isHov ? eq.glow : exists ? `${eq.glow}80` : undefined
                  }
                  opacity={exists ? 1 : 0.3}
                  onMouseEnter={exists ? (e) => hover(eq.key, e) : undefined}
                  onMouseLeave={exists ? unhover : undefined}
                />
                {exists && (
                  <EquipLabel
                    gx={eq.gx + eq.gw / 2}
                    gy={eq.gy + eq.gd / 2}
                    gz={eq.gz + eq.gh + 0.3}
                    label={eq.label}
                    color={eq.glow}
                    isDark={isDark}
                  />
                )}
              </g>
            );
          })}

          {/* Pylon */}
          <Pylon
            gx={pylonGx}
            gy={pylonGy}
            isDark={isDark}
            onEnter={(e) => hover("pylon", e)}
            onLeave={unhover}
          />

          {/* Flow lines */}
          {flows.map((f, i) => (
            <FlowLine
              key={i}
              from={f.from}
              to={f.to}
              color={f.color}
              active={f.active}
            />
          ))}

          {/* Hover card */}
          {hovered && activeEquip && (
            <HoverCard
              equip={activeEquip.data}
              label={activeEquip.label}
              icon={activeEquip.icon}
              pos={hovered}
              isDark={isDark}
            />
          )}
          {hovered?.key === "pylon" && (
            <HoverCard
              equip={{
                brand: audit.site?.configuration || "Tour GSM",
                model: audit.site?.siteType || "—",
                condition: audit.site?.status || "—",
                isOperational: audit.site?.status !== "critical",
              }}
              label="Pylône / Tour"
              icon="📡"
              pos={hovered}
              isDark={isDark}
            />
          )}
        </svg>
      </div>

      {/* Equipment status row */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          marginTop: "14px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {[
          { key: "generator", label: "Groupe élec.", icon: "⚡" },
          { key: "rectifier", label: "Redresseur", icon: "🔌" },
          { key: "battery", label: "Batteries", icon: "🔋" },
          { key: "solar", label: "Solaire", icon: "☀️" },
          { key: "fuelTank", label: "Cuve", icon: "🛢️" },
          { key: "earthing", label: "Terre", icon: "🌍" },
          { key: "compteurCIE", label: "CIE", icon: "📊" },
        ].map(({ key, label, icon }) => {
          const data = audit[key];
          const ok = data?.isOperational !== false;
          return (
            <div
              key={key}
              style={{
                padding: "5px 10px",
                borderRadius: "4px",
                fontSize: "9px",
                fontWeight: 600,
                fontFamily: "'Space Grotesk', sans-serif",
                background: data
                  ? ok
                    ? "rgba(74,222,128,0.08)"
                    : "rgba(230,51,41,0.08)"
                  : "rgba(128,128,128,0.08)",
                border: `1px solid ${data ? (ok ? "rgba(74,222,128,0.25)" : "rgba(230,51,41,0.25)") : "rgba(128,128,128,0.2)"}`,
                color: data
                  ? ok
                    ? "#4ADE80"
                    : "#E63329"
                  : "var(--text-muted)",
                cursor: "default",
              }}
            >
              {icon} {label} {data ? (ok ? "✓" : "✕") : "—"}
            </div>
          );
        })}
      </div>
    </div>
  );
}
