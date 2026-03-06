import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../../store/auth.store.js";
import { authApi } from "../../../api/auth.api.js";
import { notify } from "../../../utils/toast.jsx";
import { useTheme } from "../../../theme/ThemeProvider.jsx";
import { Shield, Eye, EyeOff } from "lucide-react";

export default function LoginForm() {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();
  const { theme } = useTheme();

  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await authApi.loginAdmin(email, password);
      const { accessToken, refreshToken, user } = res.data.data;

      if (!["admin", "supervisor"].includes(user.role)) {
        notify.error(
          "Accès refusé — plateforme réservée aux administrateurs et superviseurs",
        );
        return;
      }

      setAuth(user, accessToken, refreshToken);
      notify.success(`Bienvenue ${user.name} !`);
      navigate("/");
    } catch (err) {
      const msg =
        err.response?.data?.message || "Email ou mot de passe incorrect";
      notify.error(msg);
    } finally {
      setLoading(false);
    }
  }

  const isLight = theme === "light";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Email */}
      <div>
        <label
          style={{
            display: "block",
            fontSize: "11px",
            color: "var(--text-muted)",
            marginBottom: "6px",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@iptpowertech.com"
          required
          autoComplete="email"
          className="input"
        />
      </div>

      {/* Mot de passe */}
      <div>
        <label
          style={{
            display: "block",
            fontSize: "11px",
            color: "var(--text-muted)",
            marginBottom: "6px",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          Mot de passe
        </label>
        <div style={{ position: "relative" }}>
          <input
            type={showPwd ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            autoComplete="current-password"
            className="input"
            style={{ paddingRight: "44px" }}
          />
          <button
            type="button"
            onClick={() => setShowPwd(!showPwd)}
            style={{
              position: "absolute",
              right: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              padding: "4px",
            }}
          >
            {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        </div>
      </div>

      {/* Bouton submit */}
      <button
        type="submit"
        disabled={loading}
        className="btn-primary"
        style={{
          width: "100%",
          justifyContent: "center",
          padding: "12px",
          marginTop: "8px",
          fontSize: "14px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {loading ? (
          <>
            <div
              style={{
                width: "16px",
                height: "16px",
                border: "2px solid rgba(255,255,255,0.3)",
                borderTopColor: "#fff",
                borderRadius: "50%",
                animation: "spin 0.7s linear infinite",
              }}
            />
            Vérification...
          </>
        ) : (
          <>
            <Shield size={15} />
            Se connecter
          </>
        )}
      </button>

      {/* Info securite */}
      <div
        style={{
          marginTop: "20px",
          paddingTop: "16px",
          borderTop: "1px solid var(--border)",
          display: "flex",
          alignItems: "flex-start",
          gap: "10px",
        }}
      >
        <div
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "var(--brand-green)",
            marginTop: "5px",
            flexShrink: 0,
            boxShadow: "0 0 6px rgba(74,222,128,0.5)",
          }}
        />
        <p
          style={{
            fontSize: "11px",
            color: "var(--text-muted)",
            lineHeight: "1.6",
          }}
        >
          Connexion chiffrée AES-256. Accès réservé au personnel autorisé IPT
          PowerTech. Toute tentative non autorisée est enregistrée et tracée.
        </p>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </form>
  );
}
