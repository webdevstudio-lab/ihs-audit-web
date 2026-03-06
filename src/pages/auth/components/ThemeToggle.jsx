import { useUiStore } from "../../../store/ui.store.js";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useUiStore();
  const isLight = theme === "light";

  return (
    <button
      onClick={toggleTheme}
      title={isLight ? "Passer en mode sombre" : "Passer en mode clair"}
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        width: "40px",
        height: "40px",
        borderRadius: "10px",
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        color: "var(--text-secondary)",
        transition: "all 0.2s ease",
        zIndex: 100,
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.color = "var(--text-primary)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.color = "var(--text-secondary)")
      }
    >
      {isLight ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}
