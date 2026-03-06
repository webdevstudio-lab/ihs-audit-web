import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import StatCard from "../StatCard.jsx";

const TYPO_LABELS = {
  grid_only: "Grid Only",
  grid_acdg: "Grid+ACDG",
  grid_6kw_solar_acdg: "6kW Sol+ACDG",
  grid_6kw_solar_dcdg: "6kW Sol+DCDG",
  grid_12kw_solar_acdg: "12kW Sol+ACDG",
  grid_12kw_solar_dcdg: "12kW Sol+DCDG",
  gen_only: "Gen Only",
  solar_6kw_only: "Sol 6kW",
  solar_12kw_only: "Sol 12kW",
};

export default function TypologyView({
  typology,
  card,
  border,
  textP,
  textS,
  isDark,
}) {
  const data = typology.map((t) => ({
    name: TYPO_LABELS[t.typology] || t.typology,
    Total: t.total,
    Critiques: t.critical,
  }));

  return (
    <StatCard
      title="Répartition par typologie énergétique"
      card={card}
      border={border}
      textP={textP}
    >
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} layout="vertical" barGap={3}>
          <XAxis
            type="number"
            tick={{ fontSize: 10, fill: textS }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            dataKey="name"
            type="category"
            tick={{ fontSize: 10, fill: textS }}
            axisLine={false}
            tickLine={false}
            width={110}
          />
          <Tooltip
            contentStyle={{
              background: isDark ? "#0F1C2C" : "#fff",
              border: `1px solid ${border}`,
              borderRadius: "4px",
              fontSize: "11px",
            }}
          />
          <Legend wrapperStyle={{ fontSize: "10px" }} />
          <Bar dataKey="Total" fill="#06B6D4" radius={[0, 2, 2, 0]} />
          <Bar dataKey="Critiques" fill="#E63329" radius={[0, 2, 2, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </StatCard>
  );
}
