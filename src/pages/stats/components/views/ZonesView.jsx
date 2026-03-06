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

const ZONE_LABELS = {
  lagune1: "Gd Abidjan",
  lagune2: "Lagune 2",
  south: "Sud",
  east: "Est",
  west: "Ouest",
  center: "Centre",
  north: "Nord",
};

export default function ZonesView({
  zones,
  card,
  border,
  textP,
  textS,
  isDark,
}) {
  const data = zones
    .filter((z) => z.total > 0)
    .map((z) => ({
      name: ZONE_LABELS[z.zone] || z.zone,
      Total: z.total,
      Audités: z.completed,
      Critiques: z.critical,
    }));

  return (
    <StatCard
      title="Avancement par zone géographique"
      card={card}
      border={border}
      textP={textP}
    >
      <ResponsiveContainer width="100%" height={260}>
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
            width={75}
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
          <Bar dataKey="Total" fill="#8BA3BE" radius={[0, 2, 2, 0]} />
          <Bar dataKey="Audités" fill="#4ADE80" radius={[0, 2, 2, 0]} />
          <Bar dataKey="Critiques" fill="#E63329" radius={[0, 2, 2, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </StatCard>
  );
}
