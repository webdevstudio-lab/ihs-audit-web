// src/pages/audits/components/AuditTabsNav.jsx
export default function AuditTabsNav({ tabs, active, onChange }) {
  return (
    <div
      style={{
        display: "flex",
        padding: "0 24px",
        flexShrink: 0,
        borderBottom: "1px solid var(--border)",
        background: "var(--bg-card)",
        overflowX: "auto",
      }}
    >
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          style={{
            padding: "10px 18px",
            background: "none",
            border: "none",
            borderBottom: `2px solid ${active === tab.key ? "#E63329" : "transparent"}`,
            color: active === tab.key ? "#E63329" : "var(--text-muted)",
            fontSize: "11px",
            fontWeight: active === tab.key ? 700 : 400,
            cursor: "pointer",
            fontFamily: "'Space Grotesk',sans-serif",
            transition: "all 0.15s",
            marginBottom: "-1px",
            whiteSpace: "nowrap",
          }}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
