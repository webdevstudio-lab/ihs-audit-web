import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { statsApi } from "../../api/stats.api.js";
import { sitesApi } from "../../api/sites.api.js";
import { useSocket } from "../../hooks/useSocket.js";
import { useUiStore } from "../../store/ui.store.js";
import DashboardKPIRow from "./components/DashboardKPIRow.jsx";
import DashboardMap from "./components/DashboardMap.jsx";
import DashboardRightPanel from "./components/DashboardRightPanel.jsx";
import DashboardStatusBar from "./components/DashboardStatusBar.jsx";

export default function DashboardPage() {
  const { isConnected } = useSocket();
  const { theme } = useUiStore();
  const [filterStatus, setFilterStatus] = useState("all");
  const [search, setSearch] = useState("");

  const { data: dashData } = useQuery({
    queryKey: ["dashboard"],
    queryFn: () => statsApi.dashboard().then((r) => r.data.data),
    refetchInterval: isConnected ? false : 30000,
    staleTime: 15000,
  });

  const { data: sitesData, dataUpdatedAt } = useQuery({
    queryKey: ["sites-list"],
    queryFn: () => sitesApi.list({ limit: 1000 }).then((r) => r.data),
    staleTime: 15000,
    refetchInterval: isConnected ? 10000 : 30000,
  });

  const { data: activityData } = useQuery({
    queryKey: ["activity"],
    queryFn: () => statsApi.activity(20).then((r) => r.data.data),
    refetchInterval: isConnected ? false : 15000,
  });

  // Guard : tableau vide tant que la query n'est pas résolue
  const allSites = sitesData?.data ?? [];

  const sitesWithGPS = useMemo(
    () =>
      allSites.filter(
        (s) =>
          s.coordinates?.lat != null &&
          s.coordinates?.lng != null &&
          s.coordinates.lat !== 0 &&
          s.coordinates.lng !== 0,
      ),
    [allSites, dataUpdatedAt],
  );

  const sitesWithoutGPS = allSites.length - sitesWithGPS.length;

  const visibleSites = useMemo(() => {
    let list = sitesWithGPS;
    if (filterStatus !== "all")
      list = list.filter((s) => s.status === filterStatus);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (s) =>
          s.name?.toLowerCase().includes(q) ||
          s.code?.toLowerCase().includes(q) ||
          s.city?.toLowerCase().includes(q),
      );
    }
    return list;
  }, [sitesWithGPS, filterStatus, search]);

  const g = dashData?.global ?? {};

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minHeight: 0,
        overflow: "hidden",
        background: "var(--bg-primary)",
        fontFamily: "'Space Grotesk', sans-serif",
      }}
    >
      <div style={{ flexShrink: 0 }}>
        <DashboardKPIRow global={g} />
      </div>

      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 280px",
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            minHeight: 0,
            minWidth: 0,
          }}
        >
          <DashboardMap
            sites={visibleSites}
            allSites={allSites}
            sitesWithGPS={sitesWithGPS}
            sitesWithoutGPS={sitesWithoutGPS}
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
            search={search}
            setSearch={setSearch}
            theme={theme}
          />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            borderLeft: "1px solid var(--border)",
            minHeight: 0,
          }}
        >
          <DashboardRightPanel
            dashData={dashData}
            activityData={activityData}
            isConnected={isConnected}
          />
        </div>
      </div>

      <div style={{ flexShrink: 0 }}>
        <DashboardStatusBar
          isConnected={isConnected}
          sitesWithGPS={sitesWithGPS}
          sitesWithoutGPS={sitesWithoutGPS}
          allSites={allSites}
          global={g}
        />
      </div>
    </div>
  );
}
