import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { sitesApi } from "../../api/sites.api.js";
import { useSocket } from "../../hooks/useSocket.js";
import SitesHeader from "./components/SitesHeader.jsx";
import SitesStats from "./components/SitesStats.jsx";
import SitesFilters from "./components/SitesFilters.jsx";
import SitesTable from "./components/SitesTable.jsx";
import SitesGrid from "./components/SitesGrid.jsx";
import SiteDrawer from "./components/SiteDrawer.jsx";
import SiteModal from "./components/SiteModal.jsx";
import SiteDeleteModal from "./components/SiteDeleteModal.jsx";
import { Wifi, WifiOff } from "lucide-react";

export default function SitesPage() {
  const { t } = useTranslation();
  const { isConnected } = useSocket();

  const [view, setView] = useState("table");
  const [showCreate, setShowCreate] = useState(false);
  const [editSite, setEditSite] = useState(null);
  const [viewSite, setViewSite] = useState(null);
  const [deleteSite, setDeleteSite] = useState(null);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({
    status: "all",
    zone: "",
    client: "",
    priority: "",
    typology: "",
  });

  const { data, isLoading } = useQuery({
    queryKey: ["sites-list"],
    queryFn: () => sitesApi.list({ limit: 1000 }).then((r) => r.data),
    refetchInterval: isConnected ? false : 30000,
  });

  function handleFilter(key, value) {
    setFilters((f) => ({ ...f, [key]: value }));
  }

  const sites = useMemo(() => {
    let list = data?.data || [];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (s) =>
          s.name?.toLowerCase().includes(q) ||
          s.code?.toLowerCase().includes(q) ||
          s.city?.toLowerCase().includes(q),
      );
    }
    if (filters.status && filters.status !== "all")
      list = list.filter((s) => s.status === filters.status);
    if (filters.zone) list = list.filter((s) => s.zone === filters.zone);
    if (filters.client)
      list = list.filter((s) => s.clients?.includes(filters.client));
    if (filters.priority)
      list = list.filter((s) => s.priority === filters.priority);
    if (filters.typology)
      list = list.filter((s) => s.typology === filters.typology);
    return list;
  }, [data, search, filters]);

  return (
    <div style={{ padding: "24px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "16px",
          alignItems: "center",
          gap: "6px",
        }}
      >
        {isConnected ? (
          <>
            <Wifi size={12} color="#4ADE80" />
            <span style={{ fontSize: "10px", color: "#4ADE80" }}>
              {t("sites.realtimeActive")}
            </span>
          </>
        ) : (
          <>
            <WifiOff size={12} color="#F59E0B" />
            <span style={{ fontSize: "10px", color: "#F59E0B" }}>
              {t("sites.polling")}
            </span>
          </>
        )}
      </div>

      <SitesHeader
        onCreateClick={() => setShowCreate(true)}
        view={view}
        onViewChange={setView}
      />
      <SitesStats />
      <SitesFilters
        onSearch={setSearch}
        onFilter={handleFilter}
        filters={filters}
      />

      {view === "table" ? (
        <SitesTable
          sites={sites}
          loading={isLoading}
          onView={setViewSite}
          onEdit={setEditSite}
          onDelete={setDeleteSite}
        />
      ) : (
        <SitesGrid
          sites={sites}
          loading={isLoading}
          onView={setViewSite}
          onEdit={setEditSite}
          onDelete={setDeleteSite}
        />
      )}

      {showCreate && <SiteModal onClose={() => setShowCreate(false)} />}
      {editSite && (
        <SiteModal site={editSite} onClose={() => setEditSite(null)} />
      )}
      {deleteSite && (
        <SiteDeleteModal
          site={deleteSite}
          onClose={() => setDeleteSite(null)}
        />
      )}
      {viewSite && (
        <SiteDrawer
          site={viewSite}
          onClose={() => setViewSite(null)}
          onEdit={(s) => {
            setEditSite(s);
            setViewSite(null);
          }}
        />
      )}
    </div>
  );
}
