import { useEffect, useRef, useCallback } from "react";
import { useAuthStore } from "../store/auth.store.js";
import { useQueryClient } from "@tanstack/react-query";
import { notify } from "../utils/toast.jsx";

let wsInstance = null;

export function useSocket() {
  const { accessToken } = useAuthStore();
  const qc = useQueryClient();
  const reconnectTimer = useRef(null);
  const qcRef = useRef(qc);

  // Garde qc à jour sans recréer connect()
  useEffect(() => {
    qcRef.current = qc;
  }, [qc]);

  function connect() {
    // Déjà connecté ou en cours de connexion
    if (
      wsInstance &&
      (wsInstance.readyState === WebSocket.OPEN ||
        wsInstance.readyState === WebSocket.CONNECTING)
    )
      return;

    console.log("🔄 WebSocket connexion...");
    wsInstance = new WebSocket("ws://localhost:3000/ws");

    wsInstance.onopen = () => {
      console.log("✅ WebSocket connecté");
      clearTimeout(reconnectTimer.current);

      // readyState est garanti OPEN dans onopen — safe d'envoyer
      setTimeout(() => {
        if (wsInstance?.readyState === WebSocket.OPEN) {
          wsInstance.send(JSON.stringify({ event: "join:admin" }));
        }
      }, 50);
    };

    wsInstance.onmessage = (e) => {
      try {
        const { event, data } = JSON.parse(e.data);
        handleEvent(event, data, qcRef.current);
      } catch (err) {
        console.warn("WS message invalide:", err);
      }
    };

    wsInstance.onerror = (err) => {
      console.warn("⚠️ WebSocket erreur:", err.message || err);
    };

    wsInstance.onclose = (e) => {
      console.log(`🔌 WebSocket fermé (code: ${e.code}) — reconnexion dans 5s`);
      wsInstance = null;
      reconnectTimer.current = setTimeout(connect, 5000);
    };
  }

  useEffect(() => {
    if (!accessToken) return;

    connect();

    return () => {
      clearTimeout(reconnectTimer.current);
      // Pas de fermeture — le socket persiste entre les pages
    };
  }, [accessToken]);

  const emit = useCallback((event, data) => {
    if (wsInstance?.readyState === WebSocket.OPEN) {
      wsInstance.send(JSON.stringify({ event, data }));
    } else {
      console.warn("WS emit ignoré — non connecté");
    }
  }, []);

  const isConnected = wsInstance?.readyState === WebSocket.OPEN ?? false;

  return { emit, isConnected };
}

// Gestion des événements reçus
function handleEvent(event, data, qc) {
  switch (event) {
    case "connected":
      console.log("🟢 WS confirmé par le serveur — id:", data?.id);
      break;

    case "technician:active":
      qc.invalidateQueries(["technicians-list"]);
      break;

    case "audit:started":
      qc.invalidateQueries(["technicians-list"]);
      qc.invalidateQueries(["stats-global"]);
      break;

    case "audit:submitted":
      qc.invalidateQueries(["technicians-list"]);
      qc.invalidateQueries(["stats-global"]);
      break;

    case "site:updated":
      qc.invalidateQueries(["stats-global"]);
      qc.invalidateQueries(["sites-list"]);
      break;

    case "alert:critical":
      notify.error(`⚠️ Alerte critique — ${data?.siteName || "Site inconnu"}`);
      qc.invalidateQueries(["stats-global"]);
      break;

    default:
      break;
  }
}

export function disconnectSocket() {
  clearTimeout(null);
  if (wsInstance) {
    wsInstance.onclose = null; // évite la reconnexion auto
    wsInstance.close();
    wsInstance = null;
  }
}
