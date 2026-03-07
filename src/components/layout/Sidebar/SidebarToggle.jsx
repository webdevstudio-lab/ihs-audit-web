import { useUiStore } from "../../../store/ui.store.js";

// Pas de texte à traduire — les chevrons ‹ › sont des symboles universels
export default function SidebarToggle() {
  const { sidebarOpen, toggleSidebar } = useUiStore();

  return (
    <button
      onClick={toggleSidebar}
      style={{
        position: "absolute",
        right: "-10px",
        top: "72px",
        width: "20px",
        height: "20px",
        borderRadius: "50%",
        background: "#0F1E2E",
        border: "1px solid rgba(255,255,255,0.1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        color: "#4A6480",
        fontSize: "10px",
        transition: "all 0.2s",
        zIndex: 10,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "#F0F6FF";
        e.currentTarget.style.borderColor = "#E63329";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "#4A6480";
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
      }}
    >
      {sidebarOpen ? "‹" : "›"}
    </button>
  );
}
