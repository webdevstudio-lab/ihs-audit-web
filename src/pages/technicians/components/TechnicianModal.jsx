import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { usersApi } from "../../../api/users.api.js";
import { notify } from "../../../utils/toast.jsx";
import { X, User, Phone, MapPin, Save } from "lucide-react";

const ZONES = [
  { value: "lagune1", label: "Lagune 1 — Abidjan Est" },
  { value: "lagune2", label: "Lagune 2 — Abidjan Ouest" },
  { value: "south", label: "Zone Sud" },
  { value: "east", label: "Zone Est" },
  { value: "west", label: "Zone Ouest" },
  { value: "center", label: "Zone Centre" },
  { value: "north", label: "Zone Nord" },
];

export default function TechnicianModal({ tech, onClose }) {
  const qc = useQueryClient();
  const isEdit = !!tech;

  const { data: nextCodeData, isLoading: loadingCode } = useQuery({
    queryKey: ["next-tech-code"],
    queryFn: () => usersApi.nextTechCode().then((r) => r.data.data),
    enabled: !isEdit,
  });

  const [form, setForm] = useState({
    name: tech?.name || "",
    phone: tech?.phone || "",
    zone: tech?.zone || "",
  });

  const techCode = nextCodeData?.code || tech?.techCode || "";

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  const mutation = useMutation({
    mutationFn: (data) =>
      isEdit
        ? usersApi.update(tech._id, data)
        : usersApi.createTechnician(data),
    onSuccess: () => {
      qc.invalidateQueries(["technicians-list"]);
      qc.invalidateQueries(["next-tech-code"]);
      notify.success(isEdit ? "Technicien mis à jour" : "Technicien créé");
      onClose();
    },
    onError: (err) => {
      const msg = err.response?.data?.message || "Erreur lors de la création";
      notify.error(msg);
      console.error("Backend error:", err.response?.data);
    },
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || form.name.length < 2) {
      notify.error("Le nom est obligatoire (min 2 caractères)");
      return;
    }
    if (!isEdit && !techCode) {
      notify.error("Code technicien non disponible, réessayez");
      return;
    }

    const payload = isEdit
      ? {
          name: form.name || undefined,
          phone: form.phone || undefined,
          zone: form.zone || undefined,
        }
      : {
          name: form.name,
          techCode: techCode,
          phone: form.phone || undefined,
          zone: form.zone || undefined,
        };

    mutation.mutate(payload);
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
          maxWidth: "460px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Ligne rouge haut */}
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
          <div>
            <h2
              style={{
                fontFamily: "'Space Grotesk',sans-serif",
                fontSize: "16px",
                fontWeight: 700,
                color: "var(--text-primary)",
                margin: 0,
              }}
            >
              {isEdit ? "Modifier le technicien" : "Nouveau technicien"}
            </h2>
            <p
              style={{
                fontSize: "11px",
                color: "var(--text-muted)",
                margin: "4px 0 0",
              }}
            >
              {isEdit
                ? `Modification de ${tech.name}`
                : loadingCode
                  ? "Génération du code..."
                  : `Code attribué automatiquement : `}
              {!isEdit && !loadingCode && (
                <span
                  style={{
                    fontFamily: "monospace",
                    fontWeight: 700,
                    color: "#06B6D4",
                    background: "rgba(6,182,212,0.08)",
                    padding: "1px 6px",
                    borderRadius: "3px",
                    border: "1px solid rgba(6,182,212,0.2)",
                  }}
                >
                  {techCode}
                </span>
              )}
            </p>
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
              borderRadius: "4px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--text-primary)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--text-muted)")
            }
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: "24px" }}>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            {/* Nom */}
            <div>
              <label style={labelStyle}>
                <User size={12} /> Nom complet *
              </label>
              <input
                type="text"
                placeholder="Ex: Kofi Diallo"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#E63329")}
                onBlur={(e) =>
                  (e.target.style.borderColor = "var(--input-border)")
                }
              />
            </div>

            {/* Téléphone */}
            <div>
              <label style={labelStyle}>
                <Phone size={12} /> Téléphone
              </label>
              <input
                type="tel"
                placeholder="+225 07 00 00 00 00"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                style={inputStyle}
                onFocus={(e) => (e.target.style.borderColor = "#E63329")}
                onBlur={(e) =>
                  (e.target.style.borderColor = "var(--input-border)")
                }
              />
            </div>

            {/* Zone */}
            <div>
              <label style={labelStyle}>
                <MapPin size={12} /> Zone d'intervention
              </label>
              <select
                value={form.zone}
                onChange={(e) => update("zone", e.target.value)}
                style={{ ...inputStyle, cursor: "pointer" }}
                onFocus={(e) => (e.target.style.borderColor = "#E63329")}
                onBlur={(e) =>
                  (e.target.style.borderColor = "var(--input-border)")
                }
              >
                <option value="">Sélectionner une zone</option>
                {ZONES.map((z) => (
                  <option key={z.value} value={z.value}>
                    {z.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Footer */}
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
              Annuler
            </button>
            <button
              type="submit"
              disabled={mutation.isPending || (!isEdit && loadingCode)}
              style={{
                padding: "9px 18px",
                borderRadius: "4px",
                border: "none",
                background:
                  mutation.isPending || (!isEdit && loadingCode)
                    ? "#555"
                    : "#E63329",
                fontSize: "12px",
                fontWeight: 600,
                color: "white",
                cursor: mutation.isPending ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                gap: "7px",
                fontFamily: "'Space Grotesk',sans-serif",
                transition: "background 0.2s",
              }}
            >
              <Save size={13} />
              {mutation.isPending
                ? "Enregistrement..."
                : isEdit
                  ? "Mettre à jour"
                  : "Créer le technicien"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const labelStyle = {
  display: "flex",
  alignItems: "center",
  gap: "5px",
  fontSize: "11px",
  fontWeight: 600,
  color: "var(--text-muted)",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  marginBottom: "6px",
};

const inputStyle = {
  width: "100%",
  background: "var(--input-bg)",
  border: "1px solid var(--input-border)",
  borderRadius: "4px",
  padding: "9px 12px",
  fontSize: "13px",
  color: "var(--text-primary)",
  outline: "none",
  transition: "border-color 0.2s",
  fontFamily: "'Space Grotesk',sans-serif",
  boxSizing: "border-box",
};
