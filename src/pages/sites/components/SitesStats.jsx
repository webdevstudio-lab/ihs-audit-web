import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { sitesApi } from "../../../api/sites.api.js";
import { useSocket } from "../../../hooks/useSocket.js";

export default function SitesStats() {
  const { t } = useTranslation();
  const { isConnected } = useSocket();

  const { data } = useQuery({
    queryKey: ["sites-list"],
    queryFn: () => sitesApi.list({ limit: 1000 }).then((r) => r.data),
    refetchInterval: isConnected ? false : 30000,
  });

  const list = data?.data || [];
  const total = list.length;
  const pending = list.filter((s) => s.status === "pending").length;
  const inProgress = list.filter((s) => s.status === "in_progress").length;
  const completed = list.filter((s) => s.status === "completed").length;
  const critical = list.filter((s) => s.status === "critical").length;

  const STATS = [
    {
      key: "total",
      value: total,
      color: "#06B6D4",
      border: "rgba(6,182,212,0.2)",
    },
    {
      key: "pending",
      value: pending,
      color: "#8B9EB7",
      border: "rgba(139,158,183,0.2)",
    },
    {
      key: "inProgress",
      value: inProgress,
      color: "#F59E0B",
      border: "rgba(245,158,11,0.2)",
    },
    {
      key: "completed",
      value: completed,
      color: "#4ADE80",
      border: "rgba(74,222,128,0.2)",
    },
    {
      key: "critical",
      value: critical,
      color: "#E63329",
      border: "rgba(230,51,41,0.2)",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5,1fr)",
        gap: "12px",
        marginBottom: "20px",
      }}
    >
      {STATS.map(({ key, value, color, border }) => (
        <div
          key={key}
          style={{
            background: "var(--bg-card)",
            border: `1px solid ${border}`,
            borderRadius: "6px",
            padding: "14px 16px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "2px",
              background: color,
            }}
          />
          <div
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: "26px",
              fontWeight: 700,
              color,
              lineHeight: 1,
              marginBottom: "4px",
            }}
          >
            {value}
          </div>
          <div
            style={{
              fontSize: "10px",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            {t(`sites.stats.${key}`)}
          </div>
        </div>
      ))}
    </div>
  );
}
