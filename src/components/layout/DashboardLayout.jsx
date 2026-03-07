import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar/index.jsx";
import Topbar from "./Topbar/index.jsx";
import { useConnectionStatus } from "../../hooks/useConnectionStatus.js";
import ConnectionModal from "../ui/ConnectionModal.jsx";

// Pas de texte UI dans ce composant — les traductions sont dans ConnectionModal
export default function DashboardLayout() {
  const connectionStatus = useConnectionStatus();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        overflow: "hidden",
        background: "var(--bg-primary)",
        color: "var(--text-primary)",
        transition: "background 0.3s ease, color 0.3s ease",
      }}
    >
      <ConnectionModal {...connectionStatus} />
      <Topbar />

      <div
        style={{
          display: "flex",
          flex: 1,
          overflow: "hidden",
          position: "relative",
          minHeight: 0,
        }}
      >
        <Sidebar />

        <main
          style={{
            flex: 1,
            overflow: "hidden",
            background: "var(--main-bg)",
            position: "relative",
            transition: "background 0.3s ease",
            minWidth: 0,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Grille de fond */}
          <div
            style={{
              position: "fixed",
              inset: 0,
              pointerEvents: "none",
              backgroundImage: `
                linear-gradient(var(--grid-color) 1px, transparent 1px),
                linear-gradient(90deg, var(--grid-color) 1px, transparent 1px)
              `,
              backgroundSize: "48px 48px",
              zIndex: 0,
            }}
          />

          <div
            style={{
              position: "relative",
              zIndex: 1,
              flex: 1,
              minHeight: 0,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
