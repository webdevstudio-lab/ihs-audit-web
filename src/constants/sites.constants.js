export const SITE_TYPOLOGY_OPTIONS = [
  { value: "grid_only", label: "Grid Only" },
  { value: "grid_acdg", label: "Grid — ACDG" },
  { value: "grid_6kw_solar_acdg", label: "Grid + 6KW Solar — ACDG" },
  { value: "grid_6kw_solar_dcdg", label: "Grid + 6KW Solar — DCDG" },
  { value: "grid_12kw_solar_acdg", label: "Grid + 12KW Solar — ACDG" },
  { value: "grid_12kw_solar_dcdg", label: "Grid + 12KW Solar — DCDG" },
  { value: "gen_only", label: "Gen Only" },
  { value: "solar_6kw_only", label: "6KW Solar Only" },
  { value: "solar_12kw_only", label: "12KW Solar Only" },
];

export const SITE_CONFIGURATION_OPTIONS = [
  { value: "outdoor", label: "Outdoor" },
  { value: "indoor", label: "Indoor" },
];

export const SITE_TYPE_OPTIONS = [
  { value: "rooftop", label: "Rooftop" },
  { value: "greenfield", label: "Greenfield" },
];

export const SITE_PRIORITY_OPTIONS = [
  { value: "very_high", label: "Très haute", color: "#E63329" },
  { value: "high", label: "Haute", color: "#F59E0B" },
  { value: "medium", label: "Moyenne", color: "#06B6D4" },
  { value: "low", label: "Basse", color: "#4ADE80" },
];

export const ZONES_OPTIONS = [
  { value: "lagune1", label: "Lagune 1 — Abidjan Est" },
  { value: "lagune2", label: "Lagune 2 — Abidjan Ouest" },
  { value: "south", label: "Zone Sud" },
  { value: "east", label: "Zone Est" },
  { value: "west", label: "Zone Ouest" },
  { value: "center", label: "Zone Centre" },
  { value: "north", label: "Zone Nord" },
];

export const ZONES_LABEL = {
  lagune1: "Lagune 1",
  lagune2: "Lagune 2",
  south: "Zone Sud",
  east: "Zone Est",
  west: "Zone Ouest",
  center: "Zone Centre",
  north: "Zone Nord",
};

export const STATUS_STYLE = {
  pending: {
    bg: "rgba(139,158,183,0.1)",
    color: "#8B9EB7",
    border: "rgba(139,158,183,0.2)",
    label: "En attente",
  },
  in_progress: {
    bg: "rgba(245,158,11,0.1)",
    color: "#F59E0B",
    border: "rgba(245,158,11,0.2)",
    label: "En cours",
  },
  completed: {
    bg: "rgba(74,222,128,0.1)",
    color: "#4ADE80",
    border: "rgba(74,222,128,0.2)",
    label: "Complété",
  },
  critical: {
    bg: "rgba(230,51,41,0.1)",
    color: "#E63329",
    border: "rgba(230,51,41,0.2)",
    label: "Critique",
  },
};

export const CLIENT_COLORS = {
  MTN: {
    bg: "rgba(255,204,0,0.1)",
    color: "#FFCC00",
    border: "rgba(255,204,0,0.3)",
  },
  Orange: {
    bg: "rgba(255,120,0,0.1)",
    color: "#FF7800",
    border: "rgba(255,120,0,0.3)",
  },
  Moov: {
    bg: "rgba(6,182,212,0.1)",
    color: "#06B6D4",
    border: "rgba(6,182,212,0.3)",
  },
};

export const PRIORITY_STYLE = {
  very_high: {
    color: "#E63329",
    label: "Très haute",
    bg: "rgba(230,51,41,0.1)",
    border: "rgba(230,51,41,0.2)",
  },
  high: {
    color: "#F59E0B",
    label: "Haute",
    bg: "rgba(245,158,11,0.1)",
    border: "rgba(245,158,11,0.2)",
  },
  medium: {
    color: "#06B6D4",
    label: "Moyenne",
    bg: "rgba(6,182,212,0.1)",
    border: "rgba(6,182,212,0.2)",
  },
  low: {
    color: "#4ADE80",
    label: "Basse",
    bg: "rgba(74,222,128,0.1)",
    border: "rgba(74,222,128,0.2)",
  },
};
