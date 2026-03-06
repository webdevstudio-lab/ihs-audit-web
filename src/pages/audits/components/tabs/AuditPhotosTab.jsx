// src/pages/audits/components/tabs/AuditPhotosTab.jsx
import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const EQUIP_LABELS = {
  generator: "Groupe électrogène",
  rectifier: "Redresseur",
  solar: "Solaire",
  battery: "Batteries",
  fuelTank: "Tank carburant",
  earthing: "Mise à la terre",
  compteurCIE: "Compteur CIE",
};

function PhotoGrid({ title, photos }) {
  const [lightbox, setLightbox] = useState(null);
  if (!photos?.length) return null;

  return (
    <div style={{ marginBottom: "24px" }}>
      <div
        style={{
          fontSize: "10px",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "1px",
          color: "var(--text-muted)",
          marginBottom: "10px",
        }}
      >
        {title}{" "}
        <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>
          ({photos.length})
        </span>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          gap: "8px",
        }}
      >
        {photos.map((photo, i) => {
          const src = photo.url
            ? `${API_URL}/${photo.url}`
            : photo.path
              ? `${API_URL}/${photo.path}`
              : null;
          if (!src) return null;
          return (
            <div
              key={i}
              onClick={() => setLightbox(src)}
              style={{
                aspectRatio: "4/3",
                borderRadius: "4px",
                overflow: "hidden",
                cursor: "zoom-in",
                border: "1px solid var(--border)",
                position: "relative",
                background: "var(--bg-elevated)",
              }}
            >
              <img
                src={src}
                alt={`Photo ${i + 1}`}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.04)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "4px",
                  right: "6px",
                  fontSize: "9px",
                  background: "rgba(0,0,0,0.6)",
                  color: "#fff",
                  padding: "1px 5px",
                  borderRadius: "2px",
                }}
              >
                {i + 1}/{photos.length}
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(0,0,0,0.92)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "zoom-out",
          }}
        >
          <img
            src={lightbox}
            alt="Plein écran"
            style={{
              maxWidth: "90vw",
              maxHeight: "90vh",
              objectFit: "contain",
              borderRadius: "4px",
            }}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={() => setLightbox(null)}
            style={{
              position: "absolute",
              top: "20px",
              right: "24px",
              background: "none",
              border: "none",
              color: "white",
              fontSize: "28px",
              cursor: "pointer",
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}

export default function AuditPhotosTab({ audit }) {
  // Photos générales du site
  const sitePhotos = audit.photos || [];

  // Photos par équipement
  const equipPhotos = Object.entries(EQUIP_LABELS)
    .map(([key, label]) => ({ key, label, photos: audit[key]?.photos || [] }))
    .filter(({ photos }) => photos.length > 0);

  const totalPhotos =
    sitePhotos.length + equipPhotos.reduce((s, e) => s + e.photos.length, 0);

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
      <div
        style={{
          fontSize: "11px",
          color: "var(--text-muted)",
          marginBottom: "20px",
        }}
      >
        {totalPhotos} photo{totalPhotos > 1 ? "s" : ""} au total
      </div>

      <PhotoGrid title="📍 Photos du site" photos={sitePhotos} />

      {equipPhotos.map(({ key, label, photos }) => (
        <PhotoGrid key={key} title={`${label}`} photos={photos} />
      ))}
    </div>
  );
}
