import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import StatCard from "../StatCard.jsx";

export default function SolarView({
  data,
  card,
  border,
  textP,
  textS,
  isDark,
}) {
  return (
    <>
      <StatCard
        title="Couverture solaire du parc"
        card={card}
        border={border}
        textP={textP}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <ResponsiveContainer width={180} height={180}>
            <PieChart>
              <Pie
                data={data.pie}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                dataKey="value"
                paddingAngle={3}
              >
                {data.pie.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: isDark ? "#0F1C2C" : "#fff",
                  border: `1px solid ${border}`,
                  borderRadius: "4px",
                  fontSize: "11px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            {data.pie.map((item) => (
              <div
                key={item.name}
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "2px",
                    background: item.color,
                  }}
                />
                <div>
                  <div
                    style={{ fontSize: "11px", color: textP, fontWeight: 600 }}
                  >
                    {item.value} sites
                  </div>
                  <div style={{ fontSize: "9px", color: textS }}>
                    {item.name}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </StatCard>

      {data.breakdown.length > 0 && (
        <StatCard
          title="Détail des typologies solaires"
          card={card}
          border={border}
          textP={textP}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {data.breakdown.map((t) => (
              <div
                key={t.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 10px",
                  background: isDark
                    ? "rgba(74,222,128,0.05)"
                    : "rgba(74,222,128,0.06)",
                  border: "1px solid rgba(74,222,128,0.15)",
                  borderRadius: "4px",
                }}
              >
                <span style={{ fontSize: "11px", color: textP }}>{t.name}</span>
                <div style={{ display: "flex", gap: "12px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "#4ADE80",
                      fontWeight: 700,
                    }}
                  >
                    {t.total} sites
                  </span>
                  {t.critical > 0 && (
                    <span
                      style={{
                        fontSize: "11px",
                        color: "#E63329",
                        fontWeight: 700,
                      }}
                    >
                      {t.critical} critiques
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </StatCard>
      )}
    </>
  );
}
