import { useTranslation } from "react-i18next";
import { X, MapPin, Phone, Navigation, Edit2 } from "lucide-react";
import {
  STATUS_STYLE,
  CLIENT_COLORS,
  PRIORITY_STYLE,
  ZONES_LABEL,
  SITE_TYPOLOGY_OPTIONS,
} from "../../../constants/sites.constants.js";

export default function SiteDrawer({ site, onClose, onEdit }) {
  const { t } = useTranslation();
  if (!site) return null;

  const status = STATUS_STYLE[site.status] || STATUS_STYLE.pending;
  const priority = PRIORITY_STYLE[site.priority];
  const typologyLabel =
    SITE_TYPOLOGY_OPTIONS.find((opt) => opt.value === site.typology)?.label ||
    site.typology ||
    "—";

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 150,
          background: "rgba(0,0,0,0.4)",
        }}
      />

      <div
        style={{
          position: "fixed",
          right: 0,
          top: 0,
          bottom: 0,
          width: "400px",
          zIndex: 151,
          background: "var(--bg-card)",
          borderLeft: "1px solid var(--border)",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-20px 0 60px rgba(0,0,0,0.3)",
          animation: "slideIn 0.25s ease",
          overflowY: "auto",
          overflowX: "hidden",
          boxSizing: "border-box",
        }}
      >
        <style>{`@keyframes slideIn { from { transform:translateX(100%); } to { transform:translateX(0); } }`}</style>
        <div
          style={{ height: "2px", background: status.color, flexShrink: 0 }}
        />

        {/* Header */}
        <div
          style={{
            padding: "20px",
            borderBottom: "1px solid var(--border)",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div style={{ flex: 1, minWidth: 0, paddingRight: "12px" }}>
              <h3
                style={{
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  margin: "0 0 5px",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {site.name}
              </h3>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "#06B6D4",
                    background: "rgba(6,182,212,0.08)",
                    border: "1px solid rgba(6,182,212,0.2)",
                    padding: "2px 7px",
                    borderRadius: "3px",
                  }}
                >
                  {site.code}
                </span>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    padding: "2px 7px",
                    borderRadius: "3px",
                    textTransform: "uppercase",
                    color: status.color,
                    background: `${status.color}18`,
                    border: `1px solid ${status.color}33`,
                  }}
                >
                  {status.label}
                </span>
                {priority && (
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 700,
                      padding: "2px 7px",
                      borderRadius: "3px",
                      textTransform: "uppercase",
                      background: priority.bg,
                      color: priority.color,
                      border: `1px solid ${priority.border}`,
                    }}
                  >
                    {priority.label}
                  </span>
                )}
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
                flexShrink: 0,
              }}
            >
              <X size={18} />
            </button>
          </div>
          <div
            style={{
              display: "flex",
              gap: "5px",
              marginTop: "12px",
              flexWrap: "wrap",
            }}
          >
            {site.clients?.map((c) => {
              const cs = CLIENT_COLORS[c] || {};
              return (
                <span
                  key={c}
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    padding: "3px 10px",
                    borderRadius: "3px",
                    textTransform: "uppercase",
                    background: cs.bg,
                    color: cs.color,
                    border: `1px solid ${cs.border}`,
                  }}
                >
                  {c}
                </span>
              );
            })}
          </div>
        </div>

        {/* Classification */}
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <SectionTitle>{t("sites.drawer.classification")}</SectionTitle>
          <InfoRow label={t("sites.drawer.typology")} value={typologyLabel} />
          <InfoRow
            label={t("sites.drawer.configuration")}
            value={
              site.configuration
                ? site.configuration.charAt(0).toUpperCase() +
                  site.configuration.slice(1)
                : "—"
            }
          />
          <InfoRow
            label={t("sites.drawer.siteType")}
            value={
              site.siteType
                ? site.siteType.charAt(0).toUpperCase() + site.siteType.slice(1)
                : "—"
            }
          />
          <InfoRow
            label={t("sites.drawer.priority")}
            value={priority?.label || "—"}
          />
        </div>

        {/* Localisation */}
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <SectionTitle>{t("sites.drawer.localisation")}</SectionTitle>
          <InfoRow
            icon={<MapPin size={13} />}
            label={t("sites.drawer.city")}
            value={site.city || "—"}
          />
          <InfoRow
            icon={<MapPin size={13} />}
            label={t("sites.drawer.region")}
            value={site.region || "—"}
          />
          <InfoRow
            icon={<MapPin size={13} />}
            label={t("sites.drawer.zone")}
            value={t(`sites.zones.${site.zone}`, { defaultValue: "—" })}
          />
          <InfoRow
            icon={<MapPin size={13} />}
            label={t("sites.drawer.address")}
            value={site.address || "—"}
          />
          {site.coordinates?.lat && (
            <InfoRow
              icon={<Navigation size={13} />}
              label={t("sites.drawer.gps")}
              value={`${site.coordinates.lat.toFixed(5)}, ${site.coordinates.lng.toFixed(5)}`}
            />
          )}
        </div>

        {/* Accès */}
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <SectionTitle>{t("sites.drawer.access")}</SectionTitle>
          <InfoRow
            label={t("sites.drawer.accessLevel")}
            value={t(`sites.access.${site.accessLevel}`, { defaultValue: "—" })}
          />
          <InfoRow
            label={t("sites.drawer.keys")}
            value={site.keyLocation || "—"}
          />
          {site.accessNotes && (
            <InfoRow
              label={t("sites.drawer.accessNotes")}
              value={site.accessNotes}
            />
          )}
        </div>

        {/* Contacts */}
        {site.contacts?.length > 0 && (
          <div
            style={{
              padding: "16px 20px",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <SectionTitle>{t("sites.drawer.contacts")}</SectionTitle>
            {site.contacts.map((c, i) => (
              <div
                key={i}
                style={{
                  padding: "8px 10px",
                  background: "var(--bg-elevated)",
                  border: "1px solid var(--border)",
                  borderRadius: "4px",
                  marginBottom: "6px",
                }}
              >
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                    marginBottom: "3px",
                  }}
                >
                  {c.name || "—"}
                  {c.type && (
                    <span
                      style={{
                        fontSize: "10px",
                        color: "var(--text-muted)",
                        marginLeft: "6px",
                      }}
                    >
                      ({c.type})
                    </span>
                  )}
                </div>
                {c.phone && (
                  <div
                    style={{
                      fontSize: "11px",
                      color: "var(--text-muted)",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    <Phone size={10} /> {c.phone}
                    {c.phone2 && ` / ${c.phone2}`}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Notes */}
        {site.notes && (
          <div
            style={{
              padding: "16px 20px",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <SectionTitle>{t("sites.drawer.notes")}</SectionTitle>
            <p
              style={{
                fontSize: "12px",
                color: "var(--text-secondary)",
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              {site.notes}
            </p>
          </div>
        )}

        {/* Footer */}
        <div style={{ padding: "16px 20px", flexShrink: 0 }}>
          <button
            onClick={() => {
              onEdit(site);
              onClose();
            }}
            style={{
              width: "100%",
              padding: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "7px",
              background: "rgba(6,182,212,0.08)",
              border: "1px solid rgba(6,182,212,0.2)",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "12px",
              fontWeight: 600,
              color: "#06B6D4",
              fontFamily: "'Space Grotesk',sans-serif",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(6,182,212,0.15)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "rgba(6,182,212,0.08)")
            }
          >
            <Edit2 size={13} /> {t("sites.editSite")}
          </button>
        </div>
      </div>
    </>
  );
}

function SectionTitle({ children }) {
  return (
    <p
      style={{
        fontSize: "10px",
        fontWeight: 700,
        color: "var(--text-muted)",
        textTransform: "uppercase",
        letterSpacing: "1.5px",
        margin: "0 0 10px",
      }}
    >
      {children}
    </p>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "10px",
        padding: "7px 0",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <span
        style={{
          color: "var(--text-muted)",
          flexShrink: 0,
          width: "16px",
          paddingTop: "1px",
        }}
      >
        {icon}
      </span>
      <span
        style={{
          fontSize: "11px",
          color: "var(--text-muted)",
          width: "80px",
          flexShrink: 0,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: "12px",
          color: "var(--text-primary)",
          fontWeight: 500,
          flex: 1,
          minWidth: 0,
          wordBreak: "break-word",
        }}
      >
        {value}
      </span>
    </div>
  );
}
