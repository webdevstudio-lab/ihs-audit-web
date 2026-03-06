import { useQuery } from "@tanstack/react-query";
import { statsApi } from "../../../api/stats.api.js";
import { useUiStore } from "../../../store/ui.store.js";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SidebarLogo from "./SidebarLogo.jsx";
import SidebarNav from "./SidebarNav.jsx";
import SidebarMiniStats from "./sidebarMiniStats.jsx";
import SidebarProfile from "./SidebarProfile.jsx";

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useUiStore();

  const { data: stats } = useQuery({
    queryKey: ["stats-global"],
    queryFn: () => statsApi.global().then((r) => r.data.data),
  });

  return (
    <aside
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        width: sidebarOpen ? "220px" : "52px",
        minWidth: sidebarOpen ? "220px" : "52px",
        flexShrink: 0,
        borderRight: "1px solid var(--border)",
        transition: "width 0.3s ease, min-width 0.3s ease",
        overflow: "visible",
        zIndex: 20,
      }}
    >
      {/* Fond opaque — couche dédiée */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "var(--bg-secondary)",
          transition: "background 0.3s ease",
          zIndex: 0,
        }}
      />

      {/* Ligne rouge gauche */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "2px",
          height: "100%",
          background: "linear-gradient(180deg, #E63329 0%, transparent 40%)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Contenu au-dessus du fond */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          overflow: "hidden",
          zIndex: 1,
        }}
      >
        {/* <SidebarLogo /> */}
        <SidebarNav />
        {sidebarOpen && <SidebarMiniStats stats={stats} />}
        <div style={{ flex: 1 }} />
        <SidebarProfile />
      </div>

      {/* Bouton toggle */}
      <button
        onClick={toggleSidebar}
        title={sidebarOpen ? "Réduire" : "Agrandir"}
        style={{
          position: "absolute",
          right: "-12px",
          top: "62px",
          width: "24px",
          height: "24px",
          borderRadius: "50%",
          background: "var(--bg-secondary)",
          border: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          transition: "all 0.2s",
          zIndex: 50,
          boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "#E63329";
          e.currentTarget.style.background = "#E63329";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "var(--border)";
          e.currentTarget.style.background = "var(--bg-secondary)";
        }}
      >
        {sidebarOpen ? (
          <ChevronLeft size={13} color="var(--text-secondary)" />
        ) : (
          <ChevronRight size={13} color="var(--text-secondary)" />
        )}
      </button>
    </aside>
  );
}
