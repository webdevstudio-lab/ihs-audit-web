import { useTranslation } from "react-i18next";
import {
  Activity,
  MapPin,
  CheckCircle,
  AlertTriangle,
  Users,
  Clock,
} from "lucide-react";

export default function DashboardKPIRow({ global: d }) {
  const { t } = useTranslation();

  if (!d) return null;

  const KPIS = [
    {
      key: "totalSites",
      value: d.totalSites ?? 0,
      icon: <MapPin size={16} />,
      color: "#06B6D4",
      border: "rgba(6,182,212,0.2)",
      bg: "rgba(6,182,212,0.08)",
    },
    {
      key: "completedAudits",
      value: d.completedAudits ?? 0,
      icon: <CheckCircle size={16} />,
      color: "#4ADE80",
      border: "rgba(74,222,128,0.2)",
      bg: "rgba(74,222,128,0.08)",
    },
    {
      key: "inProgress",
      value: d.inProgressAudits ?? 0,
      icon: <Activity size={16} />,
      color: "#F59E0B",
      border: "rgba(245,158,11,0.2)",
      bg: "rgba(245,158,11,0.08)",
    },
    {
      key: "submitted",
      value: d.submittedAudits ?? 0,
      icon: <Clock size={16} />,
      color: "#A78BFA",
      border: "rgba(167,139,250,0.2)",
      bg: "rgba(167,139,250,0.08)",
    },
    {
      key: "critical",
      value: d.criticalSites ?? 0,
      icon: <AlertTriangle size={16} />,
      color: "#E63329",
      border: "rgba(230,51,41,0.2)",
      bg: "rgba(230,51,41,0.08)",
    },
    {
      key: "activeTechs",
      value: d.activeTechniciansCount ?? 0,
      icon: <Users size={16} />,
      color: "#34D399",
      border: "rgba(52,211,153,0.2)",
      bg: "rgba(52,211,153,0.08)",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(6, 1fr)",
        gap: "10px",
      }}
    >
      {KPIS.map(({ key, value, icon, color, border, bg }) => (
        <div
          key={key}
          style={{
            background: "var(--bg-card)",
            border: `1px solid ${border}`,
            borderRadius: "6px",
            padding: "12px 14px",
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
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginBottom: "8px",
            }}
          >
            <div
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "5px",
                background: bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color,
              }}
            >
              {icon}
            </div>
          </div>
          <div
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "22px",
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
              fontSize: "9px",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.8px",
              lineHeight: 1.3,
            }}
          >
            {t(`dashboard.kpi.${key}`)}
          </div>
        </div>
      ))}
    </div>
  );
}
