import { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { auditsApi } from "../../../api/audits.api.js";
import "leaflet/dist/leaflet.css";

const STATUS_CFG = {
  pending: { color: "#6B7280", label: "En attente", glow: "none" },
  in_progress: {
    color: "#F59E0B",
    label: "En cours",
    glow: "rgba(245,158,11,0.5)",
  },
  completed: {
    color: "#4ADE80",
    label: "Audité",
    glow: "rgba(74,222,128,0.4)",
  },
  critical: {
    color: "#E63329",
    label: "Critique",
    glow: "rgba(230,51,41,0.6)",
  },
};

const CLIENT_COLORS = {
  MTN: {
    bg: "rgba(255,204,0,0.15)",
    color: "#FFCC00",
    border: "rgba(255,204,0,0.3)",
  },
  Orange: {
    bg: "rgba(255,120,0,0.15)",
    color: "#FF7800",
    border: "rgba(255,120,0,0.3)",
  },
  Moov: {
    bg: "rgba(6,182,212,0.15)",
    color: "#06B6D4",
    border: "rgba(6,182,212,0.3)",
  },
};

const TILE_URLS = {
  dark: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
  light: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
};

const CI_CENTER = [7.54, -5.55];

const TYPOLOGY_OPTS = [
  { val: "all", label: "Toutes typologies" },
  { val: "grid_only", label: "Grid Only" },
  { val: "grid_acdg", label: "Grid — ACDG" },
  { val: "grid_6kw_solar_acdg", label: "Grid + 6KW Solar — ACDG" },
  { val: "grid_6kw_solar_dcdg", label: "Grid + 6KW Solar — DCDG" },
  { val: "grid_12kw_solar_acdg", label: "Grid + 12KW Solar — ACDG" },
  { val: "grid_12kw_solar_dcdg", label: "Grid + 12KW Solar — DCDG" },
  { val: "gen_only", label: "Gen Only" },
  { val: "solar_6kw_only", label: "6KW Solar Only" },
  { val: "solar_12kw_only", label: "12KW Solar Only" },
];

const CONFIG_OPTS = [
  { val: "all", label: "Toutes configs" },
  { val: "outdoor", label: "Outdoor" },
  { val: "indoor", label: "Indoor" },
];

const SITE_TYPE_OPTS = [
  { val: "all", label: "Tous types" },
  { val: "rooftop", label: "Rooftop" },
  { val: "greenfield", label: "Greenfield" },
];

const CLIENT_OPTS = [
  { val: "all", label: "Tous clients" },
  { val: "MTN", label: "MTN" },
  { val: "Orange", label: "Orange" },
  { val: "Moov", label: "Moov" },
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

const TYPOLOGY_LABEL = {
  grid_only: "Grid Only",
  grid_acdg: "Grid — ACDG",
  grid_6kw_solar_acdg: "Grid + 6KW Solar — ACDG",
  grid_6kw_solar_dcdg: "Grid + 6KW Solar — DCDG",
  grid_12kw_solar_acdg: "Grid + 12KW Solar — ACDG",
  grid_12kw_solar_dcdg: "Grid + 12KW Solar — DCDG",
  gen_only: "Gen Only",
  solar_6kw_only: "6KW Solar Only",
  solar_12kw_only: "12KW Solar Only",
};

export default function DashboardMap({
  sites = [],
  allSites = [],
  sitesWithGPS = [],
  sitesWithoutGPS = 0,
  filterStatus,
  setFilterStatus,
  search,
  setSearch,
  theme,
}) {
  const mapDivRef = useRef(null);
  const leafletRef = useRef(null);
  const tileRef = useRef(null);
  const markersRef = useRef([]);
  const hideTimerRef = useRef(null);
  const overMarkerRef = useRef(false);
  const overTooltipRef = useRef(false);

  const [filterClient, setFilterClient] = useState("all");
  const [filterZone, setFilterZone] = useState("all");
  const [filterTypo, setFilterTypo] = useState("all");
  const [filterConfig, setFilterConfig] = useState("all");
  const [filterSiteType, setFilterSiteType] = useState("all");
  const [showAdvanced, setShowAdvanced] = useState(false);

  // tooltip = { site, x, y, locked }
  // locked = true → affiché par clic, reste jusqu'à fermeture explicite
  const [tooltip, setTooltip] = useState(null);

  const navigate = useNavigate();
  const isDark = theme === "dark";

  const handleViewReport = useCallback(
    async (siteId) => {
      try {
        const res = await auditsApi.list({ siteId, limit: 1 });
        const audits = res.data?.data ?? [];
        if (audits.length > 0) {
          const audit = audits[0];
          if (audit.status === "submitted" || audit.status === "validated") {
            navigate(`/audits/${audit._id}`);
          } else {
            navigate("/audits/unavailable");
          }
        } else {
          navigate("/audits/unavailable");
        }
      } catch {
        navigate("/audits/unavailable");
      }
    },
    [navigate],
  );

  const filteredSites = (sites || []).filter((s) => {
    if (filterClient !== "all" && !(s.clients || []).includes(filterClient))
      return false;
    if (filterZone !== "all" && s.zone !== filterZone) return false;
    if (filterTypo !== "all" && s.typology !== filterTypo) return false;
    if (filterConfig !== "all" && s.configuration !== filterConfig)
      return false;
    if (filterSiteType !== "all" && s.siteType !== filterSiteType) return false;
    return true;
  });

  const tryHide = useCallback(() => {
    clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      // Ne cache pas si verrouillé ou si souris encore sur marker/tooltip
      setTooltip((prev) => {
        if (prev?.locked) return prev;
        if (overMarkerRef.current || overTooltipRef.current) return prev;
        return null;
      });
    }, 80);
  }, []);

  /* ── Init carte ─────────────────────────────────────── */
  useEffect(() => {
    let cancelled = false;
    async function init() {
      const L = await import("leaflet");
      if (cancelled || !mapDivRef.current || leafletRef.current) return;

      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const map = L.map(mapDivRef.current, {
        center: CI_CENTER,
        zoom: 7,
        zoomControl: false,
        attributionControl: true,
      });

      tileRef.current = L.tileLayer(
        theme === "dark" ? TILE_URLS.dark : TILE_URLS.light,
        { maxZoom: 19, attribution: "© CartoDB" },
      ).addTo(map);

      L.control.zoom({ position: "bottomright" }).addTo(map);

      map.getContainer().addEventListener("mouseleave", () => {
        overMarkerRef.current = false;
        tryHide();
      });

      // Clic sur la carte (fond) → déverrouille et ferme
      map.on("click", () => {
        overMarkerRef.current = false;
        overTooltipRef.current = false;
        clearTimeout(hideTimerRef.current);
        setTooltip(null);
      });

      leafletRef.current = map;
    }
    init();
    return () => {
      cancelled = true;
      clearTimeout(hideTimerRef.current);
      if (leafletRef.current) {
        leafletRef.current.remove();
        leafletRef.current = null;
        tileRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => leafletRef.current?.invalidateSize(), 120);
    return () => clearTimeout(t);
  });

  useEffect(() => {
    if (!tileRef.current) return;
    tileRef.current.setUrl(theme === "dark" ? TILE_URLS.dark : TILE_URLS.light);
  }, [theme]);

  /* ── Marqueurs ──────────────────────────────────────── */
  useEffect(() => {
    async function update() {
      if (!leafletRef.current) return;
      const L = await import("leaflet");

      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];

      filteredSites.forEach((site) => {
        if (!site.coordinates?.lat || !site.coordinates?.lng) return;
        if (site.coordinates.lat === 0 && site.coordinates.lng === 0) return;

        const cfg = STATUS_CFG[site.status] || STATUS_CFG.pending;
        const pulse =
          site.status === "critical" || site.status === "in_progress";

        const icon = L.divIcon({
          className: "",
          html: `
            <div style="position:relative;width:20px;height:20px;cursor:pointer">
              ${
                pulse
                  ? `
                <div style="position:absolute;top:50%;left:50%;width:28px;height:28px;border-radius:50%;
                  border:1.5px solid ${cfg.color};transform:translate(-50%,-50%);
                  animation:iptRing 2.5s ease-out infinite;pointer-events:none;"></div>
                <div style="position:absolute;top:50%;left:50%;width:42px;height:42px;border-radius:50%;
                  border:1px solid ${cfg.color};transform:translate(-50%,-50%);
                  animation:iptRing 2.5s ease-out 0.9s infinite;pointer-events:none;"></div>
              `
                  : ""
              }
              <div style="position:absolute;top:50%;left:50%;width:12px;height:12px;border-radius:50%;
                background:${cfg.color};border:2px solid rgba(255,255,255,0.85);
                box-shadow:${cfg.glow !== "none" ? `0 0 8px ${cfg.glow},0 0 16px ${cfg.glow}` : "0 1px 4px rgba(0,0,0,0.4)"};
                transform:translate(-50%,-50%);"></div>
              <div style="
                position:absolute;top:14px;left:50%;transform:translateX(-50%);
                white-space:nowrap;font-family:'Space Grotesk',sans-serif;
                font-size:9px;font-weight:700;
                color:${isDark ? "#F0F6FF" : "#1F2937"};
                background:${isDark ? "rgba(8,16,26,0.82)" : "rgba(255,255,255,0.88)"};
                padding:1px 5px;border-radius:2px;pointer-events:none;
                border:1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"};
              ">${site.code}</div>
            </div>
          `,
          iconSize: [20, 20],
          iconAnchor: [10, 10],
        });

        const marker = L.marker([site.coordinates.lat, site.coordinates.lng], {
          icon,
        });

        // SURVOL → tooltip flottant (non verrouillé)
        marker.on("mouseover", function (e) {
          overMarkerRef.current = true;
          clearTimeout(hideTimerRef.current);
          const pt = leafletRef.current.latLngToContainerPoint(e.latlng);
          setTooltip((prev) => {
            // Si un tooltip verrouillé d'un autre site est affiché, on le garde
            if (prev?.locked && prev.site._id !== site._id) return prev;
            return { site, x: pt.x, y: pt.y, locked: false };
          });
        });

        marker.on("mousemove", function (e) {
          overMarkerRef.current = true;
          clearTimeout(hideTimerRef.current);
          const pt = leafletRef.current.latLngToContainerPoint(e.latlng);
          setTooltip((prev) => {
            if (prev?.locked && prev.site._id !== site._id) return prev;
            return prev
              ? { ...prev, x: pt.x, y: pt.y }
              : { site, x: pt.x, y: pt.y, locked: false };
          });
        });

        marker.on("mouseout", function () {
          overMarkerRef.current = false;
          tryHide();
        });

        // CLIC → verrouille le tooltip sur ce site
        marker.on("click", function (e) {
          L.DomEvent.stopPropagation(e); // empêche le clic de buller sur la map
          overMarkerRef.current = true;
          clearTimeout(hideTimerRef.current);
          const pt = leafletRef.current.latLngToContainerPoint(e.latlng);
          setTooltip({ site, x: pt.x, y: pt.y, locked: true });
        });

        marker.addTo(leafletRef.current);
        markersRef.current.push(marker);
      });
    }
    update();
  }, [filteredSites, theme, isDark]);

  /* ── Styles ─────────────────────────────────────────── */
  const btnBase = (active) => ({
    padding: "5px 11px",
    background: active
      ? "rgba(230,51,41,0.14)"
      : isDark
        ? "rgba(8,16,26,0.88)"
        : "rgba(255,255,255,0.94)",
    backdropFilter: "blur(12px)",
    border: `1px solid ${active ? "rgba(230,51,41,0.5)" : isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)"}`,
    borderRadius: "3px",
    fontSize: "10px",
    fontWeight: 600,
    color: active ? "#E63329" : isDark ? "#8BA3BE" : "#374151",
    cursor: "pointer",
    fontFamily: "'Space Grotesk',sans-serif",
    transition: "all 0.15s",
  });

  const selectBase = {
    background: isDark ? "rgba(8,16,26,0.88)" : "rgba(255,255,255,0.94)",
    backdropFilter: "blur(12px)",
    border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)"}`,
    borderRadius: "3px",
    fontSize: "10px",
    fontWeight: 500,
    color: isDark ? "#8BA3BE" : "#374151",
    cursor: "pointer",
    fontFamily: "'Space Grotesk',sans-serif",
    padding: "5px 8px",
    outline: "none",
  };

  const advFilters = [
    filterClient,
    filterZone,
    filterTypo,
    filterConfig,
    filterSiteType,
  ];
  const hasAdvancedFilter = advFilters.some((v) => v !== "all");

  const FILTERS_STATUS = [
    { val: "all", label: "Tous" },
    { val: "critical", label: "⚠ Critiques" },
    { val: "in_progress", label: "● En cours" },
    { val: "pending", label: "◌ En attente" },
    { val: "completed", label: "✓ Complétés" },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <style>{`
        @keyframes iptRing {
          0%   { transform:translate(-50%,-50%) scale(0.4); opacity:0.8; }
          100% { transform:translate(-50%,-50%) scale(1.8); opacity:0;   }
        }
        @keyframes fadeInTooltip {
          from { opacity:0; transform:translateY(3px); }
          to   { opacity:1; transform:translateY(0);   }
        }
        .ipt-popup-dark .leaflet-popup-content-wrapper {
          background:rgba(8,16,26,0.97)!important;border:1px solid rgba(255,255,255,0.1)!important;
          border-radius:6px!important;box-shadow:0 24px 64px rgba(0,0,0,0.75)!important;
          backdrop-filter:blur(24px);padding:14px!important;
        }
        .ipt-popup-dark .leaflet-popup-tip-container{display:none}
        .ipt-popup-dark .leaflet-popup-close-button{color:#6B7280!important;top:10px!important;right:10px!important;font-size:16px!important;}
        .ipt-popup-dark .leaflet-popup-content{margin:0!important;}
        .ipt-popup-light .leaflet-popup-content-wrapper {
          background:rgba(255,255,255,0.99)!important;border:1px solid rgba(0,0,0,0.1)!important;
          border-radius:6px!important;box-shadow:0 12px 40px rgba(0,0,0,0.15)!important;padding:14px!important;
        }
        .ipt-popup-light .leaflet-popup-tip-container{display:none}
        .ipt-popup-light .leaflet-popup-close-button{color:#9CA3AF!important;top:10px!important;right:10px!important;}
        .ipt-popup-light .leaflet-popup-content{margin:0!important;}
        .leaflet-control-zoom{border:1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)"}!important;border-radius:4px!important;overflow:hidden;}
        .leaflet-control-zoom a{background:${isDark ? "rgba(8,16,26,0.92)" : "rgba(255,255,255,0.95)"}!important;color:${isDark ? "#8BA3BE" : "#374151"}!important;border:none!important;width:30px!important;height:30px!important;line-height:30px!important;}
        .leaflet-control-zoom a:hover{background:${isDark ? "rgba(20,40,60,0.98)" : "rgba(240,244,248,1)"}!important;color:${isDark ? "#F0F6FF" : "#111827"}!important;}
        .leaflet-control-attribution{background:${isDark ? "rgba(8,16,26,0.7)" : "rgba(255,255,255,0.7)"}!important;color:${isDark ? "#4A6480" : "#9CA3AF"}!important;font-size:9px!important;}
      `}</style>

      {/* ── FILTRES STATUT ───────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: "10px",
          left: "10px",
          zIndex: 500,
          display: "flex",
          flexDirection: "column",
          gap: "6px",
        }}
      >
        <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
          {FILTERS_STATUS.map(({ val, label }) => (
            <button
              key={val}
              onClick={() => setFilterStatus(val)}
              style={btnBase(filterStatus === val)}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => setShowAdvanced((v) => !v)}
            style={btnBase(showAdvanced || hasAdvancedFilter)}
          >
            ⚙ Filtres {showAdvanced ? "▲" : "▼"}
            {hasAdvancedFilter && (
              <span
                style={{
                  marginLeft: "5px",
                  background: "#E63329",
                  color: "#fff",
                  borderRadius: "8px",
                  fontSize: "8px",
                  padding: "1px 5px",
                  fontWeight: 700,
                }}
              >
                {advFilters.filter((v) => v !== "all").length}
              </span>
            )}
          </button>
        </div>

        {showAdvanced && (
          <div
            style={{
              display: "flex",
              gap: "6px",
              flexWrap: "wrap",
              background: isDark
                ? "rgba(8,16,26,0.92)"
                : "rgba(255,255,255,0.96)",
              backdropFilter: "blur(12px)",
              border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
              borderRadius: "4px",
              padding: "10px 12px",
              boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
            }}
          >
            {[
              {
                label: "Client",
                val: filterClient,
                set: setFilterClient,
                opts: CLIENT_OPTS,
              },
              {
                label: "Zone",
                val: filterZone,
                set: setFilterZone,
                opts: ZONE_OPTS,
              },
              {
                label: "Typologie",
                val: filterTypo,
                set: setFilterTypo,
                opts: TYPOLOGY_OPTS,
              },
              {
                label: "Config",
                val: filterConfig,
                set: setFilterConfig,
                opts: CONFIG_OPTS,
              },
              {
                label: "Type",
                val: filterSiteType,
                set: setFilterSiteType,
                opts: SITE_TYPE_OPTS,
              },
            ].map(({ label, val, set, opts }, i, arr) => (
              <div
                key={label}
                style={{ display: "flex", alignItems: "flex-end", gap: "6px" }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "8px",
                      fontWeight: 700,
                      color: isDark ? "#4A6480" : "#9CA3AF",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                    }}
                  >
                    {label}
                  </span>
                  <select
                    value={val}
                    onChange={(e) => set(e.target.value)}
                    style={selectBase}
                  >
                    {opts.map((o) => (
                      <option key={o.val} value={o.val}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
                {i < arr.length - 1 && (
                  <div
                    style={{
                      width: "1px",
                      height: "28px",
                      background: isDark
                        ? "rgba(255,255,255,0.06)"
                        : "rgba(0,0,0,0.08)",
                      marginBottom: "2px",
                    }}
                  />
                )}
              </div>
            ))}
            {hasAdvancedFilter && (
              <div style={{ display: "flex", alignItems: "flex-end" }}>
                <button
                  onClick={() => {
                    setFilterClient("all");
                    setFilterZone("all");
                    setFilterTypo("all");
                    setFilterConfig("all");
                    setFilterSiteType("all");
                  }}
                  style={{
                    ...btnBase(false),
                    color: "#E63329",
                    border: "1px solid rgba(230,51,41,0.3)",
                  }}
                >
                  ✕ Reset
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ── RECHERCHE ────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          zIndex: 500,
          display: "flex",
          alignItems: "center",
          gap: "7px",
          background: isDark ? "rgba(8,16,26,0.9)" : "rgba(255,255,255,0.95)",
          backdropFilter: "blur(12px)",
          border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
          borderRadius: "3px",
          padding: "6px 12px",
          width: "220px",
        }}
      >
        <span
          style={{
            fontSize: "13px",
            color: isDark ? "#4A6480" : "#9CA3AF",
            flexShrink: 0,
          }}
        >
          ⌕
        </span>
        <input
          type="text"
          placeholder="Site, code, ville..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            background: "none",
            border: "none",
            outline: "none",
            color: isDark ? "#F0F6FF" : "#1F2937",
            fontSize: "11px",
            width: "100%",
            fontFamily: "'Space Grotesk',sans-serif",
          }}
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#6B7280",
              fontSize: "13px",
              padding: 0,
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* ── LÉGENDE ──────────────────────────────────────── */}
      <div
        style={{
          position: "absolute",
          bottom: "40px",
          left: "10px",
          zIndex: 500,
          background: isDark ? "rgba(8,16,26,0.9)" : "rgba(255,255,255,0.95)",
          backdropFilter: "blur(12px)",
          border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
          borderRadius: "4px",
          padding: "10px 14px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
        }}
      >
        <div
          style={{
            fontSize: "8px",
            fontWeight: 700,
            color: isDark ? "#4A6480" : "#9CA3AF",
            textTransform: "uppercase",
            letterSpacing: "1.5px",
            marginBottom: "8px",
          }}
        >
          Statut sites
        </div>
        {Object.entries(STATUS_CFG).map(([key, cfg]) => (
          <div
            key={key}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "5px",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: cfg.color,
                flexShrink: 0,
                boxShadow: key === "critical" ? `0 0 6px ${cfg.color}` : "none",
              }}
            />
            <span
              style={{
                fontSize: "10px",
                color: isDark ? "#8BA3BE" : "#374151",
              }}
            >
              {cfg.label}
            </span>
          </div>
        ))}
        <div
          style={{
            height: "1px",
            background: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
            margin: "8px 0",
          }}
        />
        <div style={{ fontSize: "9px", color: isDark ? "#4A6480" : "#9CA3AF" }}>
          📍 {filteredSites.length} site{filteredSites.length !== 1 ? "s" : ""}{" "}
          affiché{filteredSites.length !== 1 ? "s" : ""}
        </div>
        {sitesWithoutGPS > 0 && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              marginTop: "5px",
              padding: "4px 7px",
              background: "rgba(245,158,11,0.1)",
              border: "1px solid rgba(245,158,11,0.25)",
              borderRadius: "3px",
            }}
          >
            <span
              style={{ fontSize: "9px", color: "#F59E0B", fontWeight: 600 }}
            >
              ⚠ {sitesWithoutGPS} sans GPS
            </span>
          </div>
        )}
      </div>

      {/* ── TOOLTIP ──────────────────────────────────────── */}
      {tooltip && (
        <TooltipCard
          site={tooltip.site}
          x={tooltip.x}
          y={tooltip.y}
          locked={tooltip.locked}
          isDark={isDark}
          onViewReport={handleViewReport}
          onMouseEnter={() => {
            overTooltipRef.current = true;
            clearTimeout(hideTimerRef.current);
          }}
          onMouseLeave={() => {
            overTooltipRef.current = false;
            tryHide();
          }}
          onClose={() => {
            overTooltipRef.current = false;
            overMarkerRef.current = false;
            clearTimeout(hideTimerRef.current);
            setTooltip(null);
          }}
        />
      )}

      {/* ── CARTE LEAFLET ────────────────────────────────── */}
      <div
        ref={mapDivRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
        }}
      />
    </div>
  );
}

/* ── TooltipCard ────────────────────────────────────────── */
function TooltipCard({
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
            {/* Badge verrouillé */}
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
          {/* Bouton fermer */}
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

      {/* Bouton rapport */}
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
