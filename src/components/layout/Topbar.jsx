import { useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/auth.store.js";
import { Bell, Search, Shield, Wifi } from "lucide-react";
import { useState, useEffect } from "react";

const PAGE_TITLES = {
  "/": { title: "Dashboard", subtitle: "Vue globale du parc telecom" },
  "/sites": { title: "Sites", subtitle: "Gestion des sites telecom" },
  "/audits": { title: "Audits", subtitle: "Suivi des audits terrain" },
  "/technicians": { title: "Techniciens", subtitle: "Gestion des equipes" },
  "/stats": { title: "Statistiques", subtitle: "Analyses et rapports" },
};

export default function Topbar() {
  const location = useLocation();
  const { user } = useAuthStore();
  const [time, setTime] = useState(new Date());
  const [search, setSearch] = useState("");

  // Horloge temps reel
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const page = PAGE_TITLES[location.pathname] || {
    title: "IPT PowerTech",
    subtitle: "",
  };

  return (
    <header
      className="h-14 bg-navy-900/80 backdrop-blur-sm border-b border-white/5
                       flex items-center px-6 gap-4 flex-shrink-0 sticky top-0 z-30"
    >
      {/* Titre page */}
      <div className="flex-1">
        <h1 className="text-sm font-display font-semibold text-white">
          {page.title}
        </h1>
        <p className="text-[10px] text-white/40 tracking-wider uppercase">
          {page.subtitle}
        </p>
      </div>

      {/* Barre de recherche */}
      <div className="relative hidden md:flex items-center">
        <Search size={14} className="absolute left-3 text-white/30" />
        <input
          type="text"
          placeholder="Rechercher un site, audit..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-navy-800 border border-white/5 rounded-lg
                     pl-9 pr-4 py-2 text-xs text-white placeholder-white/30
                     outline-none focus:border-brand-cyan/50 w-56
                     transition-colors"
        />
      </div>

      {/* Indicateur live */}
      <div className="flex items-center gap-2 text-[10px] text-white/40">
        <div className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
        <span className="hidden sm:block">LIVE</span>
      </div>

      {/* Heure */}
      <div className="hidden sm:block text-[10px] font-mono text-white/40 tabular-nums">
        {time.toLocaleTimeString("fr-FR")}
      </div>

      {/* Notifications */}
      <button
        className="relative p-2 rounded-lg text-white/40
                         hover:text-white hover:bg-white/5 transition-colors"
      >
        <Bell size={16} />
        {/* Badge notification */}
        <span
          className="absolute top-1 right-1 w-2 h-2
                         bg-brand-red rounded-full border border-navy-900"
        />
      </button>

      {/* Role badge */}
      <div
        className="flex items-center gap-2 px-3 py-1.5
                      bg-brand-cyan/10 border border-brand-cyan/20 rounded-lg"
      >
        <Shield size={12} className="text-brand-cyan" />
        <span className="text-[10px] text-brand-cyan font-medium uppercase tracking-wider">
          {user?.role}
        </span>
      </div>
    </header>
  );
}
