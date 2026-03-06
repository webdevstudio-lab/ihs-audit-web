import { useState, useEffect } from "react";

export default function TopbarClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: "11px",
        fontWeight: 600,
        color: "var(--text-secondary)",
        letterSpacing: "1px",
      }}
    >
      {String(time.getHours()).padStart(2, "0")}:
      {String(time.getMinutes()).padStart(2, "0")}:
      {String(time.getSeconds()).padStart(2, "0")}
    </div>
  );
}
