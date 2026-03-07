import { useState, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { usersApi } from "../../api/users.api.js";
import { notify } from "../../utils/toast.jsx";
import { useSocket } from "../../hooks/useSocket.js";
import TechniciansHeader from "./components/TechniciansHeader.jsx";
import TechniciansStats from "./components/TechniciansStats.jsx";
import TechniciansFilters from "./components/TechniciansFilters.jsx";
import TechniciansList from "./components/TechniciansList.jsx";
import TechnicianModal from "./components/TechnicianModal.jsx";
import TechnicianCodeModal from "./components/TechnicianCodeModal.jsx";
import TechnicianDrawer from "./components/TechnicianDrawer.jsx";
import { Wifi, WifiOff } from "lucide-react";

export default function TechniciansPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const { isConnected } = useSocket();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showCreate, setShowCreate] = useState(false);
  const [editTech, setEditTech] = useState(null);
  const [codeTech, setCodeTech] = useState(null);
  const [viewTech, setViewTech] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ["technicians-list"],
    queryFn: () => usersApi.list({ role: "technician" }).then((r) => r.data),
    refetchInterval: isConnected ? false : 30000,
  });

  const toggleMutation = useMutation({
    mutationFn: (tech) => usersApi.toggle(tech._id),
    onSuccess: (_, tech) => {
      qc.invalidateQueries(["technicians-list"]);
      const status = tech.isActive
        ? t("technicians.toggleDeactivated")
        : t("technicians.toggleActivated");
      notify.success(
        t("technicians.toggleSuccess", { name: tech.name, status }),
      );
    },
    onError: () => notify.error(t("technicians.toggleError")),
  });

  const techs = useMemo(() => {
    let list = data?.data || [];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (t) =>
          t.name?.toLowerCase().includes(q) ||
          t.techCode?.toLowerCase().includes(q) ||
          t.phone?.includes(q),
      );
    }
    if (filter === "active") list = list.filter((t) => t.isActive);
    if (filter === "inactive") list = list.filter((t) => !t.isActive);
    if (filter === "working") list = list.filter((t) => t.currentAudit);
    return list;
  }, [data, search, filter]);

  return (
    <div style={{ padding: "24px" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          marginBottom: "16px",
          justifyContent: "flex-end",
        }}
      >
        {isConnected ? (
          <>
            <Wifi size={12} color="#4ADE80" />
            <span style={{ fontSize: "10px", color: "#4ADE80" }}>
              {t("technicians.realtimeActive")}
            </span>
          </>
        ) : (
          <>
            <WifiOff size={12} color="#F59E0B" />
            <span style={{ fontSize: "10px", color: "#F59E0B" }}>
              {t("technicians.polling")}
            </span>
          </>
        )}
      </div>

      <TechniciansHeader onCreateClick={() => setShowCreate(true)} />
      <TechniciansStats />
      <TechniciansFilters
        onSearch={setSearch}
        onFilter={setFilter}
        activeFilter={filter}
      />
      <TechniciansList
        techs={techs}
        loading={isLoading}
        onView={setViewTech}
        onEdit={setEditTech}
        onToggle={(tech) => toggleMutation.mutate(tech)}
        onCode={setCodeTech}
      />

      {showCreate && <TechnicianModal onClose={() => setShowCreate(false)} />}
      {editTech && (
        <TechnicianModal tech={editTech} onClose={() => setEditTech(null)} />
      )}
      {codeTech && (
        <TechnicianCodeModal
          tech={codeTech}
          onClose={() => setCodeTech(null)}
        />
      )}
      {viewTech && (
        <TechnicianDrawer tech={viewTech} onClose={() => setViewTech(null)} />
      )}
    </div>
  );
}
