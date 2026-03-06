import { useState, useRef, useEffect } from "react";
import { iaApi } from "../../../api/ia.api.js";

const SUGGESTIONS = [
  "Quels opérateurs ont le plus de sites critiques ?",
  "Quelle zone est la plus avancée dans les audits ?",
  "Donne-moi un résumé de l'état du parc solaire.",
  "Quelles marques de redresseurs sont les plus utilisées ?",
  "Quels équipements sont les plus vétustes ?",
];

export default function IaPanel({ statsData, isDark, border }) {
  const textP = isDark ? "#F0F6FF" : "#1F2937";
  const textS = isDark ? "#8BA3BE" : "#6B7280";
  const accent = "#E63329";

  const [question, setQuestion] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [iaError, setIaError] = useState(null); // null | "quota" | "network" | "unknown"
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, loading]);

  const submit = async () => {
    const q = question.trim();
    if (!q || loading) return;
    setHistory((h) => [...h, { role: "user", content: q }]);
    setQuestion("");
    setLoading(true);
    setIaError(null);
    try {
      const res = await iaApi.statsQuery(q, statsData);
      const answer = res.data?.data?.response ?? "Aucune réponse.";
      setHistory((h) => [...h, { role: "assistant", content: answer }]);
    } catch (err) {
      const msg = err?.response?.data?.message ?? err?.message ?? "";
      let type = "unknown";
      if (
        msg.includes("429") ||
        msg.includes("quota") ||
        msg.includes("Too Many")
      )
        type = "quota";
      else if (
        msg.includes("fetch") ||
        msg.includes("network") ||
        msg.includes("ECONNREFUSED")
      )
        type = "network";

      setIaError(type);
      setHistory((h) => [
        ...h,
        { role: "error", content: type, originalQuestion: q },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const retry = (originalQuestion) => {
    setHistory((h) =>
      h.filter((m) => m.content !== originalQuestion || m.role !== "error"),
    );
    setQuestion(originalQuestion);
  };

  return (
    <div
      style={{
        width: "300px",
        flexShrink: 0,
        borderLeft: `1px solid ${border}`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "14px 16px",
          borderBottom: `1px solid ${border}`,
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <div
          style={{
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            background: "rgba(230,51,41,0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "14px",
          }}
        >
          ★
        </div>
        <div>
          <div style={{ fontSize: "11px", fontWeight: 700, color: textP }}>
            Assistant IA
          </div>
          <div
            style={{ fontSize: "9px", color: iaError ? "#F59E0B" : "#4ADE80" }}
          >
            {iaError === "quota"
              ? "Quota épuisé"
              : iaError === "network"
                ? "Hors ligne"
                : "En ligne"}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "12px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {history.length === 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div
              style={{
                fontSize: "9px",
                color: textS,
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: "4px",
              }}
            >
              Suggestions
            </div>
            {SUGGESTIONS.map((s, i) => (
              <button
                key={i}
                onClick={() => setQuestion(s)}
                style={{
                  padding: "7px 10px",
                  background: "none",
                  border: `1px solid ${border}`,
                  borderRadius: "4px",
                  color: textS,
                  fontSize: "10px",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all 0.12s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = accent;
                  e.currentTarget.style.color = accent;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = border;
                  e.currentTarget.style.color = textS;
                }}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {history.map((msg, i) => {
          if (msg.role === "error")
            return (
              <ErrorBubble
                key={i}
                type={msg.content}
                onRetry={() => retry(msg.originalQuestion)}
                isDark={isDark}
                textS={textS}
                border={border}
              />
            );
          const isUser = msg.role === "user";
          return (
            <div
              key={i}
              style={{
                alignSelf: isUser ? "flex-end" : "flex-start",
                maxWidth: "92%",
                padding: "8px 11px",
                borderRadius: isUser ? "8px 8px 2px 8px" : "8px 8px 8px 2px",
                background: isUser
                  ? "rgba(230,51,41,0.15)"
                  : isDark
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(0,0,0,0.04)",
                border: `1px solid ${
                  isUser
                    ? "rgba(230,51,41,0.25)"
                    : isDark
                      ? "rgba(255,255,255,0.08)"
                      : "rgba(0,0,0,0.08)"
                }`,
                fontSize: "11px",
                color: isUser ? accent : textP,
                lineHeight: 1.6,
                whiteSpace: "pre-wrap",
              }}
            >
              {msg.content}
            </div>
          );
        })}

        {loading && (
          <div
            style={{
              fontSize: "11px",
              color: textS,
              fontStyle: "italic",
              padding: "8px 11px",
              background: isDark
                ? "rgba(255,255,255,0.03)"
                : "rgba(0,0,0,0.03)",
              borderRadius: "8px 8px 8px 2px",
              border: `1px solid ${border}`,
              width: "fit-content",
            }}
          >
            Analyse en cours...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Saisie */}
      <div style={{ padding: "12px", borderTop: `1px solid ${border}` }}>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
          placeholder="Ex: Quelles marques de groupes sont vétustes ?"
          rows={3}
          style={{
            width: "100%",
            background: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)",
            border: `1px solid ${border}`,
            borderRadius: "4px",
            color: textP,
            fontSize: "11px",
            padding: "8px 10px",
            fontFamily: "'Space Grotesk', sans-serif",
            resize: "none",
            outline: "none",
            boxSizing: "border-box",
          }}
        />
        <button
          onClick={submit}
          disabled={loading || !question.trim()}
          style={{
            marginTop: "6px",
            width: "100%",
            padding: "8px",
            background:
              loading || !question.trim()
                ? isDark
                  ? "rgba(255,255,255,0.06)"
                  : "#E5E7EB"
                : accent,
            border: "none",
            borderRadius: "3px",
            color: "white",
            fontSize: "11px",
            fontWeight: 700,
            cursor: loading || !question.trim() ? "not-allowed" : "pointer",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          {loading ? "Analyse..." : "Analyser →"}
        </button>
        {history.length > 0 && (
          <button
            onClick={() => {
              setHistory([]);
              setIaError(null);
            }}
            style={{
              marginTop: "4px",
              width: "100%",
              padding: "5px",
              background: "none",
              border: "none",
              color: textS,
              fontSize: "10px",
              cursor: "pointer",
            }}
          >
            Effacer la conversation
          </button>
        )}
      </div>
    </div>
  );
}

function ErrorBubble({ type, onRetry, isDark, textS, border }) {
  const messages = {
    quota: {
      text: "Quota IA épuisé. Réessaie dans quelques instants ou vérifie ton plan Gemini.",
      color: "#F59E0B",
    },
    network: {
      text: "Impossible de joindre le serveur. Vérifie ta connexion.",
      color: "#E63329",
    },
    unknown: {
      text: "Une erreur est survenue lors de l'analyse.",
      color: "#E63329",
    },
  };
  const { text, color } = messages[type] || messages.unknown;
  return (
    <div
      style={{
        padding: "8px 11px",
        borderRadius: "8px 8px 8px 2px",
        background: `${color}12`,
        border: `1px solid ${color}30`,
        fontSize: "11px",
        color,
        lineHeight: 1.5,
        maxWidth: "92%",
      }}
    >
      <div>{text}</div>
      <button
        onClick={onRetry}
        style={{
          marginTop: "6px",
          padding: "3px 10px",
          background: `${color}20`,
          border: `1px solid ${color}40`,
          borderRadius: "3px",
          color,
          fontSize: "10px",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        Réessayer
      </button>
    </div>
  );
}
