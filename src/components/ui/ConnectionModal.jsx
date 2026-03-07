import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const IconWifi = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="1" y1="1" x2="23" y2="23" />
    <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
    <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
    <path d="M10.71 5.05A16 16 0 0 1 22.56 9" />
    <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <line x1="12" y1="20" x2="12.01" y2="20" />
  </svg>
);

const IconServer = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
    <line x1="6" y1="6" x2="6.01" y2="6" />
    <line x1="6" y1="18" x2="6.01" y2="18" />
  </svg>
);

const IconRefresh = ({ spinning }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ animation: spinning ? "spin 1s linear infinite" : "none" }}
  >
    <polyline points="23 4 23 10 17 10" />
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
  </svg>
);

export default function ConnectionModal({ internet, api, checking, retry }) {
  const { t } = useTranslation();
  const isVisible = !internet || !api;
  const overlayRef = useRef(null);

  function getErrorInfo() {
    if (!internet) {
      return {
        icon: <IconWifi />,
        title: t("connection.internetLost"),
        description: t("connection.internetDesc"),
        tag: t("connection.networkTag"),
        color: "#f59e0b",
      };
    }
    if (!api) {
      return {
        icon: <IconServer />,
        title: t("connection.serverDown"),
        description: t("connection.serverDesc"),
        tag: t("connection.serverTag"),
        color: "#ef4444",
      };
    }
    return null;
  }

  const info = getErrorInfo();

  useEffect(() => {
    if (!overlayRef.current) return;
    if (isVisible) {
      overlayRef.current.style.opacity = "0";
      overlayRef.current.style.display = "flex";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (overlayRef.current) overlayRef.current.style.opacity = "1";
        });
      });
    } else {
      overlayRef.current.style.opacity = "0";
      setTimeout(() => {
        if (overlayRef.current) overlayRef.current.style.display = "none";
      }, 300);
    }
  }, [isVisible]);

  if (!info) return null;

  return (
    <>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes slideUp {
          from { transform: translateY(24px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
      `}</style>

      <div
        ref={overlayRef}
        style={{
          display: "none",
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(0, 0, 0, 0.65)",
          backdropFilter: "blur(4px)",
          transition: "opacity 0.3s ease",
        }}
      >
        <div
          style={{
            background: "var(--bg-primary, #1a1a2e)",
            border: `1px solid ${info.color}40`,
            borderTop: `3px solid ${info.color}`,
            borderRadius: "12px",
            padding: "36px 40px",
            maxWidth: "420px",
            width: "90%",
            boxShadow: `0 0 40px ${info.color}20, 0 20px 60px rgba(0,0,0,0.5)`,
            animation:
              "slideUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "16px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "10px",
                background: `${info.color}15`,
                border: `1px solid ${info.color}30`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: info.color,
                flexShrink: 0,
              }}
            >
              {info.icon}
            </div>
            <div style={{ flex: 1 }}>
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: "700",
                  letterSpacing: "2px",
                  color: info.color,
                  textTransform: "uppercase",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                {info.tag}
              </span>
              <h3
                style={{
                  margin: 0,
                  fontSize: "17px",
                  fontWeight: "600",
                  color: "var(--text-primary, #f1f5f9)",
                  lineHeight: 1.3,
                }}
              >
                {info.title}
              </h3>
            </div>
          </div>

          <div
            style={{
              height: "1px",
              background: "var(--border-color, #2a2a3e)",
              marginBottom: "20px",
            }}
          />

          <p
            style={{
              margin: "0 0 28px 0",
              fontSize: "14px",
              color: "var(--text-secondary, #94a3b8)",
              lineHeight: 1.6,
            }}
          >
            {info.description}
          </p>

          {/* Status indicators */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              padding: "16px",
              background: "var(--bg-secondary, #0f0f1a)",
              borderRadius: "8px",
              marginBottom: "24px",
            }}
          >
            <StatusRow label={t("connection.internet")} ok={internet} t={t} />
            <StatusRow label={t("connection.api")} ok={api} t={t} />
            <StatusRow label={t("connection.database")} ok={api} t={t} />
          </div>

          {/* Bouton retry */}
          <button
            onClick={retry}
            disabled={checking}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: `1px solid ${info.color}50`,
              background: checking ? `${info.color}10` : `${info.color}20`,
              color: info.color,
              fontSize: "14px",
              fontWeight: "600",
              cursor: checking ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              transition: "background 0.2s ease",
            }}
            onMouseEnter={(e) => {
              if (!checking)
                e.currentTarget.style.background = `${info.color}30`;
            }}
            onMouseLeave={(e) => {
              if (!checking)
                e.currentTarget.style.background = `${info.color}20`;
            }}
          >
            <IconRefresh spinning={checking} />
            {checking ? t("connection.checking") : t("connection.retry")}
          </button>
        </div>
      </div>
    </>
  );
}

function StatusRow({ label, ok, t }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <span
        style={{ fontSize: "13px", color: "var(--text-secondary, #94a3b8)" }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: "11px",
          fontWeight: "600",
          padding: "2px 10px",
          borderRadius: "20px",
          background: ok ? "#22c55e18" : "#ef444418",
          color: ok ? "#22c55e" : "#ef4444",
          border: `1px solid ${ok ? "#22c55e30" : "#ef444430"}`,
        }}
      >
        {ok ? t("connection.operational") : t("connection.offline")}
      </span>
    </div>
  );
}
