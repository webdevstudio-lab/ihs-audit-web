import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import StatCard from "../StatCard.jsx";

const CRIT_COLORS = {
  excellent: "#4ADE80",
  normal: "#22D3EE",
  elevated: "#F59E0B",
  high: "#F97316",
  critical: "#E63329",
  unknown: "#6B7280",
};

export default function CriticalityView({
  criticality,
  card,
  border,
  textP,
  textS,
  isDark,
}) {
  const data = criticality
    .filter((c) => c.count > 0)
    .map((c) => ({
      name: c.level.charAt(0).toUpperCase() + c.level.slice(1),
      Audits: c.count,
      fill: CRIT_COLORS[c.level] || "#8BA3BE",
    }));

  return (
    <StatCard
      title="Matrice de criticité des audits validés"
      card={card}
      border={border}
      textP={textP}
    >
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data}>
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: textS }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: textS }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: isDark ? "#0F1C2C" : "#fff",
              border: `1px solid ${border}`,
              borderRadius: "4px",
              fontSize: "11px",
            }}
          />
          <Bar dataKey="Audits" radius={[3, 3, 0, 0]}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div
        style={{
          display: "flex",
          gap: "8px",
          flexWrap: "wrap",
          marginTop: "12px",
        }}
      >
        {criticality.map((c) => (
          <div
            key={c.level}
            style={{
              padding: "4px 10px",
              borderRadius: "12px",
              fontSize: "10px",
              fontWeight: 600,
              background: `${CRIT_COLORS[c.level] || "#8BA3BE"}20`,
              color: CRIT_COLORS[c.level] || textS,
              border: `1px solid ${CRIT_COLORS[c.level] || "#8BA3BE"}40`,
            }}
          >
            {c.level} — {c.count}
          </div>
        ))}
      </div>
    </StatCard>
  );
}
