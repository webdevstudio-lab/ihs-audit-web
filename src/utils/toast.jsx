import toast from "react-hot-toast";

// ── STYLES ────────────────────────────────────────────────────
const base = {
  background: "#0D1B2A",
  color: "#ffffff",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "12px",
  padding: "12px 16px",
  fontSize: "14px",
  fontFamily: "Inter, sans-serif",
  boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
  maxWidth: "420px",
};

const styles = {
  success: {
    ...base,
    borderLeft: "3px solid #4ADE80",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(74,222,128,0.1)",
  },
  error: {
    ...base,
    borderLeft: "3px solid #E63329",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(230,51,41,0.15)",
  },
  warning: {
    ...base,
    borderLeft: "3px solid #F59E0B",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(245,158,11,0.1)",
  },
  info: {
    ...base,
    borderLeft: "3px solid #06B6D4",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 20px rgba(6,182,212,0.1)",
  },
  critical: {
    ...base,
    borderLeft: "3px solid #E63329",
    background: "#1a0a0a",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4), 0 0 30px rgba(230,51,41,0.25)",
  },
};

// ── ICONES ────────────────────────────────────────────────────
function IconSuccess() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      style={{ flexShrink: 0 }}
    >
      <circle cx="12" cy="12" r="10" stroke="#4ADE80" strokeWidth="1.5" />
      <path
        d="M8 12l3 3 5-5"
        stroke="#4ADE80"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconError() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      style={{ flexShrink: 0 }}
    >
      <circle cx="12" cy="12" r="10" stroke="#E63329" strokeWidth="1.5" />
      <path
        d="M15 9l-6 6M9 9l6 6"
        stroke="#E63329"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconWarning() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M12 2L2 20h20L12 2z"
        stroke="#F59E0B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M12 9v5M12 16.5v.5"
        stroke="#F59E0B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconInfo() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      style={{ flexShrink: 0 }}
    >
      <circle cx="12" cy="12" r="10" stroke="#06B6D4" strokeWidth="1.5" />
      <path
        d="M12 8v.5M12 11v5"
        stroke="#06B6D4"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconCritical() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M12 2L2 20h20L12 2z"
        fill="rgba(230,51,41,0.2)"
        stroke="#E63329"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M12 9v5M12 16.5v.5"
        stroke="#E63329"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconAudit() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"
        stroke="#06B6D4"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="9"
        y="3"
        width="6"
        height="4"
        rx="1"
        stroke="#06B6D4"
        strokeWidth="1.5"
      />
      <path
        d="M9 12l2 2 4-4"
        stroke="#4ADE80"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconUser() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      style={{ flexShrink: 0 }}
    >
      <circle cx="12" cy="8" r="4" stroke="#4ADE80" strokeWidth="1.5" />
      <path
        d="M4 20c0-4 3.6-7 8-7s8 3 8 7"
        stroke="#4ADE80"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconSite() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"
        stroke="#06B6D4"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9 22V12h6v10"
        stroke="#06B6D4"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ── API PUBLIQUE ──────────────────────────────────────────────
export const notify = {
  success: (msg, opts) =>
    toast(msg, {
      style: styles.success,
      icon: <IconSuccess />,
      duration: 4000,
      ...opts,
    }),

  error: (msg, opts) =>
    toast(msg, {
      style: styles.error,
      icon: <IconError />,
      duration: 5000,
      ...opts,
    }),

  warning: (msg, opts) =>
    toast(msg, {
      style: styles.warning,
      icon: <IconWarning />,
      duration: 4000,
      ...opts,
    }),

  info: (msg, opts) =>
    toast(msg, {
      style: styles.info,
      icon: <IconInfo />,
      duration: 4000,
      ...opts,
    }),

  critical: (msg, opts) =>
    toast(msg, {
      style: styles.critical,
      icon: <IconCritical />,
      duration: 8000,
      ...opts,
    }),

  audit: (msg, opts) =>
    toast(msg, {
      style: styles.info,
      icon: <IconAudit />,
      duration: 4000,
      ...opts,
    }),

  site: (msg, opts) =>
    toast(msg, {
      style: styles.info,
      icon: <IconSite />,
      duration: 4000,
      ...opts,
    }),

  user: (msg, opts) =>
    toast(msg, {
      style: styles.success,
      icon: <IconUser />,
      duration: 4000,
      ...opts,
    }),

  promise: (promise, msgs) =>
    toast.promise(
      promise,
      {
        loading: msgs.loading || "Chargement...",
        success: msgs.success || "Succès",
        error: msgs.error || "Erreur",
      },
      {
        style: styles.info,
        success: { style: styles.success, icon: <IconSuccess /> },
        error: { style: styles.error, icon: <IconError /> },
      },
    ),

  dismiss: (id) => toast.dismiss(id),
  dismissAll: () => toast.dismiss(),
};
