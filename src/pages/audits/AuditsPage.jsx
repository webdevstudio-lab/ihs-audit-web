import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { auditsApi } from "../../api/audits.api.js";
import AuditsHeader from "./components/AuditsHeader.jsx";
import AuditsFilters from "./components/AuditsFilters.jsx";
import AuditsTable from "./components/AuditsTable.jsx";
import AuditsEmpty from "./components/AuditsEmpty.jsx";

export default function AuditsPage() {
  const [page, setPage] = useState(1);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterZone, setFilterZone] = useState("all");
  const [filterCrit, setFilterCrit] = useState("all");
  const [search, setSearch] = useState("");
  const limit = 20;

  const params = useMemo(
    () => ({
      page,
      limit,
      ...(filterStatus !== "all" && { status: filterStatus }),
      ...(filterZone !== "all" && { zone: filterZone }),
      ...(filterCrit !== "all" && { criticalityLevel: filterCrit }),
    }),
    [page, limit, filterStatus, filterZone, filterCrit],
  );

  const { data, isLoading } = useQuery({
    queryKey: ["audits-list", params],
    queryFn: () => auditsApi.list(params).then((r) => r.data),
    staleTime: 15000,
  });

  const audits = data?.data || [];
  const total = data?.meta?.total || 0;
  const pages = Math.ceil(total / limit) || 1;

  const visible = useMemo(() => {
    if (!search) return audits;
    const q = search.toLowerCase();
    return audits.filter(
      (a) =>
        a.site?.name?.toLowerCase().includes(q) ||
        a.site?.code?.toLowerCase().includes(q) ||
        a.technician?.name?.toLowerCase().includes(q),
    );
  }, [audits, search]);

  function handleReset() {
    setFilterStatus("all");
    setFilterZone("all");
    setFilterCrit("all");
    setSearch("");
    setPage(1);
  }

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
      <AuditsHeader total={total} isLoading={isLoading} />
      <AuditsFilters
        filterStatus={filterStatus}
        setFilterStatus={(v) => {
          setFilterStatus(v);
          setPage(1);
        }}
        filterZone={filterZone}
        setFilterZone={(v) => {
          setFilterZone(v);
          setPage(1);
        }}
        filterCrit={filterCrit}
        setFilterCrit={(v) => {
          setFilterCrit(v);
          setPage(1);
        }}
        search={search}
        setSearch={setSearch}
        onReset={handleReset}
      />
      <div style={{ flex: 1, overflow: "auto", minHeight: 0 }}>
        {isLoading ? (
          <Skeleton />
        ) : visible.length === 0 ? (
          <AuditsEmpty />
        ) : (
          <AuditsTable
            audits={visible}
            page={page}
            pages={pages}
            total={total}
            onPageChange={setPage}
          />
        )}
      </div>
    </div>
  );
}

function Skeleton() {
  return (
    <div style={{ padding: "24px" }}>
      <style>{`@keyframes skPulse{0%,100%{opacity:.5}50%{opacity:.2}}`}</style>
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          style={{
            height: "46px",
            marginBottom: "3px",
            borderRadius: "3px",
            background: "var(--bg-elevated)",
            animation: "skPulse 1.5s ease-in-out infinite",
            animationDelay: `${i * 60}ms`,
          }}
        />
      ))}
    </div>
  );
}
