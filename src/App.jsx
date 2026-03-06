import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/auth.store.js";
import LoginPage from "./pages/auth/LoginPage.jsx";
import DashboardLayout from "./components/layout/DashboardLayout.jsx";
import DashboardPage from "./pages/dashboard/DashboardPage.jsx";
import SitesPage from "./pages/sites/SitesPage.jsx";
import TechniciansPage from "./pages/technicians/TechniciansPage.jsx";
import StatsPage from "./pages/stats/StatsPage.jsx";
import AuditsPage from "./pages/audits/AuditsPage.jsx";
import AuditDetailPage from "./pages/audits/AuditDetailPage.jsx";
import AuditUnavailablePage from "./pages/audits/AuditUnavailablePage.jsx";

function PrivateRoute({ children }) {
  const isAuth = useAuthStore((s) => s.isAuth);
  return isAuth ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        path="/"
        element={
          <PrivateRoute>
            <DashboardLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="sites" element={<SitesPage />} />
        <Route path="audits" element={<AuditsPage />} />
        <Route path="audits/unavailable" element={<AuditUnavailablePage />} />
        <Route path="audits/:id" element={<AuditDetailPage />} />
        <Route path="technicians" element={<TechniciansPage />} />
        <Route path="stats" element={<StatsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
