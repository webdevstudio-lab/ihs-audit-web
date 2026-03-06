import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sitesApi } from "../../../api/sites.api.js";
import { notify } from "../../../utils/toast.jsx";
import { X, Save } from "lucide-react";
import {
  ZONES_OPTIONS,
  SITE_TYPOLOGY_OPTIONS,
  SITE_CONFIGURATION_OPTIONS,
  SITE_TYPE_OPTIONS,
  SITE_PRIORITY_OPTIONS,
} from "../../../constants/sites.constants.js";

const ACCESS_LEVELS = [
  { value: "easy", label: "Facile — Route bitumée" },
  { value: "moderate", label: "Modéré — Piste carrossable" },
  { value: "difficult", label: "Difficile — Piste dégradée" },
  { value: "very_hard", label: "Très difficile — 4x4 requis" },
  { value: "blocked", label: "Bloqué / Fermé" },
];

const CLIENTS_LIST = ["MTN", "Orange", "Moov"];
const CLIENT_COLORS_MAP = {
  MTN: "#FFCC00",
  Orange: "#FF7800",
  Moov: "#06B6D4",
};

export default function SiteModal({ site, onClose }) {
  const qc = useQueryClient();
  const isEdit = !!site;

  const [form, setForm] = useState({
    code: site?.code || "",
    name: site?.name || "",
    city: site?.city || "",
    region: site?.region || "",
    zone: site?.zone || "",
    address: site?.address || "",
    clients: site?.clients || [],
    typology: site?.typology || "",
    configuration: site?.configuration || "",
    siteType: site?.siteType || "",
    priority: site?.priority || "medium",
    accessLevel: site?.accessLevel || "",
    accessNotes: site?.accessNotes || "",
    lat: site?.coordinates?.lat?.toString() || "",
    lng: site?.coordinates?.lng?.toString() || "",
    notes: site?.notes || "",
  });

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function toggleClient(c) {
    setForm((f) => ({
      ...f,
      clients: f.clients.includes(c)
        ? f.clients.filter((x) => x !== c)
        : [...f.clients, c],
    }));
  }

  const mutation = useMutation({
    mutationFn: (data) =>
      isEdit ? sitesApi.update(site._id, data) : sitesApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries(["sites-list"]);
      notify.success(isEdit ? "Site mis à jour" : "Site créé avec succès");
      onClose();
    },
    onError: (err) => {
      notify.error(
        err.response?.data?.message || "Erreur lors de la sauvegarde",
      );
      console.error("Site error:", err.response?.data);
    },
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.code) {
      notify.error("Le code est obligatoire");
      return;
    }
    if (!form.name) {
      notify.error("Le nom est obligatoire");
      return;
    }
    if (!form.city) {
      notify.error("La ville est obligatoire");
      return;
    }
    if (!form.clients.length) {
      notify.error("Au moins un client requis");
      return;
    }

    const payload = {
      code: form.code.toUpperCase(),
      name: form.name,
      city: form.city,
      region: form.region || undefined,
      zone: form.zone || undefined,
      address: form.address || undefined,
      clients: form.clients,
      typology: form.typology || undefined,
      configuration: form.configuration || undefined,
      siteType: form.siteType || undefined,
      priority: form.priority || undefined,
      accessLevel: form.accessLevel || undefined,
      accessNotes: form.accessNotes || undefined,
      notes: form.notes || undefined,
      ...(form.lat &&
        form.lng && {
          coordinates: {
            lat: parseFloat(form.lat),
            lng: parseFloat(form.lng),
          },
        }),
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
        overflowY: "auto",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "8px",
          width: "100%",
          maxWidth: "580px",
          position: "relative",
          overflow: "hidden",
          margin: "auto",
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
              {isEdit ? "Modifier le site" : "Nouveau site"}
            </h2>
            <p
              style={{
                fontSize: "11px",
                color: "var(--text-muted)",
                margin: "3px 0 0",
              }}
            >
              {isEdit ? site.name : "Remplissez les informations du site"}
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
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          style={{ padding: "24px", overflowY: "auto", maxHeight: "72vh" }}
        >
          <div
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            {/* Code + Nom */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 2fr",
                gap: "12px",
              }}
            >
              <Field label="Code *">
                <Input
                  placeholder="ABJ-001"
                  value={form.code}
                  onChange={(v) => update("code", v)}
                />
              </Field>
              <Field label="Nom du site *">
                <Input
                  placeholder="Site Marcory Centre"
                  value={form.name}
                  onChange={(v) => update("name", v)}
                />
              </Field>
            </div>

            {/* Ville + Région */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              <Field label="Ville *">
                <Input
                  placeholder="Abidjan"
                  value={form.city}
                  onChange={(v) => update("city", v)}
                />
              </Field>
              <Field label="Région">
                <Input
                  placeholder="Lagunes"
                  value={form.region}
                  onChange={(v) => update("region", v)}
                />
              </Field>
            </div>

            {/* Zone */}
            <Field label="Zone">
              <Select value={form.zone} onChange={(v) => update("zone", v)}>
                <option value="">Sélectionner une zone</option>
                {ZONES_OPTIONS.map((z) => (
                  <option key={z.value} value={z.value}>
                    {z.label}
                  </option>
                ))}
              </Select>
            </Field>

            {/* Adresse */}
            <Field label="Adresse">
              <Input
                placeholder="Rue / Quartier"
                value={form.address}
                onChange={(v) => update("address", v)}
              />
            </Field>

            {/* GPS */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              <Field label="Latitude">
                <Input
                  type="number"
                  placeholder="5.3599517"
                  value={form.lat}
                  onChange={(v) => update("lat", v)}
                />
              </Field>
              <Field label="Longitude">
                <Input
                  type="number"
                  placeholder="-4.0082563"
                  value={form.lng}
                  onChange={(v) => update("lng", v)}
                />
              </Field>
            </div>

            {/* Clients */}
            <Field label="Clients *">
              <div style={{ display: "flex", gap: "8px" }}>
                {CLIENTS_LIST.map((c) => {
                  const selected = form.clients.includes(c);
                  const col = CLIENT_COLORS_MAP[c];
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => toggleClient(c)}
                      style={{
                        flex: 1,
                        padding: "8px",
                        borderRadius: "4px",
                        cursor: "pointer",
                        border: `1px solid ${selected ? col : "var(--border)"}`,
                        background: selected
                          ? `${col}18`
                          : "var(--bg-elevated)",
                        color: selected ? col : "var(--text-muted)",
                        fontSize: "12px",
                        fontWeight: 600,
                        transition: "all 0.15s",
                        fontFamily: "'Space Grotesk',sans-serif",
                      }}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </Field>

            {/* Séparateur */}
            <div
              style={{
                borderTop: "1px solid var(--border)",
                paddingTop: "4px",
              }}
            >
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  margin: "0 0 14px",
                }}
              >
                Classification
              </p>
            </div>

            {/* Typologie */}
            <Field label="Typologie énergétique">
              <Select
                value={form.typology}
                onChange={(v) => update("typology", v)}
              >
                <option value="">Sélectionner</option>
                {SITE_TYPOLOGY_OPTIONS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </Select>
            </Field>

            {/* Configuration + Type */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              <Field label="Configuration">
                <Select
                  value={form.configuration}
                  onChange={(v) => update("configuration", v)}
                >
                  <option value="">Sélectionner</option>
                  {SITE_CONFIGURATION_OPTIONS.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Type de site">
                <Select
                  value={form.siteType}
                  onChange={(v) => update("siteType", v)}
                >
                  <option value="">Sélectionner</option>
                  {SITE_TYPE_OPTIONS.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>

            {/* Priorité */}
            <Field label="Priorité">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4,1fr)",
                  gap: "6px",
                }}
              >
                {SITE_PRIORITY_OPTIONS.map((p) => {
                  const selected = form.priority === p.value;
                  return (
                    <button
                      key={p.value}
                      type="button"
                      onClick={() => update("priority", p.value)}
                      style={{
                        padding: "7px",
                        borderRadius: "4px",
                        cursor: "pointer",
                        border: `1px solid ${selected ? p.color : "var(--border)"}`,
                        background: selected
                          ? `${p.color}18`
                          : "var(--bg-elevated)",
                        color: selected ? p.color : "var(--text-muted)",
                        fontSize: "11px",
                        fontWeight: selected ? 700 : 400,
                        transition: "all 0.15s",
                        fontFamily: "'Space Grotesk',sans-serif",
                      }}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </Field>

            {/* Accès */}
            <Field label="Niveau d'accès">
              <Select
                value={form.accessLevel}
                onChange={(v) => update("accessLevel", v)}
              >
                <option value="">Sélectionner</option>
                {ACCESS_LEVELS.map((a) => (
                  <option key={a.value} value={a.value}>
                    {a.label}
                  </option>
                ))}
              </Select>
            </Field>

            {/* Notes */}
            <Field label="Notes">
              <textarea
                placeholder="Informations complémentaires..."
                value={form.notes}
                onChange={(e) => update("notes", e.target.value)}
                rows={3}
                style={{
                  ...inputStyle,
                  resize: "vertical",
                  lineHeight: 1.5,
                  padding: "9px 12px",
                }}
              />
            </Field>
          </div>

          {/* Footer */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              justifyContent: "flex-end",
              marginTop: "20px",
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
              disabled={mutation.isPending}
              style={{
                padding: "9px 18px",
                borderRadius: "4px",
                border: "none",
                background: mutation.isPending ? "#555" : "#06B6D4",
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
                ? "Enregistrement..."
                : isEdit
                  ? "Mettre à jour"
                  : "Créer le site"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label
        style={{
          display: "block",
          fontSize: "11px",
          fontWeight: 600,
          color: "var(--text-muted)",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          marginBottom: "6px",
        }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function Input({ type = "text", placeholder, value, onChange }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={inputStyle}
      onFocus={(e) => (e.target.style.borderColor = "#06B6D4")}
      onBlur={(e) => (e.target.style.borderColor = "var(--input-border)")}
    />
  );
}

function Select({ value, onChange, children }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ ...inputStyle, cursor: "pointer" }}
      onFocus={(e) => (e.target.style.borderColor = "#06B6D4")}
      onBlur={(e) => (e.target.style.borderColor = "var(--input-border)")}
    >
      {children}
    </select>
  );
}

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
