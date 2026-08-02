import { io, type Socket } from "socket.io-client";

/**
 * Singleton Socket.IO client for the Bloxworth signaling server.
 * Auth: short-lived JWT (scope: chat) fetched from /api/chat/token and
 * refreshed in the background. The token is re-fetched on every reconnect
 * so expired tokens never lock the client out.
 */

export const CHAT_SERVER_URL =
  process.env.NEXT_PUBLIC_CHAT_SERVER_URL || "";

let socket: Socket | null = null;
let accessToken: string | null = null;
let refreshTimer: ReturnType<typeof setInterval> | null = null;

async function fetchToken(): Promise<string> {
  const res = await fetch("/api/chat/token", { credentials: "include" });
  if (!res.ok) throw new Error(`chat token: ${res.status}`);
  const data = (await res.json()) as { token: string };
  return data.token;
}

async function refreshAccessToken(): Promise<string> {
  accessToken = await fetchToken();
  if (socket) {
    // Picked up automatically on the next (re)connect.
    socket.auth = { token: accessToken };
  }
  return accessToken;
}

export function getChatSocket(): Socket | null {
  return socket;
}

export async function connectChatSocket(): Promise<Socket> {
  if (socket?.connected) return socket;
  if (socket) socket.disconnect();

  if (!accessToken) accessToken = await fetchToken();

  socket = io(CHAT_SERVER_URL, {
    auth: { token: accessToken },
    transports: ["websocket"],
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1500,
    reconnectionDelayMax: 15000,
    timeout: 10000,
  });

  socket.on("disconnect", (reason) => {
    if (reason === "io server disconnect") {
      // Server kicked us (usually expired token) -> force re-auth.
      refreshAccessToken().catch(() => {});
    }
  });

  if (!refreshTimer) {
    refreshTimer = setInterval(() => {
      refreshAccessToken().catch(() => {});
    }, 3 * 60 * 1000);
  }

  return socket;
}

export function disconnectChatSocket(): void {
  if (refreshTimer) {
    clearInterval(refreshTimer);
    refreshTimer = null;
  }
  socket?.disconnect();
  socket = null;
  accessToken = null;
}
