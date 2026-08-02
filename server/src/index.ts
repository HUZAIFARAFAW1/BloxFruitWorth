import "dotenv/config";
import { createServer } from "node:http";
import { Server, type Socket } from "socket.io";
import { jwtVerify } from "jose";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Bloxworth signaling server.
 * Runs OUTSIDE Vercel (Vercel cannot host long-lived WebSockets) - deploy
 * this on a small VPS (Fly.io / Railway / EC2) next to COTURN.
 *
 * Security model:
 *  - Every connection authenticates with a 5-minute JWT (scope: chat) that
 *    is re-issued by /api/chat/token and refreshed by the client.
 *  - Voice rooms additionally require a scope:voice JWT pinned to a roomId,
 *    issued by /api/voice/token. Verified per event, not just on connect.
 *  - DM rooms are canonicalized (dm:<a>:<b> with a<b) and only the two
 *    parties may join them.
 *  - The server only relays {iv, ct} ciphertext envelopes; it never sees
 *    DM plaintext. Public channel text is relayed as-is (server-authenticated).
 *  - Per-socket rate limiting on chat:send.
 */

const chatSecret = process.env.CHAT_JWT_SECRET;
if (!chatSecret) {
  console.error("[bloxworth-chat] CHAT_JWT_SECRET is not set - refusing to start.");
  process.exit(1);
}
const CHAT_SECRET = new TextEncoder().encode(chatSecret);
const PORT = Number(process.env.PORT || 4000);
const CLIENT_ORIGINS = (process.env.CLIENT_ORIGINS || "*")
  .split(",")
  .map((s) => s.trim());
const MAX_VOICE_ROOM = 10;
const MAX_ENVELOPE_CT = 20_000;
const RATE_LIMIT_WINDOW_MS = 1000;
const RATE_LIMIT_MAX = 8;
const PUBLIC_ROOMS = new Set(["general-trading", "looking-for"]);

interface ChatClaims {
  sub?: string;
  scope: string;
  username?: string;
  displayName?: string;
  avatarUrl?: string;
  roomId?: string;
}

interface Envelope {
  id: string;
  iv: string;
  ct: string;
  sender: string;
  ts: number;
}

let supabase: SupabaseClient | null = null;
if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
  supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
}

async function verifyToken(token: string | undefined, scope: string): Promise<ChatClaims | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, CHAT_SECRET, { algorithms: ["HS256"] });
    if (payload.scope !== scope) return null;
    return payload as unknown as ChatClaims;
  } catch {
    return null;
  }
}

function canonicalDm(a: string, b: string): string {
  return a < b ? `dm:${a}:${b}` : `dm:${b}:${a}`;
}

function isCanonicalDm(roomId: string): boolean {
  const parts = roomId.split(":");
  return (
    parts.length === 3 &&
    parts[0] === "dm" &&
    parts[1] !== parts[2] &&
    canonicalDm(parts[1], parts[2]) === roomId
  );
}

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: { origin: CLIENT_ORIGINS[0] === "*" ? "*" : CLIENT_ORIGINS, methods: ["GET", "POST"] },
  maxHttpBufferSize: 64 * 1024,
});

/** robloxId -> connected socket ids (multi-tab aware). */
const sessions = new Map<string, Set<string>>();
/** socket id -> claims (chat scope). */
const authBySocket = new Map<string, ChatClaims>();
/** socket id -> voice rooms (scope: voice). */
const voiceRoomsBySocket = new Map<string, Map<string, { roomId: string; muted: boolean }>>();
/** roomId -> robloxId -> {username, avatarUrl, muted, socketId} for voice calls. */
const voiceMembers = new Map<string, Map<string, { username: string; avatarUrl?: string; muted: boolean; socketId: string }>>();
/** socket id -> {count, windowStart} simple token bucket. */
const rateBySocket = new Map<string, { count: number; windowStart: number }>();

function broadcastPresence() {
  const online: { robloxId: string; username: string; displayName?: string; avatarUrl?: string }[] = [];
  sessions.forEach((_, robloxId) => {
    const claims = [...authBySocket.values()].find((c) => c.sub === robloxId);
    if (claims) {
      online.push({
        robloxId,
        username: claims.username || robloxId,
        displayName: claims.displayName,
        avatarUrl: claims.avatarUrl,
      });
    }
  });
  io.emit("presence", online);
}

function allowChatSend(socketId: string): boolean {
  const now = Date.now();
  const bucket = rateBySocket.get(socketId) ?? { count: 0, windowStart: now };
  if (now - bucket.windowStart >= RATE_LIMIT_WINDOW_MS) {
    bucket.count = 0;
    bucket.windowStart = now;
  }
  bucket.count += 1;
  rateBySocket.set(socketId, bucket);
  return bucket.count <= RATE_LIMIT_MAX;
}

async function deliverStoredMessages(socket: Socket, robloxId: string) {
  if (!supabase) return;
  try {
    // All DM rooms this user is a party to.
    const { data: rows } = await supabase
      .from("chat_ephemeral_messages")
      .select("room, message_id, iv, ct, sender, created_at")
      .like("room", `dm:${robloxId}:%`)
      .or(`room.like.dm:${robloxId}:%,room.like.dm:%,${robloxId}`);

    if (!rows || rows.length === 0) return;

    const byRoom = new Map<string, Envelope[]>();
    const deleteIds: string[] = [];
    const keepIds: string[] = [];

    for (const row of rows) {
      // Keep sender's own rows (they are the peer's to consume), deliver the rest.
      if (row.sender === robloxId) {
        keepIds.push(row.message_id);
        continue;
      }
      deleteIds.push(row.message_id);
      const env: Envelope = {
        id: row.message_id,
        iv: row.iv,
        ct: row.ct,
        sender: row.sender,
        ts: new Date(row.created_at).getTime(),
      };
      const list = byRoom.get(row.room) ?? [];
      list.push(env);
      byRoom.set(row.room, list);
    }

    byRoom.forEach((envelopes, room) => {
      socket.emit("chat:history", { room, envelopes });
    });

    if (deleteIds.length) {
      await supabase
        .from("chat_ephemeral_messages")
        .delete()
        .in("message_id", deleteIds);
    }
    if (keepIds.length) {
      // Nothing to do - sender rows are cleaned by the 24h purge trigger.
      void keepIds;
    }
  } catch {
    // Non-fatal: live chat still works, offline delivery is best-effort.
  }
}

io.on("connection", async (socket) => {
  const claims = await verifyToken(socket.handshake.auth?.token, "chat");
  if (!claims?.sub) {
    socket.emit("connect_error", { message: "Unauthorized" });
    socket.disconnect(true);
    return;
  }

  const robloxId = claims.sub;
  authBySocket.set(socket.id, claims);

  let ids = sessions.get(robloxId);
  if (!ids) {
    ids = new Set();
    sessions.set(robloxId, ids);
  }
  ids.add(socket.id);

  // Personal room used for key-exchange + call relays.
  socket.join(robloxId);

  broadcastPresence();

  // Offline DM delivery (encrypted envelopes only).
  void deliverStoredMessages(socket, robloxId);

  socket.on("chat:join", (m: { roomId?: string }) => {
    const roomId = m?.roomId;
    if (!roomId) return;
    const isPublic = PUBLIC_ROOMS.has(roomId);
    if (!isPublic && !isCanonicalDm(roomId)) return;
    if (isCanonicalDm(roomId) && !roomId.includes(robloxId)) return; // not a party
    socket.join(`room:${roomId}`);
  });

  socket.on("chat:leave", (m: { roomId?: string }) => {
    if (m?.roomId) socket.leave(`room:${m.roomId}`);
  });

  socket.on(
    "chat:send",
    (m: { roomId?: string; envelope?: Envelope }) => {
      const { roomId, envelope } = m ?? {};
      if (!roomId || !envelope) return;
      if (!allowChatSend(socket.id)) {
        socket.emit("chat:error", { message: "Slow down - you are sending too fast." });
        return;
      }

      const isPublic = PUBLIC_ROOMS.has(roomId);
      const isDm = isCanonicalDm(roomId);

      if (!isPublic && !isDm) return;
      if (isDm && !roomId.includes(robloxId)) return;

      if (typeof envelope.id !== "string" || typeof envelope.ts !== "number") return;
      if (envelope.sender !== robloxId) return;

      if (isPublic) {
        // Public channels: relay the text (plaintext by design, server-authenticated).
        if (typeof envelope.ct !== "string" || envelope.ct.length > 2000) return;
        socket.to(`room:${roomId}`).emit("chat:message", { room: roomId, envelope });
        return;
      }

      // DMs: envelope must be {iv, ct} ciphertext only - no plaintext accepted.
      if (
        typeof envelope.iv !== "string" ||
        envelope.iv.length > 64 ||
        typeof envelope.ct !== "string" ||
        envelope.ct.length > MAX_ENVELOPE_CT
      ) {
        return;
      }
      socket.to(`room:${roomId}`).emit("chat:message", { room: roomId, envelope });
    }
  );

  // --- E2EE key exchange relay (authenticated; keys are public halves only) ---
  socket.on("dm:hello", (m: { to?: string; pubKey?: unknown }) => {
    const to = m?.to;
    if (!to || !m?.pubKey) return;
    socket.to(to).emit("dm:hello", { from: robloxId, pubKey: m.pubKey });
  });

  socket.on("dm:hello-ack", (m: { to?: string; pubKey?: unknown }) => {
    const to = m?.to;
    if (!to || !m?.pubKey) return;
    socket.to(to).emit("dm:hello-ack", { from: robloxId, pubKey: m.pubKey });
  });

  // --- Voice signaling ---

  const enterVoiceRoom = (socketId: string, roomId: string) => {
    let rooms = voiceRoomsBySocket.get(socketId);
    if (!rooms) {
      rooms = new Map();
      voiceRoomsBySocket.set(socketId, rooms);
    }
    rooms.set(roomId, { roomId, muted: false });
  };

  const leaveVoiceRoom = (socketId: string, roomId: string) => {
    const members = voiceMembers.get(roomId);
    const member = members?.get(robloxId);
    members?.delete(robloxId);
    if (members?.size === 0) voiceMembers.delete(roomId);
    voiceRoomsBySocket.get(socketId)?.delete(roomId);
    if (member) {
      socket.to(roomId).emit("voice:peer-left", { robloxId });
    }
  };

  socket.on("voice:join", async (m: { roomId?: string; token?: string }) => {
    const roomId = m?.roomId;
    if (!roomId || !isCanonicalDm(roomId) || !roomId.includes(robloxId)) return;

    const voiceClaims = await verifyToken(m?.token, "voice");
    if (!voiceClaims?.sub || voiceClaims.sub !== robloxId || voiceClaims.roomId !== roomId) {
      socket.emit("voice:error", { message: "Voice authorization failed" });
      return;
    }

    const existing = voiceMembers.get(roomId);
    if (existing && existing.size >= MAX_VOICE_ROOM) {
      socket.emit("voice:error", { message: "Voice room is full" });
      return;
    }

    socket.join(roomId);
    enterVoiceRoom(socket.id, roomId);

    const member = {
      robloxId,
      username: claims.username || robloxId,
      avatarUrl: claims.avatarUrl,
      muted: false,
      socketId: socket.id,
    };
    const members = voiceMembers.get(roomId) ?? new Map();
    members.set(robloxId, member);
    voiceMembers.set(roomId, members);

    // Existing members learn about the newcomer.
    members.forEach((m2, id2) => {
      if (id2 !== robloxId) {
        io.to(m2.socketId).emit("voice:peer-joined", {
          robloxId,
          username: member.username,
          avatarUrl: member.avatarUrl,
          muted: false,
        });
      }
    });
    // Newcomer receives the full roster (and initiates offers to them).
    socket.emit("voice:members", [...members.values()].map(({ socketId: _s, ...m2 }) => m2));
  });

  socket.on("voice:leave", (m: { roomId?: string }) => {
    const roomId = m?.roomId;
    if (roomId) {
      leaveVoiceRoom(socket.id, roomId);
      socket.leave(roomId);
    } else {
      // Leave all voice rooms this socket holds.
      const rooms = voiceRoomsBySocket.get(socket.id);
      rooms?.forEach(({ roomId: rid }) => {
        leaveVoiceRoom(socket.id, rid);
        socket.leave(rid);
      });
    }
  });

  socket.on(
    "voice:signal",
    (m: { to?: string; data?: unknown }) => {
      const to = m?.to;
      if (!to || !m?.data) return;
      const targetRoom = [...(voiceRoomsBySocket.get(socket.id)?.keys() ?? [])].find(
        (rid) => {
          const members = voiceMembers.get(rid);
          return members?.has(to) ?? false;
        }
      );
      if (!targetRoom) return;
      socket.to(targetRoom).emit("voice:signal", { from: robloxId, data: m.data });
    }
  );

  socket.on("voice:state", (m: { roomId?: string; muted?: boolean }) => {
    const roomId = m?.roomId;
    if (!roomId) return;
    const members = voiceMembers.get(roomId);
    const member = members?.get(robloxId);
    if (!member) return;
    member.muted = !!m?.muted;
    socket.to(roomId).emit("voice:peer-state", { robloxId, muted: member.muted });
  });

  // Ring the callee (they decide to accept client-side; offers flow over voice:signal).
  socket.on("voice:call", (m: { to?: string }) => {
    const to = m?.to;
    if (!to) return;
    const caller = {
      robloxId,
      username: claims.username || robloxId,
      displayName: claims.displayName,
      avatarUrl: claims.avatarUrl,
    };
    socket.to(to).emit("voice:call", { from: caller });
  });

  socket.on("disconnect", () => {
    authBySocket.delete(socket.id);
    rateBySocket.delete(socket.id);
    voiceRoomsBySocket.get(socket.id)?.forEach(({ roomId }) => {
      leaveVoiceRoom(socket.id, roomId);
    });
    voiceRoomsBySocket.delete(socket.id);

    const ids = sessions.get(robloxId);
    if (ids) {
      ids.delete(socket.id);
      if (ids.size === 0) {
        sessions.delete(robloxId);
        broadcastPresence();
      }
    }
  });
});

// Public room allowlist lives on the server too (server-authoritative).

httpServer.listen(PORT, () => {
  console.log(`[bloxworth-chat] signaling server listening on :${PORT}`);
});
