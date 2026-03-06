import { useSocket } from "../hooks/useSocket.js";

// Composant wrapper qui initialise la connexion socket
export default function SocketProvider({ children }) {
  useSocket(); // initialise une seule fois au montage
  return children;
}
