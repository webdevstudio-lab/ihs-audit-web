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

const CLIENT_COLORS = { MTN: "#FFCC00", Orange: "#FF7800", Moov: "#06B6D4" };

export default function ClientsView({
  clients,
  card,
  border,
  textP,
  textS,
  isDark,
}) {
  const data = clients.map((c) => ({
    name: c.client,
    Total: c.total,
    Audités: c.completed,
    Critiques: c.critical,
  }));

  return (
    <>
      <StatCard
        title="Sites par opérateur"
        card={card}
        border={border}
        textP={textP}
      >
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data} barGap={4}>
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
            <Legend wrapperStyle={{ fontSize: "10px" }} />
            <Bar dataKey="Total" fill="#8BA3BE" radius={[2, 2, 0, 0]} />
            <Bar dataKey="Audités" fill="#4ADE80" radius={[2, 2, 0, 0]} />
            <Bar dataKey="Critiques" fill="#E63329" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </StatCard>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "10px",
        }}
      >
        {clients.map((c) => (
          <div
            key={c.client}
            style={{
              background: card,
              border: `1px solid ${border}`,
              borderRadius: "6px",
              padding: "14px",
              borderTop: `3px solid ${CLIENT_COLORS[c.client] || "#8BA3BE"}`,
            }}
          >
            <div
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: CLIENT_COLORS[c.client] || textP,
              }}
            >
              {c.client}
            </div>
            <div
              style={{
                fontSize: "22px",
                fontWeight: 700,
                color: textP,
                marginTop: "6px",
              }}
            >
              {c.total}
            </div>
            <div style={{ fontSize: "9px", color: textS, marginTop: "2px" }}>
              sites total
            </div>
            <div
              style={{
                marginTop: "10px",
                height: "4px",
                background: isDark
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(0,0,0,0.08)",
                borderRadius: "2px",
              }}
            >
              <div
                style={{
                  height: "100%",
                  borderRadius: "2px",
                  background: CLIENT_COLORS[c.client] || "#8BA3BE",
                  width: `${c.progress}%`,
                }}
              />
            </div>
            <div style={{ fontSize: "9px", color: textS, marginTop: "4px" }}>
              {c.progress}% audité
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
