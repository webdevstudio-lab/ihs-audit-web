import RadarBackground from "./components/RadarBackground.jsx";
import LoginHeader from "./components/LoginHeader.jsx";
import LoginForm from "./components/LoginForm.jsx";
import LoginFooter from "./components/LoginFooter.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import { useUiStore } from "../../store/ui.store.js";

export default function LoginPage() {
  const { theme } = useUiStore();
  const isLight = theme === "light";

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        overflow: "hidden",
        position: "relative",
        background: "var(--bg-primary)",
      }}
    >
      {/* Fond radar animé */}
      <RadarBackground />

      {/* Overlay lisibilité */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: isLight ? "rgba(240,244,248,0.55)" : "rgba(5,13,21,0.45)",
          backdropFilter: "blur(1px)",
        }}
      />

      {/* Gradients colorés */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          background: `
          radial-gradient(ellipse 60% 50% at 20% 20%, rgba(230,51,41,0.06) 0%, transparent 60%),
          radial-gradient(ellipse 50% 40% at 80% 80%, rgba(6,182,212,0.06) 0%, transparent 60%)
        `,
        }}
      />

      {/* Bouton theme */}
      <ThemeToggle />

      {/* Formulaire centré */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <LoginHeader />

        {/* Card */}
        <div
          className="card"
          style={{
            padding: "32px",
            position: "relative",
            overflow: "hidden",
            boxShadow: isLight
              ? "0 20px 60px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.05)"
              : "0 20px 60px rgba(0,0,0,0.5), 0 0 80px rgba(6,182,212,0.05)",
          }}
        >
          {/* Ligne rouge haut */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "2px",
              background: "#E63329",
              borderRadius: "14px 14px 0 0",
            }}
          />

          {/* Titre section */}
          <div style={{ marginBottom: "24px" }}>
            <p
              style={{
                fontSize: "11px",
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              Accès sécurisé — Administrateurs & Superviseurs
            </p>
          </div>

          <LoginForm />
        </div>

        <LoginFooter />
      </div>
    </div>
  );
}
