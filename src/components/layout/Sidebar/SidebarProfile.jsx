import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "../../../store/auth.store.js";
import { useUiStore } from "../../../store/ui.store.js";
import { authApi } from "../../../api/auth.api.js";
import { notify } from "../../../utils/toast.jsx";
import { LogOut } from "lucide-react";

export default function SidebarProfile() {
  const { t } = useTranslation();
  const { user, refreshToken, logout } = useAuthStore();
  const { sidebarOpen } = useUiStore();
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await authApi.logout(refreshToken);
    } catch {}
    logout();
    notify.info(t("profile.logoutSuccess"));
    navigate("/login");
  }

  const initials =
    user?.name
      ?.split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "?";

  return (
    <div
      style={{
        borderTop: "1px solid var(--border)",
        padding: "10px",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: sidebarOpen ? "flex-start" : "center",
          gap: "8px",
          padding: "6px 8px",
          border: "1px solid var(--border)",
          borderRadius: "3px",
          cursor: "pointer",
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.borderColor = "rgba(230,51,41,0.3)")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.borderColor = "var(--border)")
        }
      >
        {/* Avatar */}
        <div
          style={{
            width: "28px",
            height: "28px",
            flexShrink: 0,
            background: "linear-gradient(135deg, #E63329, #b91c1c)",
            borderRadius: "3px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "11px",
            fontWeight: 700,
            color: "white",
          }}
        >
          {initials}
        </div>

        {sidebarOpen && (
          <>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "var(--text-primary)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {user?.name}
              </div>
              <div
                style={{
                  fontSize: "10px",
                  color: "var(--text-muted)",
                  textTransform: "capitalize",
                }}
              >
                {user?.role}
              </div>
            </div>

            <button
              onClick={handleLogout}
              title={t("profile.logout")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--text-muted)",
                padding: "4px",
                display: "flex",
                alignItems: "center",
                borderRadius: "3px",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#E63329";
                e.currentTarget.style.background = "rgba(230,51,41,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "var(--text-muted)";
                e.currentTarget.style.background = "none";
              }}
            >
              <LogOut size={14} strokeWidth={1.8} />
            </button>
          </>
        )}

        {/* Mode sidebar fermée : bouton logout seul */}
        {!sidebarOpen && (
          <button
            onClick={handleLogout}
            title={t("profile.logout")}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--text-muted)",
              padding: "4px",
              display: "flex",
              alignItems: "center",
              borderRadius: "3px",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#E63329";
              e.currentTarget.style.background = "rgba(230,51,41,0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "var(--text-muted)";
              e.currentTarget.style.background = "none";
            }}
          >
            <LogOut size={14} strokeWidth={1.8} />
          </button>
        )}
      </div>
    </div>
  );
}
