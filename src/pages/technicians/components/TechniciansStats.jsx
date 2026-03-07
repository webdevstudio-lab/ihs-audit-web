import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { usersApi } from "../../../api/users.api.js";
import { useSocket } from "../../../hooks/useSocket.js";

export default function TechniciansStats() {
  const { t } = useTranslation();
  const { isConnected } = useSocket();

  const { data } = useQuery({
    queryKey: ["technicians-list"],
    queryFn: () => usersApi.list({ role: "technician" }).then((r) => r.data),
    refetchInterval: isConnected ? false : 30000,
  });

  const list = data?.data || [];
  const total = list.length;
  const active = list.filter((t) => t.isActive).length;
  const inactive = total - active;
  const working = list.filter((t) => t.currentAudit).length;

  const STATS = [
    {
      key: "total",
      value: total,
      color: "#06B6D4",
      border: "rgba(6,182,212,0.2)",
    },
    {
      key: "active",
      value: active,
      color: "#4ADE80",
      border: "rgba(74,222,128,0.2)",
    },
    {
      key: "inactive",
      value: inactive,
      color: "#F59E0B",
      border: "rgba(245,158,11,0.2)",
    },
    {
      key: "working",
      value: working,
      color: "#E63329",
      border: "rgba(230,51,41,0.2)",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4,1fr)",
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
            padding: "16px 20px",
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
              fontSize: "28px",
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
            {t(`technicians.stats.${key}`)}
          </div>
        </div>
      ))}
    </div>
  );
}
