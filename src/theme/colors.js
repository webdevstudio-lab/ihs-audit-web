export const colors = {
  // ── DARK MODE ─────────────────────────────────────────────
  dark: {
    bg: {
      primary: "#050D15",
      secondary: "#0A1520",
      card: "#0D1B2A",
      elevated: "#112236",
      overlay: "rgba(5,13,21,0.60)",
    },
    border: {
      default: "rgba(255,255,255,0.06)",
      subtle: "rgba(255,255,255,0.03)",
      focus: "rgba(6,182,212,0.5)",
    },
    text: {
      primary: "#FFFFFF",
      secondary: "rgba(255,255,255,0.6)",
      muted: "rgba(255,255,255,0.3)",
      disabled: "rgba(255,255,255,0.15)",
    },
    input: {
      bg: "#050D15",
      border: "rgba(255,255,255,0.08)",
      placeholder: "rgba(255,255,255,0.25)",
      focus: "rgba(6,182,212,0.5)",
    },
  },

  // ── LIGHT MODE ────────────────────────────────────────────
  light: {
    bg: {
      primary: "#F0F4F8",
      secondary: "#FFFFFF",
      card: "#FFFFFF",
      elevated: "#F8FAFC",
      overlay: "rgba(240,244,248,0.80)",
    },
    border: {
      default: "rgba(0,0,0,0.08)",
      subtle: "rgba(0,0,0,0.04)",
      focus: "rgba(6,182,212,0.6)",
    },
    text: {
      primary: "#0A1520",
      secondary: "rgba(10,21,32,0.65)",
      muted: "rgba(10,21,32,0.4)",
      disabled: "rgba(10,21,32,0.2)",
    },
    input: {
      bg: "#F8FAFC",
      border: "rgba(0,0,0,0.1)",
      placeholder: "rgba(10,21,32,0.3)",
      focus: "rgba(6,182,212,0.6)",
    },
  },

  // ── BRAND (commun aux deux modes) ─────────────────────────
  brand: {
    red: "#E63329",
    redHover: "#CC2D23",
    cyan: "#06B6D4",
    green: "#4ADE80",
    orange: "#F59E0B",
  },

  // ── CRITICITE ─────────────────────────────────────────────
  criticality: {
    critical: {
      bg: "rgba(230,51,41,0.12)",
      text: "#F87171",
      border: "rgba(230,51,41,0.3)",
    },
    high: {
      bg: "rgba(245,158,11,0.12)",
      text: "#FCD34D",
      border: "rgba(245,158,11,0.3)",
    },
    elevated: {
      bg: "rgba(249,115,22,0.12)",
      text: "#FB923C",
      border: "rgba(249,115,22,0.3)",
    },
    normal: {
      bg: "rgba(6,182,212,0.12)",
      text: "#67E8F9",
      border: "rgba(6,182,212,0.3)",
    },
    excellent: {
      bg: "rgba(74,222,128,0.12)",
      text: "#86EFAC",
      border: "rgba(74,222,128,0.3)",
    },
    unknown: {
      bg: "rgba(148,163,184,0.12)",
      text: "#94A3B8",
      border: "rgba(148,163,184,0.3)",
    },
  },

  // ── STATUS SITE ───────────────────────────────────────────
  status: {
    pending: { bg: "rgba(148,163,184,0.12)", text: "#94A3B8" },
    in_progress: { bg: "rgba(6,182,212,0.12)", text: "#67E8F9" },
    completed: { bg: "rgba(74,222,128,0.12)", text: "#86EFAC" },
    critical: { bg: "rgba(230,51,41,0.12)", text: "#F87171" },
  },
};
