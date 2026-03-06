import { useState, useEffect } from "react";

export default function AuditActionModal({
  type,
  onConfirm,
  onClose,
  isLoading,
}) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setValue("");
    setError("");
  }, [type]);

  const cfg = {
    reject: {
      title: "Refuser l'audit",
      subtitle: "Indiquez les corrections à effectuer par le technicien.",
      label: "Corrections requises",
      placeholder: "Décrivez précisément les corrections attendues...",
      confirmLabel: "Refuser & notifier",
      confirmColor: "#F59E0B",
      minLen: 10,
    },
    delete: {
      title: "Supprimer l'audit",
      subtitle:
        "Cette action est irréversible. Le site repassera en statut « En attente ».",
      label: "Raison de suppression",
      placeholder: "Indiquez pourquoi cet audit est supprimé...",
      confirmLabel: "Supprimer définitivement",
      confirmColor: "#E63329",
      minLen: 5,
    },
    reopen: {
      title: "Réouvrir l'audit",
      subtitle:
        "L'audit validé sera réouvert pour modification. Le site repassera en cours.",
      label: "Raison de réouverture",
      placeholder: "Indiquez pourquoi cet audit doit être réouvert...",
      confirmLabel: "Réouvrir l'audit",
      confirmColor: "#6366F1",
      minLen: 10,
    },
  }[type];

  if (!cfg) return null;

  function handleConfirm() {
    if (value.trim().length < cfg.minLen) {
      setError(`Minimum ${cfg.minLen} caractères requis`);
      return;
    }
    setError("");
    onConfirm(value.trim());
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "rgba(0,0,0,0.65)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "480px",
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "20px 24px 16px",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "15px",
                fontWeight: 700,
                color: "var(--text-primary)",
                fontFamily: "'Space Grotesk',sans-serif",
              }}
            >
              {cfg.title}
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "var(--text-muted)",
                marginTop: "4px",
                lineHeight: "1.5",
              }}
            >
              {cfg.subtitle}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--text-muted)",
              fontSize: "18px",
              padding: "2px",
              flexShrink: 0,
            }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: "20px 24px" }}>
          <label
            style={{
              display: "block",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "1px",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              marginBottom: "8px",
              fontFamily: "'Space Grotesk',sans-serif",
            }}
          >
            {cfg.label}
          </label>
          <textarea
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError("");
            }}
            placeholder={cfg.placeholder}
            rows={4}
            style={{
              width: "100%",
              padding: "12px 14px",
              background: "var(--bg-elevated)",
              border: `1px solid ${error ? "#E63329" : "var(--border)"}`,
              borderRadius: "8px",
              resize: "vertical",
              color: "var(--text-primary)",
              fontSize: "13px",
              fontFamily: "'Space Grotesk',sans-serif",
              outline: "none",
              lineHeight: "1.5",
              boxSizing: "border-box",
            }}
          />
          {error && (
            <div
              style={{ fontSize: "11px", color: "#E63329", marginTop: "6px" }}
            >
              {error}
            </div>
          )}
          <div
            style={{
              fontSize: "10px",
              color: "var(--text-muted)",
              marginTop: "6px",
            }}
          >
            {value.trim().length} / {cfg.minLen} min
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "16px 24px",
            borderTop: "1px solid var(--border)",
            display: "flex",
            gap: "10px",
            justifyContent: "flex-end",
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "9px 20px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "var(--bg-elevated)",
              color: "var(--text-secondary)",
              cursor: "pointer",
              fontSize: "13px",
              fontFamily: "'Space Grotesk',sans-serif",
              fontWeight: 600,
            }}
          >
            Annuler
          </button>
          <button
            onClick={handleConfirm}
            disabled={isLoading}
            style={{
              padding: "9px 20px",
              borderRadius: "8px",
              border: "none",
              background: cfg.confirmColor,
              color: "#fff",
              cursor: "pointer",
              fontSize: "13px",
              fontFamily: "'Space Grotesk',sans-serif",
              fontWeight: 700,
              opacity: isLoading ? 0.7 : 1,
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            {isLoading && (
              <span
                style={{
                  width: "12px",
                  height: "12px",
                  border: "2px solid rgba(255,255,255,0.3)",
                  borderTop: "2px solid #fff",
                  borderRadius: "50%",
                  display: "inline-block",
                  animation: "spin 0.7s linear infinite",
                }}
              />
            )}
            {cfg.confirmLabel}
          </button>
        </div>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
