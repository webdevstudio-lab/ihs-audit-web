// src/pages/audits/components/tabs/AuditIATab.jsx
export default function AuditIATab({ audit }) {
  const hasContent =
    audit.iaAnalysis?.summary ||
    audit.iaReport ||
    (audit.iaAnalysis?.issues || []).length > 0 ||
    (audit.iaAnalysis?.recommendations || []).length > 0;

  if (!hasContent)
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
          🤖
        </div>
        Analyse IA non disponible pour cet audit
      </div>
    );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        maxWidth: "900px",
      }}
    >
      {audit.iaAnalysis?.summary && (
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid rgba(230,51,41,0.2)",
            borderLeft: "3px solid #E63329",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "11px 16px",
              background: "rgba(230,51,41,0.05)",
              borderBottom: "1px solid rgba(230,51,41,0.1)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span>🤖</span>
            <span
              style={{
                fontSize: "10px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "#E63329",
              }}
            >
              Résumé IA
            </span>
          </div>
          <div
            style={{
              padding: "16px",
              fontSize: "12px",
              color: "var(--text-secondary)",
              lineHeight: 1.7,
            }}
          >
            {audit.iaAnalysis.summary}
          </div>
        </div>
      )}

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}
      >
        {(audit.iaAnalysis?.issues || []).length > 0 && (
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "11px 16px",
                background: "var(--bg-elevated)",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span>⚠</span>
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  color: "var(--text-secondary)",
                }}
              >
                Problèmes ({audit.iaAnalysis.issues.length})
              </span>
            </div>
            <div
              style={{
                padding: "12px 16px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              {audit.iaAnalysis.issues.map((issue, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: "10px",
                    padding: "8px 10px",
                    background: "rgba(230,51,41,0.05)",
                    border: "1px solid rgba(230,51,41,0.12)",
                    borderRadius: "3px",
                  }}
                >
                  <span
                    style={{
                      color: "#E63329",
                      fontSize: "11px",
                      flexShrink: 0,
                      marginTop: "1px",
                    }}
                  >
                    ✕
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "var(--text-secondary)",
                      lineHeight: 1.5,
                    }}
                  >
                    {issue}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {(audit.iaAnalysis?.recommendations || []).length > 0 && (
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "11px 16px",
                background: "var(--bg-elevated)",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span>💡</span>
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  color: "var(--text-secondary)",
                }}
              >
                Recommandations ({audit.iaAnalysis.recommendations.length})
              </span>
            </div>
            <div
              style={{
                padding: "12px 16px",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              {audit.iaAnalysis.recommendations.map((rec, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: "10px",
                    padding: "8px 10px",
                    background: "rgba(74,222,128,0.05)",
                    border: "1px solid rgba(74,222,128,0.15)",
                    borderRadius: "3px",
                  }}
                >
                  <span
                    style={{
                      color: "#4ADE80",
                      fontSize: "11px",
                      flexShrink: 0,
                      marginTop: "1px",
                    }}
                  >
                    →
                  </span>
                  <span
                    style={{
                      fontSize: "11px",
                      color: "var(--text-secondary)",
                      lineHeight: 1.5,
                    }}
                  >
                    {rec}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {audit.iaReport && (
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "11px 16px",
              background: "var(--bg-elevated)",
              borderBottom: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span>📄</span>
            <span
              style={{
                fontSize: "10px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "var(--text-secondary)",
              }}
            >
              Rapport complet
            </span>
          </div>
          <div
            style={{
              padding: "16px",
              fontSize: "11px",
              color: "var(--text-secondary)",
              lineHeight: 1.8,
              whiteSpace: "pre-wrap",
              fontFamily: "monospace",
            }}
          >
            {audit.iaReport}
          </div>
        </div>
      )}
    </div>
  );
}
