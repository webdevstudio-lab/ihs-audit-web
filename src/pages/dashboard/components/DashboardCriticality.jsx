import { useTranslation } from "react-i18next";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const COLORS = {
  excellent: "#4ADE80",
  normal: "#06B6D4",
  elevated: "#F59E0B",
  high: "#FB923C",
  critical: "#E63329",
  unknown: "#6B7280",
};

export default function DashboardCriticality({ data }) {
  const { t } = useTranslation();

  const formatted = (data || []).map((d) => ({
    ...d,
    label: t(`dashboard.criticality.labels.${d.level}`, {
      defaultValue: d.level,
    }),
    color: COLORS[d.level] || "#6B7280",
  }));

  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "6px",
        padding: "16px",
        height: "100%",
      }}
    >
      <p
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "12px",
          fontWeight: 700,
          color: "var(--text-primary)",
          margin: "0 0 12px",
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        {t("dashboard.criticality.title")}
      </p>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart
          data={formatted}
          margin={{ top: 5, right: 5, left: -25, bottom: 0 }}
        >
          <XAxis
            dataKey="label"
            tick={{ fontSize: 9, fill: "var(--text-muted)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 9, fill: "var(--text-muted)" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              borderRadius: "4px",
              fontSize: "11px",
              color: "var(--text-primary)",
            }}
            formatter={(v) => [v, t("dashboard.criticality.tooltip")]}
          />
          <Bar dataKey="count" radius={[3, 3, 0, 0]} maxBarSize={32}>
            {formatted.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
