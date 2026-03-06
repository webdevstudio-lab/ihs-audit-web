import { useQuery } from "@tanstack/react-query";
import { usersApi } from "../../../api/users.api.js";
import { useSocket } from "../../../hooks/useSocket.js";

export default function TechniciansStats() {
  const { isConnected } = useSocket();

  const { data } = useQuery({
    queryKey: ["technicians-list"],
    queryFn: () => usersApi.list({ role: "technician" }).then((r) => r.data),
    refetchInterval: isConnected ? false : 30000, // polling si pas de socket
  });

  const list = data?.data || [];
  const total = list.length;
  const active = list.filter((t) => t.isActive).length;
  const inactive = total - active;
  const working = list.filter((t) => t.currentAudit).length;

  const STATS = [
    {
      label: "Total",
      value: total,
      color: "#06B6D4",
      border: "rgba(6,182,212,0.2)",
    },
    {
      label: "Actifs",
      value: active,
      color: "#4ADE80",
      border: "rgba(74,222,128,0.2)",
    },
    {
      label: "Inactifs",
      value: inactive,
      color: "#F59E0B",
      border: "rgba(245,158,11,0.2)",
    },
    {
      label: "En audit",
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
      {STATS.map(({ label, value, color, border }) => (
        <div
          key={label}
          style={{
            background: "var(--bg-card)",
            border: `1px solid ${border}`,
            borderRadius: "6px",
            padding: "16px 20px",
            position: "relative",
            overflow: "hidden",
            transition: "border-color 0.2s",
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
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
