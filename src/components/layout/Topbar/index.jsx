import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useUiStore } from "../../../store/ui.store.js";
import TopbarClock from "./TopbarClock.jsx";
import TopbarSearch from "./TopbarSearch.jsx";
import TopbarTheme from "./TopbarTheme.jsx";
import TopbarTitle from "./TopbarTitle.jsx";

// ── LANGUES ──────────────────────────────────────────────
const LANGUAGES = [
  { code: "fr", label: "Français", flag: "🇫🇷", short: "FR" },
  { code: "en", label: "English", flag: "🇬🇧", short: "EN" },
  { code: "ar", label: "العربية", flag: "🇸🇦", short: "AR" },
];

// ── LANGUAGE SWITCHER ────────────────────────────────────
function LanguageSwitcher({ isDark }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const current =
    LANGUAGES.find((l) => l.code === i18n.language?.slice(0, 2)) ||
    LANGUAGES[0];

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = code;
    setOpen(false);
  };

  const bg = isDark ? "rgba(8,16,26,0.97)" : "rgba(255,255,255,0.98)";
  const border = isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)";
  const hoverBg = isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)";

  return (
    <div ref={ref} style={{ position: "relative" }}>
      {/* Trigger */}
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          padding: "4px 10px",
          background: open ? "rgba(230,51,41,0.1)" : "transparent",
          border: `1px solid ${open ? "rgba(230,51,41,0.4)" : border}`,
          borderRadius: "4px",
          cursor: "pointer",
          transition: "all 0.15s",
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        <span style={{ fontSize: "16px", lineHeight: 1 }}>{current.flag}</span>
        <span
          style={{
            fontSize: "11px",
            fontWeight: 600,
            color: open ? "#E63329" : isDark ? "#8BA3BE" : "#374151",
          }}
        >
          {current.short}
        </span>
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          style={{
            transition: "transform 0.2s",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <path
            d="M2 3.5L5 6.5L8 3.5"
            stroke={open ? "#E63329" : isDark ? "#8BA3BE" : "#6B7280"}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Dropdown */}
      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            right: 0,
            minWidth: "155px",
            background: bg,
            border: `1px solid ${border}`,
            borderRadius: "6px",
            boxShadow: isDark
              ? "0 12px 40px rgba(0,0,0,0.6)"
              : "0 8px 24px rgba(0,0,0,0.12)",
            backdropFilter: "blur(16px)",
            overflow: "hidden",
            zIndex: 9999,
            animation: "langDropdown 0.15s ease",
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "8px 12px 6px",
              fontSize: "8px",
              fontWeight: 700,
              color: isDark ? "#4A6480" : "#9CA3AF",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              borderBottom: `1px solid ${border}`,
            }}
          >
            {t("language.label")}
          </div>

          {/* Options */}
          {LANGUAGES.map((lang) => {
            const isActive = lang.code === current.code;
            return (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "9px 12px",
                  background: isActive ? "rgba(230,51,41,0.08)" : "transparent",
                  border: "none",
                  cursor: "pointer",
                  transition: "background 0.12s",
                  fontFamily: "'Space Grotesk', sans-serif",
                  textAlign: "left",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.background = hoverBg;
                }}
                onMouseLeave={(e) => {
                  if (!isActive)
                    e.currentTarget.style.background = "transparent";
                }}
              >
                <span
                  style={{ fontSize: "18px", lineHeight: 1, flexShrink: 0 }}
                >
                  {lang.flag}
                </span>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: "12px",
                      fontWeight: isActive ? 700 : 500,
                      color: isActive
                        ? "#E63329"
                        : isDark
                          ? "#F0F6FF"
                          : "#1F2937",
                    }}
                  >
                    {lang.label}
                  </div>
                  <div
                    style={{
                      fontSize: "9px",
                      color: isDark ? "#4A6480" : "#9CA3AF",
                      marginTop: "1px",
                    }}
                  >
                    {lang.short}
                  </div>
                </div>
                {isActive && (
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    style={{ flexShrink: 0 }}
                  >
                    <path
                      d="M2.5 7L5.5 10L11.5 4"
                      stroke="#E63329"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ── TOPBAR PRINCIPALE ────────────────────────────────────
export default function Topbar() {
  const { t } = useTranslation();
  const { theme } = useUiStore();
  const isDark = theme === "dark";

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
            {t("common.appName")}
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
            {t("common.appSubtitle")}
          </div>
        </div>
      </div>

      {/* Titre page */}
      <TopbarTitle />

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Droite */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {/* Live Feed */}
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
          {t("topbar.liveFeed")}
        </div>

        {/* Séparateur */}
        <div
          style={{ width: "1px", height: "20px", background: "var(--border)" }}
        />

        <TopbarSearch />
        <TopbarClock />

        {/* Séparateur */}
        <div
          style={{ width: "1px", height: "20px", background: "var(--border)" }}
        />

        <LanguageSwitcher isDark={isDark} />
        <TopbarTheme />

        {/* Séparateur */}
        <div
          style={{ width: "1px", height: "20px", background: "var(--border)" }}
        />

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
          50%      { opacity:0.6; box-shadow:0 0 16px #4ADE80; }
        }
        @keyframes langDropdown {
          from { opacity:0; transform:translateY(-6px); }
          to   { opacity:1; transform:translateY(0); }
        }
      `}</style>
    </header>
  );
}
