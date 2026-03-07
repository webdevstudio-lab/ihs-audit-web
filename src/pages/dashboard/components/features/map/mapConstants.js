export const STATUS_CFG = {
  pending: { color: "#6B7280", label: "En attente", glow: "none" },
  in_progress: {
    color: "#F59E0B",
    label: "En cours",
    glow: "rgba(245,158,11,0.5)",
  },
  completed: {
    color: "#4ADE80",
    label: "Audité",
    glow: "rgba(74,222,128,0.4)",
  },
  critical: {
    color: "#E63329",
    label: "Critique",
    glow: "rgba(230,51,41,0.6)",
  },
};

export const CLIENT_COLORS = {
  MTN: {
    bg: "rgba(255,204,0,0.15)",
    color: "#FFCC00",
    border: "rgba(255,204,0,0.3)",
  },
  Orange: {
    bg: "rgba(255,120,0,0.15)",
    color: "#FF7800",
    border: "rgba(255,120,0,0.3)",
  },
  Moov: {
    bg: "rgba(6,182,212,0.15)",
    color: "#06B6D4",
    border: "rgba(6,182,212,0.3)",
  },
};

export const TILE_URLS = {
  dark: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
  light: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
};

export const CI_CENTER = [7.54, -5.55];

export const FILTERS_STATUS = [
  { val: "all", label: "Tous" },
  { val: "critical", label: "⚠ Critiques" },
  { val: "in_progress", label: "● En cours" },
  { val: "pending", label: "◌ En attente" },
  { val: "completed", label: "✓ Complétés" },
];

export const CLIENT_OPTS = [
  { val: "all", label: "Tous clients" },
  { val: "MTN", label: "MTN" },
  { val: "Orange", label: "Orange" },
  { val: "Moov", label: "Moov" },
];

export const ZONE_OPTS = [
  { val: "all", label: "Toutes zones" },
  { val: "lagune1", label: "Grand Abidjan" },
  { val: "lagune2", label: "Lagune 2" },
  { val: "south", label: "Zone Sud" },
  { val: "east", label: "Zone Est" },
  { val: "west", label: "Zone Ouest" },
  { val: "center", label: "Zone Centre" },
  { val: "north", label: "Zone Nord" },
];

export const TYPOLOGY_OPTS = [
  { val: "all", label: "Toutes typologies" },
  { val: "grid_only", label: "Grid Only" },
  { val: "grid_acdg", label: "Grid — ACDG" },
  { val: "grid_6kw_solar_acdg", label: "Grid + 6KW Solar — ACDG" },
  { val: "grid_6kw_solar_dcdg", label: "Grid + 6KW Solar — DCDG" },
  { val: "grid_12kw_solar_acdg", label: "Grid + 12KW Solar — ACDG" },
  { val: "grid_12kw_solar_dcdg", label: "Grid + 12KW Solar — DCDG" },
  { val: "gen_only", label: "Gen Only" },
  { val: "solar_6kw_only", label: "6KW Solar Only" },
  { val: "solar_12kw_only", label: "12KW Solar Only" },
];

export const TYPOLOGY_LABEL = {
  grid_only: "Grid Only",
  grid_acdg: "Grid — ACDG",
  grid_6kw_solar_acdg: "Grid + 6KW Solar — ACDG",
  grid_6kw_solar_dcdg: "Grid + 6KW Solar — DCDG",
  grid_12kw_solar_acdg: "Grid + 12KW Solar — ACDG",
  grid_12kw_solar_dcdg: "Grid + 12KW Solar — DCDG",
  gen_only: "Gen Only",
  solar_6kw_only: "6KW Solar Only",
  solar_12kw_only: "12KW Solar Only",
};

export const CONFIG_OPTS = [
  { val: "all", label: "Toutes configs" },
  { val: "outdoor", label: "Outdoor" },
  { val: "indoor", label: "Indoor" },
];

export const SITE_TYPE_OPTS = [
  { val: "all", label: "Tous types" },
  { val: "rooftop", label: "Rooftop" },
  { val: "greenfield", label: "Greenfield" },
];

export const EQUIPMENT_OPTS = [
  { val: "all", label: "Tous équipements" },
  { val: "battery", label: "Batteries" },
  { val: "generator", label: "Générateurs" },
  { val: "rectifier", label: "Redresseurs" },
  { val: "solar", label: "Panneaux Solaires" },
  { val: "fuelTank", label: "Réservoir Carburant" },
  { val: "earthing", label: "Mise à la Terre" },
  { val: "compteurCIE", label: "Compteur CIE" },
];

export const BRANDS_BY_EQUIPMENT = {
  battery: [
    "all",
    "Enersys",
    "Fiamm",
    "Haze",
    "CSB Battery",
    "Sonnenschein",
    "Exide",
    "Victron Energy",
    "VRLA Tech",
    "Narada",
    "Coslight",
    "Autre",
  ],
  generator: [
    "all",
    "Perkins",
    "Cummins",
    "FG Wilson",
    "Himoinsa",
    "SDMO",
    "Kohler",
    "Caterpillar",
    "Stamford",
    "Volvo Penta",
    "MTU",
    "IPT-Trion",
    "Autre",
  ],
  rectifier: [
    "all",
    "Huawei",
    "Eltek",
    "Emerson",
    "ZTE",
    "Delta Electronics",
    "Vertiv",
    "ABB",
    "Schneider Electric",
    "Eaton",
    "GE Power",
    "Autre",
  ],
  solar: [
    "all",
    "Jinko Solar",
    "LONGi Solar",
    "Canadian Solar",
    "Trina Solar",
    "JA Solar",
    "Risen Energy",
    "Suntech",
    "Hanwha Q CELLS",
    "First Solar",
    "Astronergy",
    "Autre",
  ],
  fuelTank: ["all"],
  earthing: ["all"],
  compteurCIE: ["all"],
};

export const CONDITION_OPTS = [
  { val: "all", label: "Tout état" },
  { val: "excellent", label: "Excellent" },
  { val: "good", label: "Bon" },
  { val: "fair", label: "Moyen" },
  { val: "poor", label: "Mauvais" },
  { val: "critical", label: "Critique" },
];
