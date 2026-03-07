import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { auditsApi } from "../../api/audits.api.js";
import { useAuthStore } from "../../store/auth.store.js";
import { notify } from "../../utils/toast.jsx";
import AuditTopBar from "./components/AuditTopBar.jsx";
import AuditTabsNav from "./components/AuditTabsNav.jsx";
import AuditOverviewTab from "./components/tabs/AuditOverviewTab.jsx";
import AuditEquipTab from "./components/tabs/AuditEquipTab.jsx";
import AuditCommentsTab from "./components/tabs/AuditCommentsTab.jsx";
import AuditIATab from "./components/tabs/AuditIATab.jsx";
import AuditPhotosTab from "./components/tabs/AuditPhotosTab.jsx";
import AuditHistoryTab from "./components/tabs/AuditHistoryTab.jsx";
import AuditSite3DTab from "./components/tabs/AuditSite3DTab.jsx";

export default function AuditDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { user } = useAuthStore();
  const [tab, setTab] = useState("overview");

  const {
    data: audit,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["audit-detail", id],
    queryFn: () => auditsApi.getOne(id).then((r) => r.data.data),
    staleTime: 10000,
  });

  function invalidateAll() {
    qc.invalidateQueries(["audit-detail", id]);
    qc.invalidateQueries(["audits-list"]);
    qc.invalidateQueries(["dashboard"]);
  }

  const validateMutation = useMutation({
    mutationFn: () => auditsApi.validate(id),
    onSuccess: () => {
      notify.success("Audit validé ✓");
      invalidateAll();
    },
    onError: (err) =>
      notify.error(err.response?.data?.message || "Erreur validation"),
  });

  const rejectMutation = useMutation({
    mutationFn: (corrections) => auditsApi.reject(id, corrections),
    onSuccess: () => {
      notify.success("Audit refusé — technicien notifié");
      invalidateAll();
    },
    onError: (err) =>
      notify.error(err.response?.data?.message || "Erreur refus"),
  });

  const deleteMutation = useMutation({
    mutationFn: () => auditsApi.remove(id),
    onSuccess: () => {
      notify.success("Audit supprimé");
      qc.invalidateQueries(["audits-list"]);
      qc.invalidateQueries(["dashboard"]);
      navigate("/audits");
    },
    onError: (err) =>
      notify.error(err.response?.data?.message || "Erreur suppression"),
  });

  const reopenMutation = useMutation({
    mutationFn: (reason) => auditsApi.reopen(id, reason),
    onSuccess: () => {
      notify.success("Audit réouvert");
      invalidateAll();
    },
    onError: (err) =>
      notify.error(err.response?.data?.message || "Erreur réouverture"),
  });

  const exportMutation = useMutation({
    mutationFn: () =>
      import("./export/exportAuditWord.js").then((m) =>
        m.exportAuditWord(audit),
      ),
    onSuccess: () => notify.success("Rapport Word téléchargé ✓"),
    onError: (err) => notify.error(err.message || "Erreur export Word"),
  });

  // ── États de chargement ────────────────────────────────────────────────────
  if (isLoading) return <LoadingPage />;
  if (isError || !audit)
    return <ErrorPage onBack={() => navigate("/audits")} />;

  const canValidate = user?.role === "admin" && audit.status === "submitted";

  const TABS = [
    { key: "overview", label: "Vue d'ensemble" },
    { key: "equip", label: "Équipements" },
    { key: "comments", label: "Commentaires" },
    { key: "photos", label: "Photos" },
    { key: "ia", label: "Analyse IA" },
    { key: "history", label: "Historique" },
    { key: "3d", label: "Vue 3D" },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minHeight: 0,
        overflow: "hidden",
        background: "var(--bg-primary)",
        fontFamily: "'Space Grotesk',sans-serif",
      }}
    >
      <AuditTopBar
        audit={audit}
        canValidate={canValidate}
        onValidate={() => validateMutation.mutate()}
        isValidating={validateMutation.isPending}
        onReject={(corrections) => rejectMutation.mutate(corrections)}
        isRejecting={rejectMutation.isPending}
        onDelete={() => deleteMutation.mutate()}
        isDeleting={deleteMutation.isPending}
        onReopen={(reason) => reopenMutation.mutate(reason)}
        isReopening={reopenMutation.isPending}
        onBack={() => navigate("/audits")}
        onExport={() => exportMutation.mutate()}
        isExporting={exportMutation.isPending}
      />

      <AuditTabsNav tabs={TABS} active={tab} onChange={setTab} />

      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "24px",
          scrollbarWidth: "thin",
        }}
      >
        {tab === "overview" && <AuditOverviewTab audit={audit} />}
        {tab === "equip" && <AuditEquipTab audit={audit} />}
        {tab === "comments" && <AuditCommentsTab audit={audit} />}
        {tab === "photos" && <AuditPhotosTab audit={audit} />}
        {tab === "ia" && <AuditIATab audit={audit} />}
        {tab === "history" && <AuditHistoryTab audit={audit} />}
        {tab === "3d" && <AuditSite3DTab audit={audit} />}
      </div>
    </div>
  );
}

// ── Loading ────────────────────────────────────────────────────────────────────
function LoadingPage() {
  return (
    <div
      style={{
        display: "flex",
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "12px",
        background: "var(--bg-primary)",
      }}
    >
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <div
        style={{
          width: "32px",
          height: "32px",
          border: "3px solid var(--border)",
          borderTop: "3px solid #E63329",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }}
      />
      <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>
        Chargement…
      </div>
    </div>
  );
}

// ── Error ──────────────────────────────────────────────────────────────────────
function ErrorPage({ onBack }) {
  return (
    <div
      style={{
        display: "flex",
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "12px",
        background: "var(--bg-primary)",
      }}
    >
      <div style={{ fontSize: "32px" }}>⚠</div>
      <div
        style={{
          fontSize: "14px",
          fontWeight: 600,
          color: "var(--text-primary)",
        }}
      >
        Audit introuvable
      </div>
      <button
        onClick={onBack}
        style={{
          padding: "8px 20px",
          borderRadius: "4px",
          border: "none",
          background: "#E63329",
          color: "white",
          cursor: "pointer",
          fontSize: "12px",
          fontFamily: "'Space Grotesk',sans-serif",
        }}
      >
        ← Retour
      </button>
    </div>
  );
}
