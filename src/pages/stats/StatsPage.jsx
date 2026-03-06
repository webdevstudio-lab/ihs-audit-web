import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { statsApi } from "../../api/stats.api.js";
import { useUiStore } from "../../store/ui.store.js";
import StatsNav, { VIEWS } from "./components/StatsNav.jsx";
import StatsKpis from "./components/StatsKpis.jsx";
import IaPanel from "./components/IaPanel.jsx";
import ClientsView from "./components/views/ClientsView.jsx";
import ZonesView from "./components/views/ZonesView.jsx";
import TypologyView from "./components/views/TypologyView.jsx";
import SolarView from "./components/views/SolarView.jsx";
import CriticalityView from "./components/views/CriticalityView.jsx";
import EquipmentView from "./components/views/EquipmentView.jsx";

const SOLAR_TYPOLOGIES = [
  "grid_6kw_solar_acdg",
  "grid_6kw_solar_dcdg",
  "grid_12kw_solar_acdg",
  "grid_12kw_solar_dcdg",
  "solar_6kw_only",
  "solar_12kw_only",
];
const TYPO_LABELS = {
  grid_only: "Grid Only",
  grid_acdg: "Grid+ACDG",
  grid_6kw_solar_acdg: "6kW Sol+ACDG",
  grid_6kw_solar_dcdg: "6kW Sol+DCDG",
  grid_12kw_solar_acdg: "12kW Sol+ACDG",
  grid_12kw_solar_dcdg: "12kW Sol+DCDG",
  gen_only: "Gen Only",
  solar_6kw_only: "Sol 6kW",
  solar_12kw_only: "Sol 12kW",
};

export default function StatsPage() {
  const { theme } = useUiStore();
  const isDark = theme === "dark";
  const [activeView, setActiveView] = useState("clients");

  const bg = isDark ? "#08101A" : "#F8FAFC";
  const card = isDark ? "rgba(15,28,44,0.95)" : "rgba(255,255,255,0.98)";
  const border = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const textP = isDark ? "#F0F6FF" : "#1F2937";
  const textS = isDark ? "#8BA3BE" : "#6B7280";

  const { data: clients = [] } = useQuery({
    queryKey: ["stats-clients"],
    queryFn: () => statsApi.clients().then((r) => r.data.data),
    staleTime: 60000,
  });
  const { data: zones = [] } = useQuery({
    queryKey: ["stats-zones"],
    queryFn: () => statsApi.zones().then((r) => r.data.data),
    staleTime: 60000,
  });
  const { data: typology = [] } = useQuery({
    queryKey: ["stats-typology"],
    queryFn: () => statsApi.typology().then((r) => r.data.data),
    staleTime: 60000,
  });
  const { data: criticality = [] } = useQuery({
    queryKey: ["stats-criticality"],
    queryFn: () => statsApi.criticality().then((r) => r.data.data),
    staleTime: 60000,
  });
  const { data: global = {} } = useQuery({
    queryKey: ["stats-global"],
    queryFn: () => statsApi.global().then((r) => r.data.data),
    staleTime: 60000,
  });

  const solarData = useMemo(() => {
    const solar = typology.filter((t) => SOLAR_TYPOLOGIES.includes(t.typology));
    const nonSolar = typology.filter(
      (t) => !SOLAR_TYPOLOGIES.includes(t.typology),
    );
    return {
      pie: [
        {
          name: "Avec solaire",
          value: solar.reduce((s, t) => s + t.total, 0),
          color: "#4ADE80",
        },
        {
          name: "Sans solaire",
          value: nonSolar.reduce((s, t) => s + t.total, 0),
          color: "#6B7280",
        },
      ],
      breakdown: solar.map((t) => ({
        name: TYPO_LABELS[t.typology] || t.typology,
        total: t.total,
        critical: t.critical,
      })),
    };
  }, [typology]);

  const statsData = { global, clients, zones, typology, criticality };
  const viewTitle = VIEWS.find((v) => v.id === activeView)?.label ?? "";

  const viewProps = { card, border, textP, textS, isDark };

  return (
    <div
      style={{
        display: "flex",
        flex: 1,
        minHeight: 0,
        overflow: "hidden",
        background: bg,
        fontFamily: "'Space Grotesk', sans-serif",
      }}
    >
      {/* Gauche : nav + KPIs */}
      <div
        style={{
          width: "190px",
          flexShrink: 0,
          borderRight: `1px solid ${border}`,
          display: "flex",
          flexDirection: "column",
          padding: "16px 12px",
          overflowY: "auto",
        }}
      >
        <StatsNav
          activeView={activeView}
          setActiveView={setActiveView}
          isDark={isDark}
          border={border}
        />
        <StatsKpis global={global} isDark={isDark} border={border} />
      </div>

      {/* Centre : contenu */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px", minWidth: 0 }}>
        <div
          style={{
            fontSize: "16px",
            fontWeight: 700,
            color: textP,
            marginBottom: "4px",
          }}
        >
          {viewTitle}
        </div>
        <div style={{ fontSize: "11px", color: textS, marginBottom: "20px" }}>
          Données en temps réel — IPT PowerTech
        </div>

        {activeView === "clients" && (
          <ClientsView clients={clients} {...viewProps} />
        )}
        {activeView === "zones" && <ZonesView zones={zones} {...viewProps} />}
        {activeView === "typology" && (
          <TypologyView typology={typology} {...viewProps} />
        )}
        {activeView === "solar" && (
          <SolarView data={solarData} {...viewProps} />
        )}
        {activeView === "criticality" && (
          <CriticalityView criticality={criticality} {...viewProps} />
        )}
        {activeView === "equipment" && <EquipmentView {...viewProps} />}
      </div>

      {/* Droite : IA */}
      <IaPanel statsData={statsData} isDark={isDark} border={border} />
    </div>
  );
}
