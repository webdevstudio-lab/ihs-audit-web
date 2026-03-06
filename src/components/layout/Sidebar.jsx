import { NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/auth.store.js";
import { useUiStore } from "../../store/ui.store.js";
import { authApi } from "../../api/auth.api.js";
import { notify } from "../../utils/toast.jsx";
import {
  LayoutDashboard,
  MapPin,
  Users,
  ClipboardList,
  BarChart3,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Shield,
  Zap,
} from "lucide-react";

const NAV = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard", end: true },
  { to: "/sites", icon: MapPin, label: "Sites" },
  { to: "/audits", icon: ClipboardList, label: "Audits" },
  { to: "/technicians", icon: Users, label: "Techniciens" },
  { to: "/stats", icon: BarChart3, label: "Statistiques" },
];

export default function Sidebar() {
  const { user, refreshToken, logout } = useAuthStore();
  const { sidebarOpen, toggleSidebar } = useUiStore();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await authApi.logout(refreshToken);
    } catch {}
    logout();
    notify.info("Deconnexion reussie");
    navigate("/login");
  }

  return (
    <aside
      className={`
      relative flex flex-col h-screen bg-navy-900 border-r border-white/5
      transition-all duration-300 ease-in-out flex-shrink-0
      ${sidebarOpen ? "w-56" : "w-16"}
    `}
    >
      {/* Ligne rouge IPT en haut */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-brand-red" />

      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/5">
        <div
          className="w-8 h-8 rounded-lg bg-brand-red/20 border border-brand-red/30
                        flex items-center justify-center flex-shrink-0"
        >
          <Zap size={16} className="text-brand-red" />
        </div>
        {sidebarOpen && (
          <div className="overflow-hidden">
            <p className="text-xs font-display font-bold text-white tracking-widest uppercase">
              IPT
            </p>
            <p className="text-[10px] text-white/40 tracking-wider uppercase">
              PowerTech
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {NAV.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-lg
              transition-all duration-200 group relative
              ${
                isActive
                  ? "bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20"
                  : "text-white/50 hover:text-white hover:bg-white/5"
              }
            `}
          >
            {({ isActive }) => (
              <>
                {/* Indicateur actif */}
                {isActive && (
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2
                                  w-0.5 h-5 bg-brand-cyan rounded-r-full"
                  />
                )}

                <Icon size={18} className="flex-shrink-0" />

                {sidebarOpen && (
                  <span className="text-sm font-medium truncate">{label}</span>
                )}

                {/* Tooltip si sidebar fermee */}
                {!sidebarOpen && (
                  <div
                    className="absolute left-full ml-2 px-2 py-1 bg-navy-800
                                  border border-white/10 rounded-lg text-xs text-white
                                  whitespace-nowrap opacity-0 group-hover:opacity-100
                                  transition-opacity pointer-events-none z-50"
                  >
                    {label}
                  </div>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Profil utilisateur */}
      <div className="border-t border-white/5 p-3">
        {sidebarOpen ? (
          <div className="flex items-center gap-3 px-2 py-2">
            <div
              className="w-8 h-8 rounded-full bg-brand-red/20 border border-brand-red/30
                            flex items-center justify-center flex-shrink-0"
            >
              <span className="text-xs font-bold text-brand-red">
                {user?.name?.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-medium text-white truncate">
                {user?.name}
              </p>
              <p className="text-[10px] text-white/40 capitalize">
                {user?.role}
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg text-white/30 hover:text-red-400
                         hover:bg-red-400/10 transition-colors"
              title="Deconnexion"
            >
              <LogOut size={14} />
            </button>
          </div>
        ) : (
          <button
            onClick={handleLogout}
            className="w-full flex justify-center p-2 rounded-lg
                       text-white/30 hover:text-red-400 hover:bg-red-400/10
                       transition-colors"
            title="Deconnexion"
          >
            <LogOut size={16} />
          </button>
        )}
      </div>

      {/* Bouton toggle */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-20 w-6 h-6 bg-navy-800
                   border border-white/10 rounded-full
                   flex items-center justify-center
                   text-white/50 hover:text-white
                   transition-colors z-10"
      >
        {sidebarOpen ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
      </button>
    </aside>
  );
}
