import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { usersApi } from "../../../api/users.api.js";
import { notify } from "../../../utils/toast.jsx";
import { X, KeyRound, Eye, EyeOff, Save } from "lucide-react";

export default function TechnicianCodeModal({ tech, onClose }) {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const mutation = useMutation({
    mutationFn: () => usersApi.update(tech._id, { password }),
    onSuccess: () => {
      qc.invalidateQueries(["technicians-list"]);
      notify.success(
        t("technicians.codeModal.successUpdate", { name: tech.name }),
      );
      onClose();
    },
    onError: (err) => {
      notify.error(
        err.response?.data?.message || t("technicians.codeModal.errorUpdate"),
      );
    },
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!password) {
      notify.error(t("technicians.codeModal.errorEmpty"));
      return;
    }
    if (password.length < 6) {
      notify.error(t("technicians.codeModal.errorMin"));
      return;
    }
    if (password !== confirm) {
      notify.error(t("technicians.codeModal.errorMismatch"));
      return;
    }
    mutation.mutate();
  }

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
          border: "1px solid var(--border)",
          borderRadius: "8px",
          width: "100%",
          maxWidth: "400px",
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
            background: "#06B6D4",
          }}
        />

        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "20px 24px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "6px",
                background: "rgba(6,182,212,0.1)",
                border: "1px solid rgba(6,182,212,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <KeyRound size={15} color="#06B6D4" />
            </div>
            <div>
              <h2
                style={{
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  margin: 0,
                }}
              >
                {t("technicians.codeModal.title")}
              </h2>
              <p
                style={{
                  fontSize: "11px",
                  color: "var(--text-muted)",
                  margin: "2px 0 0",
                }}
              >
                {tech.name} — {tech.techCode}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--text-muted)",
              display: "flex",
              padding: "4px",
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: "24px" }}>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            {/* Nouveau mdp */}
            <div>
              <label
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                {t("technicians.codeModal.newPassword")}
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPwd ? "text" : "password"}
                  placeholder={t(
                    "technicians.codeModal.newPasswordPlaceholder",
                  )}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    width: "100%",
                    background: "var(--input-bg)",
                    border: "1px solid var(--input-border)",
                    borderRadius: "4px",
                    padding: "9px 36px 9px 12px",
                    fontSize: "13px",
                    color: "var(--text-primary)",
                    outline: "none",
                    boxSizing: "border-box",
                    fontFamily: "'Space Grotesk',sans-serif",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#06B6D4")}
                  onBlur={(e) =>
                    (e.target.style.borderColor = "var(--input-border)")
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--text-muted)",
                    display: "flex",
                    padding: "2px",
                  }}
                >
                  {showPwd ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* Confirmation */}
            <div>
              <label
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                {t("technicians.codeModal.confirmPassword")}
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showConfirm ? "text" : "password"}
                  placeholder={t("technicians.codeModal.confirmPlaceholder")}
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  style={{
                    width: "100%",
                    background: "var(--input-bg)",
                    border: `1px solid ${confirm && confirm !== password ? "#E63329" : "var(--input-border)"}`,
                    borderRadius: "4px",
                    padding: "9px 36px 9px 12px",
                    fontSize: "13px",
                    color: "var(--text-primary)",
                    outline: "none",
                    boxSizing: "border-box",
                    fontFamily: "'Space Grotesk',sans-serif",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "#06B6D4")}
                  onBlur={(e) =>
                    (e.target.style.borderColor =
                      confirm && confirm !== password
                        ? "#E63329"
                        : "var(--input-border)")
                  }
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--text-muted)",
                    display: "flex",
                    padding: "2px",
                  }}
                >
                  {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              {confirm && confirm !== password && (
                <p
                  style={{
                    fontSize: "11px",
                    color: "#E63329",
                    marginTop: "4px",
                  }}
                >
                  {t("technicians.codeModal.mismatch")}
                </p>
              )}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              gap: "10px",
              justifyContent: "flex-end",
              marginTop: "24px",
              paddingTop: "20px",
              borderTop: "1px solid var(--border)",
            }}
          >
            <button
              type="button"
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
              {t("technicians.codeModal.cancel")}
            </button>
            <button
              type="submit"
              disabled={mutation.isPending}
              style={{
                padding: "9px 18px",
                borderRadius: "4px",
                background: mutation.isPending ? "#999" : "#06B6D4",
                border: "none",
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
              <Save size={13} />
              {mutation.isPending
                ? t("technicians.codeModal.updating")
                : t("technicians.codeModal.update")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
