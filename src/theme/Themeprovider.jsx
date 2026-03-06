import { createContext, useContext, useEffect } from "react";
import { useUiStore } from "../store/ui.store.js";

const ThemeContext = createContext(null);

const THEMES = {
  dark: {
    "--bg-primary": "#0A1520",
    "--bg-secondary": "#0A1520",
    "--bg-card": "#0D1B2A",
    "--bg-elevated": "#112236",
    "--border": "rgba(255,255,255,0.06)",
    "--border-focus": "rgba(6,182,212,0.5)",
    "--text-primary": "#F0F6FF",
    "--text-secondary": "#8BA3BE",
    "--text-muted": "#4A6480",
    "--input-bg": "#0A1520",
    "--input-border": "rgba(255,255,255,0.08)",
    "--input-placeholder": "rgba(255,255,255,0.25)",
    "--brand-red": "#E63329",
    "--brand-cyan": "#06B6D4",
    "--brand-green": "#4ADE80",
    "--main-bg": "#0D1B2A",
    "--nav-text": "#8BA3BE",
    "--nav-text-active": "#F0F6FF",
    "--nav-active-bg": "rgba(230,51,41,0.08)",
    "--nav-active-border": "rgba(230,51,41,0.15)",
    "--grid-color": "rgba(255,255,255,0.03)",
  },
  light: {
    "--bg-primary": "#F0F4F8",
    "--bg-secondary": "#FFFFFF",
    "--bg-card": "#FFFFFF",
    "--bg-elevated": "#F0F4F8",
    "--border": "rgba(0,0,0,0.08)",
    "--border-focus": "rgba(6,182,212,0.6)",
    "--text-primary": "#0A1520",
    "--text-secondary": "#3D5A73",
    "--text-muted": "#7A94A8",
    "--input-bg": "#F8FAFC",
    "--input-border": "rgba(0,0,0,0.1)",
    "--input-placeholder": "rgba(10,21,32,0.3)",
    "--brand-red": "#E63329",
    "--brand-cyan": "#0891B2",
    "--brand-green": "#16A34A",
    "--main-bg": "#F0F4F8",
    "--nav-text": "#3D5A73",
    "--nav-text-active": "#0A1520",
    "--nav-active-bg": "rgba(230,51,41,0.06)",
    "--nav-active-border": "rgba(230,51,41,0.2)",
    "--grid-color": "rgba(0,0,0,0.04)",
  },
};

export function ThemeProvider({ children }) {
  const { theme } = useUiStore();

  useEffect(() => {
    const root = document.documentElement;
    const vars = THEMES[theme] || THEMES.dark;

    Object.entries(vars).forEach(([k, v]) => {
      root.style.setProperty(k, v);
    });

    root.classList.remove("dark", "light");
    root.classList.add(theme);

    document.body.style.background = vars["--bg-primary"];
    document.body.style.color = vars["--text-primary"];
    document.body.style.transition = "background 0.3s ease, color 0.3s ease";
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme }}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
