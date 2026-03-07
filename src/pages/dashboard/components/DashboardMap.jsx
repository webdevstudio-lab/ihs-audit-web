import { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { auditsApi } from "../../../api/audits.api.js";
import "leaflet/dist/leaflet.css";

import {
  STATUS_CFG,
  TILE_URLS,
  CI_CENTER,
  FILTERS_STATUS,
  CLIENT_OPTS,
  ZONE_OPTS,
  TYPOLOGY_OPTS,
  CONFIG_OPTS,
  SITE_TYPE_OPTS,
  EQUIPMENT_OPTS,
  BRANDS_BY_EQUIPMENT,
  CONDITION_OPTS,
} from "./features/map/mapConstants.js";
import { useEquipmentFilter } from "./features/map/useEquipmentFilter.js";
import TooltipCard from "./features/map/TooltipCard.jsx";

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
  const { t } = useTranslation();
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
  const [tooltip, setTooltip] = useState(null);

  const {
    filterEquipment,
    setFilterEquipment,
    filterBrand,
    setFilterBrand,
    filterCondition,
    setFilterCondition,
    equipmentSiteIds,
    loadingEquipment,
    resetEquipment,
  } = useEquipmentFilter();

  const navigate = useNavigate();
  const isDark = theme === "dark";

  const handleViewReport = useCallback(
    async (siteId) => {
      try {
        const res = await auditsApi.list({ siteId, limit: 1 });
        const audits = res.data?.data ?? [];
        if (audits.length > 0) {
          const audit = audits[0];
          navigate(
            audit.status === "submitted" || audit.status === "validated"
              ? `/audits/${audit._id}`
              : "/audits/unavailable",
          );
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
    if (equipmentSiteIds !== null && !equipmentSiteIds.includes(s._id))
      return false;
    return true;
  });

  const tryHide = useCallback(() => {
    clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      setTooltip((prev) => {
        if (prev?.locked || overMarkerRef.current || overTooltipRef.current)
          return prev;
        return null;
      });
    }, 80);
  }, []);

  // ── Init carte ──────────────────────────────────────────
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
    if (tileRef.current)
      tileRef.current.setUrl(
        theme === "dark" ? TILE_URLS.dark : TILE_URLS.light,
      );
  }, [theme]);

  // ── Marqueurs ───────────────────────────────────────────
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
                <div style="position:absolute;top:50%;left:50%;width:28px;height:28px;border-radius:50%;border:1.5px solid ${cfg.color};transform:translate(-50%,-50%);animation:iptRing 2.5s ease-out infinite;pointer-events:none;"></div>
                <div style="position:absolute;top:50%;left:50%;width:42px;height:42px;border-radius:50%;border:1px solid ${cfg.color};transform:translate(-50%,-50%);animation:iptRing 2.5s ease-out 0.9s infinite;pointer-events:none;"></div>
              `
                  : ""
              }
              <div style="position:absolute;top:50%;left:50%;width:12px;height:12px;border-radius:50%;background:${cfg.color};border:2px solid rgba(255,255,255,0.85);box-shadow:${cfg.glow !== "none" ? `0 0 8px ${cfg.glow},0 0 16px ${cfg.glow}` : "0 1px 4px rgba(0,0,0,0.4)"};transform:translate(-50%,-50%);"></div>
              <div style="position:absolute;top:14px;left:50%;transform:translateX(-50%);white-space:nowrap;font-family:'Space Grotesk',sans-serif;font-size:9px;font-weight:700;color:${isDark ? "#F0F6FF" : "#1F2937"};background:${isDark ? "rgba(8,16,26,0.82)" : "rgba(255,255,255,0.88)"};padding:1px 5px;border-radius:2px;pointer-events:none;border:1px solid ${isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"};">${site.code}</div>
            </div>
          `,
          iconSize: [20, 20],
          iconAnchor: [10, 10],
        });

        const marker = L.marker([site.coordinates.lat, site.coordinates.lng], {
          icon,
        });

        marker.on("mouseover", (e) => {
          overMarkerRef.current = true;
          clearTimeout(hideTimerRef.current);
          const pt = leafletRef.current.latLngToContainerPoint(e.latlng);
          setTooltip((prev) => {
            if (prev?.locked && prev.site._id !== site._id) return prev;
            return { site, x: pt.x, y: pt.y, locked: false };
          });
        });
        marker.on("mousemove", (e) => {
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
        marker.on("mouseout", () => {
          overMarkerRef.current = false;
          tryHide();
        });
        marker.on("click", (e) => {
          L.DomEvent.stopPropagation(e);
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

  // ── Styles ──────────────────────────────────────────────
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

  const panelBase = {
    display: "flex",
    gap: "6px",
    flexWrap: "wrap",
    background: isDark ? "rgba(8,16,26,0.92)" : "rgba(255,255,255,0.96)",
    backdropFilter: "blur(12px)",
    border: `1px solid ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
    borderRadius: "4px",
    padding: "10px 12px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
  };

  const divider = {
    width: "1px",
    height: "28px",
    background: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)",
    alignSelf: "flex-end",
    marginBottom: "2px",
  };

  const labelStyle = {
    fontSize: "8px",
    fontWeight: 700,
    color: isDark ? "#4A6480" : "#9CA3AF",
    textTransform: "uppercase",
    letterSpacing: "1px",
  };

  const advFilters = [
    filterClient,
    filterZone,
    filterTypo,
    filterConfig,
    filterSiteType,
  ];
  const hasAdvancedFilter = advFilters.some((v) => v !== "all");
  const hasEquipmentFilter = filterEquipment !== "all";
  const totalActiveFilters =
    advFilters.filter((v) => v !== "all").length + (hasEquipmentFilter ? 1 : 0);

  const SITE_FILTERS = [
    {
      labelKey: "client",
      val: filterClient,
      set: setFilterClient,
      opts: CLIENT_OPTS,
    },
    { labelKey: "zone", val: filterZone, set: setFilterZone, opts: ZONE_OPTS },
    {
      labelKey: "typology",
      val: filterTypo,
      set: setFilterTypo,
      opts: TYPOLOGY_OPTS,
    },
    {
      labelKey: "config",
      val: filterConfig,
      set: setFilterConfig,
      opts: CONFIG_OPTS,
    },
    {
      labelKey: "type",
      val: filterSiteType,
      set: setFilterSiteType,
      opts: SITE_TYPE_OPTS,
    },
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
        .leaflet-control-zoom { border:1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.1)"}!important; border-radius:4px!important; overflow:hidden; }
        .leaflet-control-zoom a { background:${isDark ? "rgba(8,16,26,0.92)" : "rgba(255,255,255,0.95)"}!important; color:${isDark ? "#8BA3BE" : "#374151"}!important; border:none!important; width:30px!important; height:30px!important; line-height:30px!important; }
        .leaflet-control-zoom a:hover { background:${isDark ? "rgba(20,40,60,0.98)" : "rgba(240,244,248,1)"}!important; color:${isDark ? "#F0F6FF" : "#111827"}!important; }
        .leaflet-control-attribution { background:${isDark ? "rgba(8,16,26,0.7)" : "rgba(255,255,255,0.7)"}!important; color:${isDark ? "#4A6480" : "#9CA3AF"}!important; font-size:9px!important; }
      `}</style>

      {/* ── FILTRES ──────────────────────────────────────── */}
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
        {/* Ligne statuts + toggle avancés */}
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
            style={btnBase(
              showAdvanced || hasAdvancedFilter || hasEquipmentFilter,
            )}
          >
            {t("dashboard.map.filters")}{" "}
            {showAdvanced
              ? t("dashboard.map.filtersOpen")
              : t("dashboard.map.filtersClosed")}
            {totalActiveFilters > 0 && (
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
                {totalActiveFilters}
              </span>
            )}
          </button>
        </div>

        {showAdvanced && (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {/* LIGNE 1 — Filtres site */}
            <div style={panelBase}>
              {SITE_FILTERS.map(({ labelKey, val, set, opts }, i, arr) => (
                <div
                  key={labelKey}
                  style={{
                    display: "flex",
                    alignItems: "flex-end",
                    gap: "6px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "3px",
                    }}
                  >
                    <span style={labelStyle}>
                      {t(`dashboard.map.labels.${labelKey}`)}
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
                  {i < arr.length - 1 && <div style={divider} />}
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
                    {t("dashboard.map.resetFilters")}
                  </button>
                </div>
              )}
            </div>

            {/* LIGNE 2 — Filtre équipement */}
            <div
              style={{
                ...panelBase,
                alignItems: "flex-end",
                border: `1px solid ${hasEquipmentFilter ? "rgba(230,51,41,0.35)" : isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
              }}
            >
              <div
                style={{ display: "flex", flexDirection: "column", gap: "3px" }}
              >
                <span style={{ ...labelStyle, color: "#E63329" }}>
                  {t("dashboard.map.labels.equipment")}
                </span>
                <select
                  value={filterEquipment}
                  onChange={(e) => setFilterEquipment(e.target.value)}
                  style={{ ...selectBase, minWidth: "130px" }}
                >
                  {EQUIPMENT_OPTS.map((o) => (
                    <option key={o.val} value={o.val}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>

              {hasEquipmentFilter && (
                <>
                  <div style={divider} />
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "3px",
                    }}
                  >
                    <span style={labelStyle}>
                      {t("dashboard.map.labels.brand")}
                    </span>
                    <select
                      value={filterBrand}
                      onChange={(e) => setFilterBrand(e.target.value)}
                      style={{ ...selectBase, minWidth: "120px" }}
                    >
                      {(BRANDS_BY_EQUIPMENT[filterEquipment] || ["all"]).map(
                        (b) => (
                          <option key={b} value={b}>
                            {b === "all" ? t("dashboard.map.allBrands") : b}
                          </option>
                        ),
                      )}
                    </select>
                  </div>

                  <div style={divider} />
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "3px",
                    }}
                  >
                    <span style={labelStyle}>
                      {t("dashboard.map.labels.condition")}
                    </span>
                    <select
                      value={filterCondition}
                      onChange={(e) => setFilterCondition(e.target.value)}
                      style={selectBase}
                    >
                      {CONDITION_OPTS.map((o) => (
                        <option key={o.val} value={o.val}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-end",
                      paddingBottom: "2px",
                    }}
                  >
                    {loadingEquipment ? (
                      <span
                        style={{
                          fontSize: "10px",
                          color: isDark ? "#4A6480" : "#9CA3AF",
                        }}
                      >
                        {t("dashboard.map.loading")}
                      </span>
                    ) : equipmentSiteIds !== null ? (
                      <span
                        style={{
                          fontSize: "10px",
                          fontWeight: 700,
                          color:
                            equipmentSiteIds.length > 0 ? "#4ADE80" : "#E63329",
                          padding: "4px 8px",
                          background:
                            equipmentSiteIds.length > 0
                              ? "rgba(74,222,128,0.1)"
                              : "rgba(230,51,41,0.1)",
                          border: `1px solid ${equipmentSiteIds.length > 0 ? "rgba(74,222,128,0.3)" : "rgba(230,51,41,0.3)"}`,
                          borderRadius: "3px",
                        }}
                      >
                        {equipmentSiteIds.length > 0
                          ? t("dashboard.map.siteCount", {
                              count: equipmentSiteIds.length,
                            })
                          : t("dashboard.map.noSite")}
                      </span>
                    ) : null}
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-end" }}>
                    <button
                      onClick={resetEquipment}
                      style={{
                        ...btnBase(false),
                        color: "#E63329",
                        border: "1px solid rgba(230,51,41,0.3)",
                      }}
                    >
                      {t("dashboard.map.resetFilters")}
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Reset global */}
            {(hasAdvancedFilter || hasEquipmentFilter) && (
              <button
                onClick={() => {
                  setFilterClient("all");
                  setFilterZone("all");
                  setFilterTypo("all");
                  setFilterConfig("all");
                  setFilterSiteType("all");
                  resetEquipment();
                }}
                style={{
                  ...btnBase(false),
                  alignSelf: "flex-start",
                  color: "#E63329",
                  border: "1px solid rgba(230,51,41,0.3)",
                }}
              >
                {t("dashboard.map.resetAll")}
              </button>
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
          placeholder={t("dashboard.map.search")}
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
          {t("dashboard.map.statusTitle")}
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
          {t("dashboard.map.sitesDisplayed", { count: filteredSites.length })}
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
              {t("dashboard.map.noGps", { count: sitesWithoutGPS })}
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
