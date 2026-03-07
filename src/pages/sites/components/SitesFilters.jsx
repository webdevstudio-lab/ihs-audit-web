import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Search } from "lucide-react";
import {
  SITE_PRIORITY_OPTIONS,
  SITE_TYPOLOGY_OPTIONS,
  ZONES_OPTIONS,
} from "../../../constants/sites.constants.js";

const STATUS_KEYS = ["all", "pending", "in_progress", "completed", "critical"];
const CLIENTS = [
  { value: "" },
  { value: "MTN" },
  { value: "Orange" },
  { value: "Moov" },
];

export default function SitesFilters({ onSearch, onFilter, filters }) {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");

  function handleSearch(v) {
    setQuery(v);
    onSearch(v);
  }

  const selectStyle = {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "4px",
    padding: "7px 10px",
    fontSize: "11px",
    color: "var(--text-secondary)",
    outline: "none",
    cursor: "pointer",
    fontFamily: "'Space Grotesk',sans-serif",
    transition: "border-color 0.2s",
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        marginBottom: "16px",
      }}
    >
      {/* Ligne 1 */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            position: "relative",
            flex: 1,
            minWidth: "200px",
            maxWidth: "280px",
          }}
        >
          <Search
            size={13}
            style={{
              position: "absolute",
              left: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
              pointerEvents: "none",
            }}
          />
          <input
            type="text"
            placeholder={t("sites.search")}
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            style={{
              width: "100%",
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "4px",
              padding: "8px 12px 8px 30px",
              fontSize: "12px",
              color: "var(--text-primary)",
              outline: "none",
              fontFamily: "'Space Grotesk',sans-serif",
              boxSizing: "border-box",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#E63329")}
            onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
          />
        </div>
        <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
          {STATUS_KEYS.map((value) => {
            const isActive = filters.status === value;
            return (
              <button
                key={value}
                onClick={() => onFilter("status", value)}
                style={{
                  padding: "7px 12px",
                  borderRadius: "4px",
                  border: "1px solid",
                  fontSize: "11px",
                  fontWeight: isActive ? 600 : 400,
                  cursor: "pointer",
                  transition: "all 0.15s",
                  fontFamily: "'Space Grotesk',sans-serif",
                  borderColor: isActive ? "#E63329" : "var(--border)",
                  background: isActive
                    ? "rgba(230,51,41,0.08)"
                    : "var(--bg-card)",
                  color: isActive ? "#E63329" : "var(--text-secondary)",
                }}
              >
                {t(`sites.filters.statuses.${value}`)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Ligne 2 */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        <select
          value={filters.zone}
          onChange={(e) => onFilter("zone", e.target.value)}
          style={selectStyle}
        >
          <option value="">{t("sites.filters.allZones")}</option>
          {ZONES_OPTIONS.map((z) => (
            <option key={z.value} value={z.value}>
              {z.label}
            </option>
          ))}
        </select>

        <select
          value={filters.client}
          onChange={(e) => onFilter("client", e.target.value)}
          style={selectStyle}
        >
          <option value="">{t("sites.filters.allClients")}</option>
          {["MTN", "Orange", "Moov"].map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={filters.priority}
          onChange={(e) => onFilter("priority", e.target.value)}
          style={selectStyle}
        >
          <option value="">{t("sites.filters.allPriorities")}</option>
          {SITE_PRIORITY_OPTIONS.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>

        <select
          value={filters.typology}
          onChange={(e) => onFilter("typology", e.target.value)}
          style={selectStyle}
        >
          <option value="">{t("sites.filters.allTypologies")}</option>
          {SITE_TYPOLOGY_OPTIONS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
