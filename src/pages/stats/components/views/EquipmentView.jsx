import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { statsApi } from "../../../../api/stats.api.js";
import StatCard from "../StatCard.jsx";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const CONDITION_COLORS = {
  excellent: "#4ADE80",
  good: "#22D3EE",
  fair: "#F59E0B",
  poor: "#F97316",
  critical: "#E63329",
  unknown: "#6B7280",
};

const EQUIP_TABS = [
  { id: "rectifier", label: "Redresseurs" },
  { id: "generator", label: "Groupes élec." },
  { id: "battery", label: "Batteries" },
  { id: "solar", label: "Solaire" },
];

const STATUS_COLORS = {
  pending: "#6B7280",
  in_progress: "#F59E0B",
  completed: "#4ADE80",
  critical: "#E63329",
};

export default function EquipmentView({ card, border, textP, textS, isDark }) {
  const [activeTab, setActiveTab] = useState("rectifier");
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedCondition, setSelectedCondition] = useState(null);

  const tooltipStyle = {
    background: isDark ? "#0F1C2C" : "#fff",
    border: `1px solid ${border}`,
    borderRadius: "4px",
    fontSize: "11px",
  };

  // Stats globales équipements
  const { data: equipStats, isLoading: loadingStats } = useQuery({
    queryKey: ["stats-equipment"],
    queryFn: () => statsApi.equipment().then((r) => r.data.data),
    staleTime: 120000,
  });

  // Recherche sites par équipement
  const { data: sites = [], isLoading: loadingSites } = useQuery({
    queryKey: [
      "stats-equipment-search",
      activeTab,
      selectedBrand,
      selectedCondition,
    ],
    queryFn: () =>
      statsApi
        .equipmentSearch({
          type: activeTab,
          brand: selectedBrand || undefined,
          condition: selectedCondition || undefined,
        })
        .then((r) => r.data.data),
    enabled: !!(selectedBrand || selectedCondition),
    staleTime: 60000,
  });

  const clearFilter = () => {
    setSelectedBrand(null);
    setSelectedCondition(null);
  };

  if (loadingStats)
    return (
      <div style={{ color: textS, fontSize: "12px", padding: "20px" }}>
        Chargement...
      </div>
    );

  const eq =
    equipStats?.[
      activeTab === "rectifier"
        ? "rectifiers"
        : activeTab === "generator"
          ? "generators"
          : activeTab === "battery"
            ? "batteries"
            : "solar"
    ] ?? {};

  const byBrand = eq.byBrand ?? [];
  const byCondition = eq.byCondition ?? [];

  return (
    <>
      {/* Tabs */}
      <div style={{ display: "flex", gap: "6px", marginBottom: "16px" }}>
        {EQUIP_TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => {
              setActiveTab(t.id);
              clearFilter();
            }}
            style={{
              padding: "6px 14px",
              borderRadius: "3px",
              border: `1px solid ${activeTab === t.id ? "#E63329" : border}`,
              background:
                activeTab === t.id ? "rgba(230,51,41,0.12)" : "transparent",
              color: activeTab === t.id ? "#E63329" : textS,
              fontSize: "11px",
              fontWeight: activeTab === t.id ? 700 : 500,
              cursor: "pointer",
              transition: "all 0.12s",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* KPIs rapides */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "8px",
          marginBottom: "16px",
        }}
      >
        {[
          { label: "Total audités", value: eq.total ?? 0, color: textP },
          {
            label: "Opérationnels",
            value: eq.operational ?? 0,
            color: "#4ADE80",
          },
          {
            label:
              activeTab === "battery"
                ? "Gonflées"
                : activeTab === "solar"
                  ? "Panneaux cassés"
                  : "Non opérationnels",
            value:
              activeTab === "battery"
                ? eq.swollen
                : activeTab === "solar"
                  ? eq.withBrokenPanels
                  : (eq.nonOperational ?? 0),
            color: "#E63329",
          },
          {
            label: "Vétustes (>10 ans)",
            value: eq.obsolete ?? "—",
            color: "#F59E0B",
          },
        ].map(({ label, value, color }) => (
          <div
            key={label}
            style={{
              background: card,
              border: `1px solid ${border}`,
              borderRadius: "6px",
              padding: "12px",
            }}
          >
            <div style={{ fontSize: "9px", color: textS, marginBottom: "4px" }}>
              {label}
            </div>
            <div
              style={{
                fontSize: "22px",
                fontWeight: 700,
                color,
                lineHeight: 1,
              }}
            >
              {value ?? "—"}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}
      >
        {/* Graphe par marque — cliquable */}
        <StatCard
          title="Par marque"
          subtitle="Cliquer sur une barre pour filtrer les sites"
          card={card}
          border={border}
          textP={textP}
          textS={textS}
        >
          {byBrand.length === 0 ? (
            <div style={{ color: textS, fontSize: "11px" }}>Aucune donnée</div>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={byBrand}
                layout="vertical"
                onClick={(e) => {
                  if (e?.activePayload?.[0]) {
                    const b = e.activePayload[0].payload.brand;
                    setSelectedBrand(selectedBrand === b ? null : b);
                    setSelectedCondition(null);
                  }
                }}
              >
                <XAxis
                  type="number"
                  tick={{ fontSize: 9, fill: textS }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  dataKey="brand"
                  type="category"
                  tick={{ fontSize: 9, fill: textS }}
                  axisLine={false}
                  tickLine={false}
                  width={70}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar
                  dataKey="count"
                  name="Sites"
                  radius={[0, 2, 2, 0]}
                  cursor="pointer"
                >
                  {byBrand.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={
                        selectedBrand === entry.brand ? "#E63329" : "#06B6D4"
                      }
                      opacity={
                        selectedBrand && selectedBrand !== entry.brand ? 0.4 : 1
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </StatCard>

        {/* Graphe par condition — cliquable */}
        <StatCard
          title="Par état"
          subtitle="Cliquer sur un secteur pour filtrer"
          card={card}
          border={border}
          textP={textP}
          textS={textS}
        >
          {byCondition.length === 0 ? (
            <div style={{ color: textS, fontSize: "11px" }}>Aucune donnée</div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <ResponsiveContainer width={160} height={160}>
                <PieChart
                  onClick={(e) => {
                    if (e?.activePayload?.[0]) {
                      const c = e.activePayload[0].payload.condition;
                      setSelectedCondition(selectedCondition === c ? null : c);
                      setSelectedBrand(null);
                    }
                  }}
                >
                  <Pie
                    data={byCondition}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    dataKey="count"
                    nameKey="condition"
                    paddingAngle={2}
                    cursor="pointer"
                  >
                    {byCondition.map((entry, i) => (
                      <Cell
                        key={i}
                        fill={CONDITION_COLORS[entry.condition] || "#8BA3BE"}
                        opacity={
                          selectedCondition &&
                          selectedCondition !== entry.condition
                            ? 0.4
                            : 1
                        }
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v, n, p) => [v, p.payload.condition]}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div
                style={{ display: "flex", flexDirection: "column", gap: "6px" }}
              >
                {byCondition.map((c) => (
                  <div
                    key={c.condition}
                    onClick={() => {
                      setSelectedCondition(
                        selectedCondition === c.condition ? null : c.condition,
                      );
                      setSelectedBrand(null);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      cursor: "pointer",
                      opacity:
                        selectedCondition && selectedCondition !== c.condition
                          ? 0.4
                          : 1,
                    }}
                  >
                    <div
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: CONDITION_COLORS[c.condition] || "#8BA3BE",
                      }}
                    />
                    <span style={{ fontSize: "10px", color: textP }}>
                      {c.condition}
                    </span>
                    <span
                      style={{
                        fontSize: "10px",
                        color: textS,
                        fontWeight: 700,
                      }}
                    >
                      {c.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </StatCard>
      </div>

      {/* Liste des sites filtrés */}
      {(selectedBrand || selectedCondition) && (
        <StatCard
          title={`Sites — ${selectedBrand ? `Marque: ${selectedBrand}` : ""} ${selectedCondition ? `État: ${selectedCondition}` : ""}`}
          subtitle={`${sites.length} site(s) trouvé(s)`}
          card={card}
          border={border}
          textP={textP}
          textS={textS}
          action={
            <button
              onClick={clearFilter}
              style={{
                padding: "3px 10px",
                background: "none",
                border: `1px solid ${border}`,
                borderRadius: "3px",
                color: textS,
                fontSize: "10px",
                cursor: "pointer",
              }}
            >
              ✕ Effacer
            </button>
          }
        >
          {loadingSites ? (
            <div style={{ color: textS, fontSize: "11px" }}>Recherche...</div>
          ) : sites.length === 0 ? (
            <div style={{ color: textS, fontSize: "11px" }}>
              Aucun site trouvé
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                maxHeight: "320px",
                overflowY: "auto",
              }}
            >
              {sites.map(({ site, equipment }, i) => (
                <div
                  key={i}
                  style={{
                    padding: "10px 12px",
                    background: isDark
                      ? "rgba(255,255,255,0.03)"
                      : "rgba(0,0,0,0.02)",
                    border: `1px solid ${border}`,
                    borderRadius: "4px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    borderLeft: `3px solid ${STATUS_COLORS[site.status] || "#6B7280"}`,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        color: textP,
                      }}
                    >
                      {site.name}
                    </div>
                    <div
                      style={{
                        fontSize: "9px",
                        color: textS,
                        marginTop: "2px",
                      }}
                    >
                      {site.code} · {site.city} · {site.zone}
                    </div>
                    <div
                      style={{
                        fontSize: "9px",
                        color: textS,
                        marginTop: "2px",
                      }}
                    >
                      {equipment.brand}{" "}
                      {equipment.model ? `— ${equipment.model}` : ""}
                    </div>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                      gap: "4px",
                    }}
                  >
                    {site.lastAuditScore != null && (
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 700,
                          color:
                            site.lastAuditScore > 70
                              ? "#4ADE80"
                              : site.lastAuditScore > 40
                                ? "#F59E0B"
                                : "#E63329",
                        }}
                      >
                        {site.lastAuditScore}/100
                      </span>
                    )}
                    <span
                      style={{
                        fontSize: "8px",
                        fontWeight: 600,
                        padding: "2px 6px",
                        borderRadius: "2px",
                        textTransform: "uppercase",
                        background: `${CONDITION_COLORS[equipment.condition] || "#6B7280"}20`,
                        color: CONDITION_COLORS[equipment.condition] || textS,
                      }}
                    >
                      {equipment.condition || "—"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </StatCard>
      )}
    </>
  );
}
