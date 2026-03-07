import { useTranslation } from "react-i18next";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sitesApi } from "../../../api/sites.api.js";
import { notify } from "../../../utils/toast.jsx";
import { Trash2, AlertTriangle } from "lucide-react";

export default function SiteDeleteModal({ site, onClose }) {
  const { t } = useTranslation();
  const qc = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => sitesApi.delete(site._id),
    onSuccess: () => {
      qc.invalidateQueries(["sites-list"]);
      notify.success(t("sites.delete.success", { code: site.code }));
      onClose();
    },
    onError: (err) => {
      notify.error(err.response?.data?.message || t("sites.delete.error"));
    },
  });

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--bg-card)",
          border: "1px solid rgba(230,51,41,0.3)",
          borderRadius: "8px",
          width: "100%",
          maxWidth: "420px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "2px",
            background: "#E63329",
          }}
        />

        <div style={{ padding: "24px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "8px",
              background: "rgba(230,51,41,0.1)",
              border: "1px solid rgba(230,51,41,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "16px",
            }}
          >
            <AlertTriangle size={22} color="#E63329" />
          </div>

          <h2
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontSize: "16px",
              fontWeight: 700,
              color: "var(--text-primary)",
              margin: "0 0 8px",
            }}
          >
            {t("sites.delete.title")}
          </h2>
          <p
            style={{
              fontSize: "13px",
              color: "var(--text-secondary)",
              margin: "0 0 6px",
              lineHeight: 1.5,
            }}
          >
            {t("sites.delete.subtitle")}
          </p>

          <div
            style={{
              padding: "10px 14px",
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              borderRadius: "4px",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: "var(--text-primary)",
              }}
            >
              {site.name}
            </div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--text-muted)",
                marginTop: "2px",
              }}
            >
              {t("sites.delete.code")} : {site.code} — {site.city}
            </div>
          </div>

          <p style={{ fontSize: "12px", color: "#E63329", margin: "0 0 20px" }}>
            {t("sites.delete.warning")}
          </p>

          <div
            style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}
          >
            <button
              onClick={onClose}
              style={{
                padding: "9px 18px",
                borderRadius: "4px",
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                fontSize: "12px",
                fontWeight: 500,
                color: "var(--text-secondary)",
                cursor: "pointer",
                fontFamily: "'Space Grotesk',sans-serif",
              }}
            >
              {t("sites.delete.cancel")}
            </button>
            <button
              onClick={() => mutation.mutate()}
              disabled={mutation.isPending}
              style={{
                padding: "9px 18px",
                borderRadius: "4px",
                border: "none",
                background: mutation.isPending ? "#555" : "#E63329",
                fontSize: "12px",
                fontWeight: 600,
                color: "white",
                cursor: mutation.isPending ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                gap: "7px",
                fontFamily: "'Space Grotesk',sans-serif",
              }}
            >
              <Trash2 size={13} />
              {mutation.isPending
                ? t("sites.delete.deleting")
                : t("sites.delete.confirm")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
