import { useState } from "react";
import { Search } from "lucide-react";

export default function TopbarSearch() {
  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);

  return (
    <div
      style={{ position: "relative", display: "flex", alignItems: "center" }}
    >
      <Search
        size={13}
        style={{
          position: "absolute",
          left: "12px",
          color: "var(--text-muted)",
          pointerEvents: "none",
        }}
      />
      <input
        type="text"
        placeholder="Rechercher..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          background: "var(--bg-card)",
          border: `1px solid ${focused ? "var(--border-focus)" : "var(--border)"}`,
          borderRadius: "8px",
          padding: "7px 12px 7px 32px",
          fontSize: "12px",
          color: "var(--text-primary)",
          outline: "none",
          width: "200px",
          transition: "all 0.2s ease",
        }}
      />
    </div>
  );
}
