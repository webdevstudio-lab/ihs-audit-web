import { useLocation } from "react-router-dom";

const TITLES = {
  "/": { title: "Dashboard", sub: "Vue globale du parc télécom" },
  "/sites": { title: "Sites", sub: "Gestion des sites télécom" },
  "/audits": { title: "Audits", sub: "Suivi des audits terrain" },
  "/technicians": { title: "Techniciens", sub: "Gestion des équipes" },
  "/stats": { title: "Statistiques", sub: "Analyses et rapports" },
};

export default function TopbarTitle() {
  const { pathname } = useLocation();
  const page = TITLES[pathname] || { title: "IPT PowerTech", sub: "" };

  return (
    <div style={{ flex: 1 }}>
      <h1
        style={{
          fontSize: "14px",
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 600,
          color: "var(--text-primary)",
          transition: "color 0.3s ease",
          margin: 0,
        }}
      >
        {page.title}
      </h1>
      <p
        style={{
          fontSize: "10px",
          color: "var(--text-muted)",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          transition: "color 0.3s ease",
          margin: 0,
        }}
      >
        {page.sub}
      </p>
    </div>
  );
}
