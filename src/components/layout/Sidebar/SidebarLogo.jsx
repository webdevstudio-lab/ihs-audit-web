import { useUiStore } from "../../../store/ui.store.js";

export default function SidebarLogo() {
  const { sidebarOpen } = useUiStore();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: sidebarOpen ? "flex-start" : "center",
        gap: "10px",
        padding: "14px 10px",
        borderBottom: "1px solid var(--border)",
        flexShrink: 0,
      }}
    >
      <div style={{ width: "28px", height: "28px", flexShrink: 0 }}>
        <svg viewBox="0 0 28 28" fill="none" width="28" height="28">
          <circle
            cx="14"
            cy="14"
            r="13"
            stroke="#E63329"
            strokeWidth="1.5"
            opacity="0.6"
          />
          <path
            d="M8 14 C8 8, 20 8, 20 14 C20 20, 8 20, 8 14"
            stroke="#E63329"
            strokeWidth="1.5"
            fill="none"
            opacity="0.4"
          />
          <circle cx="14" cy="14" r="4" fill="#E63329" opacity="0.8" />
          <line
            x1="14"
            y1="2"
            x2="14"
            y2="6"
            stroke="#E63329"
            strokeWidth="1.2"
          />
          <line
            x1="14"
            y1="22"
            x2="14"
            y2="26"
            stroke="#E63329"
            strokeWidth="1.2"
          />
          <line
            x1="2"
            y1="14"
            x2="6"
            y2="14"
            stroke="#E63329"
            strokeWidth="1.2"
          />
          <line
            x1="22"
            y1="14"
            x2="26"
            y2="14"
            stroke="#E63329"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {sidebarOpen && (
        <div style={{ lineHeight: 1.1, overflow: "hidden" }}>
          <div
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: "14px",
              fontWeight: 700,
              color: "var(--text-primary)",
              letterSpacing: "0.3px",
              whiteSpace: "nowrap",
            }}
          >
            iPT PowerTech
          </div>
          <div
            style={{
              fontSize: "9px",
              fontWeight: 500,
              color: "#E63329",
              textTransform: "uppercase",
              letterSpacing: "2px",
            }}
          >
            Audit Intelligence
          </div>
        </div>
      )}
    </div>
  );
}
