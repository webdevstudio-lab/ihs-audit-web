import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Search } from "lucide-react";

export default function TechniciansFilters({
  onSearch,
  onFilter,
  activeFilter,
}) {
  const { t } = useTranslation();
  const [query, setQuery] = useState("");

  const FILTERS = [
    { label: t("technicians.filters.all"), value: "all" },
    { label: t("technicians.filters.active"), value: "active" },
    { label: t("technicians.filters.inactive"), value: "inactive" },
    { label: t("technicians.filters.working"), value: "working" },
  ];

  function handleSearch(v) {
    setQuery(v);
    onSearch(v);
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        marginBottom: "16px",
        flexWrap: "wrap",
      }}
    >
      <div
        style={{
          position: "relative",
          flex: 1,
          minWidth: "200px",
          maxWidth: "320px",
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
          placeholder={t("technicians.search")}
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
            transition: "border-color 0.2s",
            fontFamily: "'Space Grotesk',sans-serif",
            boxSizing: "border-box",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#E63329")}
          onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
        />
      </div>
      <div style={{ display: "flex", gap: "6px" }}>
        {FILTERS.map(({ label, value }) => {
          const isActive = activeFilter === value;
          return (
            <button
              key={value}
              onClick={() => onFilter(value)}
              style={{
                padding: "7px 14px",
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
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
