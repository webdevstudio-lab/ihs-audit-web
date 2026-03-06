import TopbarClock from "./TopbarClock.jsx";
import TopbarNotif from "./TopbarNotif.jsx";
import TopbarSearch from "./TopbarSearch.jsx";
import TopbarTheme from "./TopbarTheme.jsx";
import TopbarTitle from "./TopbarTitle.jsx";

export default function Topbar() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        height: "52px",
        minHeight: "52px",
        background: "var(--bg-secondary)",
        borderBottom: "1px solid var(--border)",
        position: "relative",
        zIndex: 100,
        flexShrink: 0,
        width: "100%",
        transition: "background 0.3s ease",
      }}
    >
      {/* Ligne rouge haut */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background:
            "linear-gradient(90deg, #E63329, rgba(230,51,41,0.3), transparent)",
        }}
      />

      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          paddingRight: "24px",
          borderRight: "1px solid var(--border)",
          marginRight: "20px",
          flexShrink: 0,
        }}
      >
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
        <div style={{ lineHeight: 1.1 }}>
          <div
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: "14px",
              fontWeight: 700,
              color: "var(--text-primary)",
              letterSpacing: "0.3px",
              transition: "color 0.3s ease",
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
      </div>

      {/* Titre page */}
      <TopbarTitle />

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Droite */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        {/* Live */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "7px",
            padding: "4px 12px",
            border: "1px solid rgba(74,222,128,0.3)",
            borderRadius: "3px",
            fontSize: "10px",
            fontWeight: 600,
            color: "#16A34A",
            letterSpacing: "1px",
            textTransform: "uppercase",
            background: "rgba(74,222,128,0.08)",
            transition: "color 0.3s ease",
          }}
        >
          <div
            style={{
              width: "6px",
              height: "6px",
              background: "#4ADE80",
              borderRadius: "50%",
              boxShadow: "0 0 8px #4ADE80",
              animation: "pulseLive 2s ease-in-out infinite",
            }}
          />
          Live Feed
        </div>

        <TopbarSearch />
        <TopbarClock />
        <TopbarNotif />
        <TopbarTheme />

        {/* User */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "4px 10px",
            border: "1px solid var(--border)",
            borderRadius: "3px",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.borderColor = "rgba(230,51,41,0.3)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.borderColor = "var(--border)")
          }
        >
          <div
            style={{
              width: "24px",
              height: "24px",
              background: "linear-gradient(135deg, #E63329, #b91c1c)",
              borderRadius: "2px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "10px",
              fontWeight: 700,
              color: "white",
            }}
          >
            AD
          </div>
          <div
            style={{
              fontSize: "11px",
              fontWeight: 600,
              color: "var(--text-secondary)",
              transition: "color 0.3s ease",
            }}
          >
            Admin · IPT
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulseLive {
          0%,100% { opacity:1; box-shadow:0 0 8px #4ADE80; }
          50% { opacity:0.6; box-shadow:0 0 16px #4ADE80; }
        }
      `}</style>
    </header>
  );
}
