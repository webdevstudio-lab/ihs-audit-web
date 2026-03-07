import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useUiStore } from "../../../store/ui.store.js";
import {
  LayoutDashboard,
  MapPin,
  ClipboardList,
  Users,
  BarChart3,
} from "lucide-react";

export default function SidebarNav() {
  const { t } = useTranslation();
  const { sidebarOpen } = useUiStore();

  const NAV_ITEMS = [
    { to: "/", icon: LayoutDashboard, label: t("nav.dashboard"), end: true },
    { to: "/sites", icon: MapPin, label: t("nav.sites"), end: false },
    { to: "/audits", icon: ClipboardList, label: t("nav.audits"), end: false },
    {
      to: "/technicians",
      icon: Users,
      label: t("nav.technicians"),
      end: false,
    },
    { to: "/stats", icon: BarChart3, label: t("nav.stats"), end: false },
  ];

  return (
    <nav
      style={{
        padding: "14px 10px 8px",
        borderBottom: "1px solid var(--border)",
      }}
    >
      {sidebarOpen && (
        <div
          style={{
            fontSize: "9px",
            fontWeight: 700,
            color: "var(--text-muted)",
            textTransform: "uppercase",
            letterSpacing: "2px",
            marginBottom: "10px",
            paddingLeft: "4px",
          }}
        >
          {t("nav.label")}
        </div>
      )}

      {NAV_ITEMS.map(({ to, icon: Icon, label, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          title={!sidebarOpen ? label : ""}
          style={({ isActive }) => ({
            display: "flex",
            alignItems: "center",
            gap: sidebarOpen ? "10px" : "0",
            justifyContent: sidebarOpen ? "flex-start" : "center",
            padding: "8px",
            borderRadius: "3px",
            textDecoration: "none",
            marginBottom: "2px",
            position: "relative",
            transition: "all 0.15s",
            background: isActive ? "var(--nav-active-bg)" : "transparent",
            border: isActive
              ? "1px solid var(--nav-active-border)"
              : "1px solid transparent",
          })}
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <div
                  style={{
                    position: "absolute",
                    left: "-1px",
                    top: 0,
                    bottom: 0,
                    width: "2px",
                    background: "#E63329",
                    borderRadius: "1px",
                  }}
                />
              )}
              <Icon
                size={17}
                strokeWidth={1.8}
                color={isActive ? "#E63329" : "var(--nav-text)"}
                style={{ flexShrink: 0 }}
              />
              {sidebarOpen && (
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: isActive ? 600 : 400,
                    color: isActive
                      ? "var(--nav-text-active)"
                      : "var(--nav-text)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {label}
                </span>
              )}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
