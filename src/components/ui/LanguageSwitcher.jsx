import { useTranslation } from "react-i18next";

const LANGUAGES = [
  { code: "fr", label: "FR", flag: "🇫🇷" },
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "ar", label: "AR", flag: "🇸🇦" },
];

export default function LanguageSwitcher({ isDark }) {
  const { i18n } = useTranslation();
  const current = i18n.language?.slice(0, 2); // "fr", "en", "ar"

  const changeLanguage = (code) => {
    i18n.changeLanguage(code);
    // RTL pour l'arabe
    document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = code;
  };

  return (
    <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
      {LANGUAGES.map(({ code, label, flag }) => (
        <button
          key={code}
          onClick={() => changeLanguage(code)}
          style={{
            padding: "4px 8px",
            borderRadius: "4px",
            border: `1px solid ${
              current === code
                ? "rgba(230,51,41,0.5)"
                : isDark
                  ? "rgba(255,255,255,0.12)"
                  : "rgba(0,0,0,0.12)"
            }`,
            background:
              current === code
                ? "rgba(230,51,41,0.14)"
                : isDark
                  ? "rgba(8,16,26,0.88)"
                  : "rgba(255,255,255,0.94)",
            color:
              current === code ? "#E63329" : isDark ? "#8BA3BE" : "#374151",
            fontSize: "11px",
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "'Space Grotesk', sans-serif",
            transition: "all 0.15s",
          }}
        >
          {flag} {label}
        </button>
      ))}
    </div>
  );
}
