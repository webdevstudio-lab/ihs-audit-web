import { Zap, Shield } from "lucide-react";

export default function LoginHeader() {
  return (
    <div style={{ textAlign: "center", marginBottom: "32px" }}>
      {/* Logo */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "64px",
          height: "64px",
          borderRadius: "18px",
          background: "rgba(230,51,41,0.1)",
          border: "1px solid rgba(230,51,41,0.2)",
          marginBottom: "16px",
          position: "relative",
        }}
      >
        <Zap size={28} color="#E63329" />
        {/* Ping animation */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "18px",
            border: "1px solid rgba(230,51,41,0.2)",
            animation: "ping 2s cubic-bezier(0,0,0.2,1) infinite",
          }}
        />
      </div>

      <h1
        style={{
          fontSize: "24px",
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          color: "var(--text-primary)",
          letterSpacing: "0.02em",
          marginBottom: "4px",
        }}
      >
        IPT PowerTech
      </h1>

      <p
        style={{
          fontSize: "11px",
          color: "var(--text-muted)",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
        }}
      >
        IHS Audit Intelligence
      </p>

      <style>{`
        @keyframes ping {
          75%, 100% { transform: scale(1.4); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
