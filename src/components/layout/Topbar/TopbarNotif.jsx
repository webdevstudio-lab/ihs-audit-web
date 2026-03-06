import { useState } from "react";
import { Bell } from "lucide-react";

export default function TopbarNotif() {
  const [count] = useState(3);

  return (
    <button
      title="Notifications"
      style={{
        position: "relative",
        background: "none",
        border: "none",
        cursor: "pointer",
        color: "var(--text-muted)",
        padding: "6px",
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "var(--text-primary)";
        e.currentTarget.style.background = "var(--bg-card)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "var(--text-muted)";
        e.currentTarget.style.background = "none";
      }}
    >
      <Bell size={17} />
      {count > 0 && (
        <span
          style={{
            position: "absolute",
            top: "2px",
            right: "2px",
            width: "16px",
            height: "16px",
            borderRadius: "50%",
            background: "#E63329",
            fontSize: "9px",
            fontWeight: 700,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid var(--bg-secondary)",
          }}
        >
          {count}
        </span>
      )}
    </button>
  );
}
