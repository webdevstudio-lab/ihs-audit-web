// src/pages/audits/components/tabs/AuditPhotosTab.jsx
import { useState, useEffect, useCallback } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const EQUIP_LABELS = {
  general: { label: "Photos du site", icon: "📍" },
  generator: { label: "Groupe électrogène", icon: "🔧" },
  rectifier: { label: "Redresseur", icon: "🔌" },
  solar: { label: "Solaire", icon: "☀️" },
  battery: { label: "Batteries", icon: "🔋" },
  fuelTank: { label: "Tank carburant", icon: "🛢️" },
  earthing: { label: "Mise à la terre", icon: "🌍" },
  compteurCIE: { label: "Compteur CIE", icon: "📊" },
};

// ── Lightbox avec navigation ──────────────────────────────────────────────────
function Lightbox({ photos, startIndex, onClose }) {
  const [index, setIndex] = useState(startIndex);

  const prev = useCallback(
    () => setIndex((i) => (i - 1 + photos.length) % photos.length),
    [photos.length],
  );
  const next = useCallback(
    () => setIndex((i) => (i + 1) % photos.length),
    [photos.length],
  );

  useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, onClose]);

  const photo = photos[index];
  const src = photo.url || (photo.path ? `${API_URL}/${photo.path}` : null);

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0,0,0,0.95)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Fermer */}
      <button onClick={onClose} style={btnStyle("right")}>
        ×
      </button>

      {/* Prev */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        style={{
          ...navBtn,
          left: "16px",
          opacity: photos.length <= 1 ? 0.2 : 1,
        }}
      >
        ‹
      </button>

      {/* Image */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "12px",
          maxWidth: "90vw",
        }}
      >
        <img
          src={src}
          alt={`Photo ${index + 1}`}
          style={{
            maxWidth: "90vw",
            maxHeight: "80vh",
            objectFit: "contain",
            borderRadius: "6px",
            boxShadow: "0 8px 40px rgba(0,0,0,0.6)",
          }}
        />
        {/* Caption + compteur */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {photo.caption && (
            <span
              style={{
                color: "rgba(255,255,255,0.7)",
                fontSize: "12px",
                fontStyle: "italic",
              }}
            >
              {photo.caption}
            </span>
          )}
          <span
            style={{
              color: "rgba(255,255,255,0.5)",
              fontSize: "11px",
              background: "rgba(255,255,255,0.08)",
              padding: "3px 10px",
              borderRadius: "20px",
            }}
          >
            {index + 1} / {photos.length}
          </span>
        </div>

        {/* Miniatures */}
        {photos.length > 1 && (
          <div
            style={{
              display: "flex",
              gap: "6px",
              flexWrap: "wrap",
              justifyContent: "center",
              maxWidth: "80vw",
            }}
          >
            {photos.map((p, i) => {
              const tsrc =
                p.thumbnailUrl ||
                p.url ||
                (p.path ? `${API_URL}/${p.path}` : null);
              return (
                <div
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIndex(i);
                  }}
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "4px",
                    overflow: "hidden",
                    cursor: "pointer",
                    flexShrink: 0,
                    border: `2px solid ${i === index ? "#E63329" : "transparent"}`,
                    opacity: i === index ? 1 : 0.5,
                    transition: "all 0.15s",
                  }}
                >
                  <img
                    src={tsrc}
                    alt=""
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Next */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        style={{
          ...navBtn,
          right: "16px",
          opacity: photos.length <= 1 ? 0.2 : 1,
        }}
      >
        ›
      </button>
    </div>
  );
}

const navBtn = {
  position: "fixed",
  top: "50%",
  transform: "translateY(-50%)",
  background: "rgba(255,255,255,0.1)",
  border: "1px solid rgba(255,255,255,0.2)",
  color: "#fff",
  fontSize: "36px",
  width: "48px",
  height: "48px",
  borderRadius: "50%",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  lineHeight: 1,
  backdropFilter: "blur(4px)",
  zIndex: 10000,
  transition: "background 0.15s",
};

function btnStyle() {
  return {
    position: "fixed",
    top: "16px",
    right: "20px",
    background: "none",
    border: "none",
    color: "rgba(255,255,255,0.7)",
    fontSize: "32px",
    cursor: "pointer",
    zIndex: 10001,
    lineHeight: 1,
  };
}

// ── Groupe de photos ──────────────────────────────────────────────────────────
function PhotoGroup({ icon, label, photos, allPhotos, globalOffset }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  if (!photos?.length) return null;

  return (
    <>
      <div style={{ marginBottom: "24px" }}>
        {/* Header groupe */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "12px",
            paddingBottom: "8px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <span style={{ fontSize: "14px" }}>{icon}</span>
          <span
            style={{
              fontSize: "11px",
              fontWeight: 700,
              color: "var(--text-primary)",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            {label}
          </span>
          <span
            style={{
              fontSize: "9px",
              fontWeight: 600,
              color: "var(--text-muted)",
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              padding: "1px 7px",
              borderRadius: "10px",
            }}
          >
            {photos.length} photo{photos.length > 1 ? "s" : ""}
          </span>
        </div>

        {/* Grille */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
            gap: "8px",
          }}
        >
          {photos.map((photo, i) => {
            const src =
              photo.thumbnailUrl ||
              photo.url ||
              (photo.path ? `${API_URL}/${photo.path}` : null);
            if (!src) return null;
            return (
              <div
                key={i}
                onClick={() => setLightboxIndex(i)}
                style={{
                  aspectRatio: "4/3",
                  borderRadius: "6px",
                  overflow: "hidden",
                  cursor: "zoom-in",
                  border: "1px solid var(--border)",
                  position: "relative",
                  background: "var(--bg-elevated)",
                  transition: "transform 0.15s, border-color 0.15s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                  e.currentTarget.style.borderColor = "#E6332960";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.borderColor = "var(--border)";
                }}
              >
                <img
                  src={src}
                  alt={photo.caption || `Photo ${i + 1}`}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  onError={(e) => {
                    e.currentTarget.parentElement.style.display = "none";
                  }}
                />
                {/* Numéro */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "4px",
                    right: "5px",
                    fontSize: "8px",
                    background: "rgba(0,0,0,0.55)",
                    color: "#fff",
                    padding: "1px 5px",
                    borderRadius: "3px",
                  }}
                >
                  {i + 1}/{photos.length}
                </div>
                {/* Caption */}
                {photo.caption && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background:
                        "linear-gradient(transparent, rgba(0,0,0,0.7))",
                      color: "#fff",
                      fontSize: "8px",
                      padding: "16px 6px 5px",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {photo.caption}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox — navigation dans le groupe uniquement */}
      {lightboxIndex !== null && (
        <Lightbox
          photos={photos}
          startIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  );
}

// ── Composant principal ───────────────────────────────────────────────────────
export default function AuditPhotosTab({ audit }) {
  const groups = Object.entries(EQUIP_LABELS)
    .map(([key, { label, icon }]) => {
      const photos =
        key === "general" ? audit.photos || [] : audit[key]?.photos || [];
      return { key, label, icon, photos };
    })
    .filter(({ photos }) => photos.length > 0);

  const totalPhotos = groups.reduce((s, g) => s + g.photos.length, 0);

  if (totalPhotos === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "64px",
          color: "var(--text-muted)",
          fontSize: "12px",
        }}
      >
        <div style={{ fontSize: "36px", marginBottom: "12px", opacity: 0.25 }}>
          📷
        </div>
        <div
          style={{
            fontWeight: 600,
            color: "var(--text-secondary)",
            marginBottom: "6px",
          }}
        >
          Aucune photo
        </div>
        Aucune photo n'a été ajoutée à cet audit.
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1000px" }}>
      {/* Header total */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginBottom: "24px",
          padding: "12px 16px",
          background: "var(--bg-elevated)",
          borderRadius: "8px",
          border: "1px solid var(--border)",
        }}
      >
        <span style={{ fontSize: "20px" }}>📷</span>
        <div>
          <div
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "var(--text-primary)",
            }}
          >
            {totalPhotos} photo{totalPhotos > 1 ? "s" : ""}
          </div>
          <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>
            {groups.length} section{groups.length > 1 ? "s" : ""} — cliquez sur
            une photo pour l'agrandir
          </div>
        </div>
        {/* Badges sections */}
        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            gap: "6px",
            flexWrap: "wrap",
          }}
        >
          {groups.map(({ key, icon, label, photos }) => (
            <div
              key={key}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                fontSize: "9px",
                padding: "3px 8px",
                borderRadius: "10px",
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                color: "var(--text-muted)",
              }}
            >
              <span>{icon}</span>
              <span>{photos.length}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Groupes */}
      {groups.map(({ key, label, icon, photos }) => (
        <PhotoGroup key={key} icon={icon} label={label} photos={photos} />
      ))}
    </div>
  );
}
