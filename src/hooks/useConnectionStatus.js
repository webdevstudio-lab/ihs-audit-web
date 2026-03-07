// src/hooks/useConnectionStatus.js
import { useState, useEffect, useCallback, useRef } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// 👇 On retire /api pour construire l'URL de base du serveur
const BASE_URL = API_URL.replace(/\/api$/, "");

const CHECK_INTERVAL = 20000;
const PING_TIMEOUT = 5000;

export function useConnectionStatus() {
  const [status, setStatus] = useState({
    internet: true,
    api: true,
    checking: false,
  });

  const intervalRef = useRef(null);

  const checkApi = useCallback(async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), PING_TIMEOUT);
    try {
      const res = await fetch(`${BASE_URL}/health`, {
        // 👈 http://localhost:3000/health
        method: "GET",
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      return res.ok;
    } catch {
      clearTimeout(timeoutId);
      return false;
    }
  }, []);

  const runCheck = useCallback(async () => {
    setStatus((s) => ({ ...s, checking: true }));
    const internet = navigator.onLine;
    const api = internet ? await checkApi() : false;
    setStatus({ internet, api, checking: false });
  }, [checkApi]);

  useEffect(() => {
    runCheck();
    intervalRef.current = setInterval(runCheck, CHECK_INTERVAL);
    window.addEventListener("online", runCheck);
    window.addEventListener("offline", runCheck);
    return () => {
      clearInterval(intervalRef.current);
      window.removeEventListener("online", runCheck);
      window.removeEventListener("offline", runCheck);
    };
  }, [runCheck]);

  return {
    internet: status.internet,
    api: status.api,
    checking: status.checking,
    hasError: !status.internet || !status.api,
    retry: runCheck,
  };
}
