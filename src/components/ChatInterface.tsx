"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Socket } from "socket.io-client";
import type { ChatEnvelope, ChatMessage, ChatRoom, ChatUser } from "@/lib/chat/types";
import { ChatCrypto, randomId } from "@/lib/encryption";

/**
 * Chat pane for one room.
 * - Public channels: server-authenticated plaintext relay.
 * - DMs: AES-GCM 256 encrypted client-to-client. Keys are exchanged via
 *   dm:hello / dm:hello-ack over the authenticated socket; the server only
 *   ever sees {iv, ct} envelopes. Every DM is also written to the offline
 *   store (/api/chat/send); the signaling server deletes it after delivery.
 */

interface ChatInterfaceProps {
  user: ChatUser;
  socket: Socket;
  room: ChatRoom;
  peerOnline: boolean;
  onOpenVoice: (peer: ChatUser) => void;
}

const MAX_LEN = 1000;

export default function ChatInterface({ user, socket, room, peerOnline, onOpenVoice }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [typingKey, setTypingKey] = useState(false);
  const [pendingKeyPeer, setPendingKeyPeer] = useState<string | null>(null);
  const [incomingCall, setIncomingCall] = useState<{ from: ChatUser } | null>(null);

  const cryptoRef = useRef<ChatCrypto | null>(null);
  const roomRef = useRef<ChatRoom>(room);
  const seenRef = useRef(new Set<string>());
  const listRef = useRef<HTMLDivElement | null>(null);
  const roomId = room.id;
  const isDm = room.type === "dm";

  useEffect(() => {
    roomRef.current = room;
    seenRef.current.clear();
    if (!cryptoRef.current || cryptoRef.current.myId !== user.robloxId) {
      cryptoRef.current = new ChatCrypto(user.robloxId);
    }

    socket.emit("chat:join", { roomId: room.id });
    socket.emit("chat:history", { roomId: room.id });

    if (isDm && room.peer) {
      cryptoRef.current.ensureIdentity().then(async () => {
        setPendingKeyPeer(room.peer?.robloxId ?? null);
        const pubKey = await cryptoRef.current!.getPublicJwk();
        socket.emit("dm:hello", { to: room.peer!.robloxId, pubKey });
      });
    }

    return () => {
      socket.emit("chat:leave", { roomId: room.id });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId, user.robloxId]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const appendMessage = useCallback((msg: ChatMessage) => {
    if (seenRef.current.has(msg.id)) return;
    seenRef.current.add(msg.id);
    if (seenRef.current.size > 300) {
      const oldest = seenRef.current.values().next().value;
      if (oldest !== undefined) seenRef.current.delete(oldest);
    }
    setMessages((prev) => [...prev.slice(-199), msg]);
  }, []);

  const decryptEnvelope = useCallback(
    async (envelope: ChatEnvelope, fromId: string): Promise<ChatMessage | null> => {
      const crypto = cryptoRef.current;
      if (!crypto || !roomRef.current.peer) return null;
      try {
        const key = await crypto.conversationKey(fromId, roomRef.current.id);
        const plain = await crypto.decrypt(key, envelope.iv, envelope.ct);
        return {
          id: envelope.id,
          sender: envelope.sender,
          senderName: roomRef.current.peer.username,
          avatarUrl: roomRef.current.peer.avatarUrl,
          ts: plain.ts || envelope.ts,
          text: plain.text,
          fromStore: true,
        };
      } catch {
        return null;
      }
    },
    []
  );

  useEffect(() => {
    const onMessage = (m: { room: string; envelope: ChatEnvelope }) => {
      if (m.room !== roomRef.current.id) return;
      const room = roomRef.current;
      if (room.type === "dm" && room.peer) {
        if (m.envelope.sender === user.robloxId) return;
        if (m.envelope.sender !== room.peer.robloxId) return;
        decryptEnvelope(m.envelope, m.envelope.sender).then((msg) => msg && appendMessage(msg));
      } else {
        appendMessage({
          id: m.envelope.id,
          sender: m.envelope.sender,
          senderName: m.envelope.sender,
          avatarUrl: undefined,
          ts: m.envelope.ts,
          text: m.envelope.ct,
        });
      }
    };

    const onHello = (m: { from: string; pubKey: Parameters<ChatCrypto["setPeerPublicJwk"]>[1] }) => {
      const room = roomRef.current;
      if (room.type !== "dm" || room.peer?.robloxId !== m.from) return;
      cryptoRef.current?.setPeerPublicJwk(m.from, m.pubKey);
      cryptoRef.current?.ensureIdentity().then(async () => {
        const pubKey = await cryptoRef.current!.getPublicJwk();
        socket.emit("dm:hello-ack", { to: m.from, pubKey });
      });
      setTypingKey(true);
    };

    const onHelloAck = (
      m: { from: string; pubKey: Parameters<ChatCrypto["setPeerPublicJwk"]>[1] }
    ) => {
      const room = roomRef.current;
      if (room.type !== "dm" || room.peer?.robloxId !== m.from) return;
      cryptoRef.current?.setPeerPublicJwk(m.from, m.pubKey);
      setPendingKeyPeer(null);
      setTypingKey(false);
    };

    const onHistory = (m: { room: string; envelopes: ChatEnvelope[] }) => {
      if (m.room !== roomRef.current.id) return;
      const room = roomRef.current;
      if (room.type === "dm" && room.peer) {
        m.envelopes
          .filter((e) => e.sender !== user.robloxId && e.sender === room.peer!.robloxId)
          .forEach((e) => decryptEnvelope(e, e.sender).then((msg) => msg && appendMessage(msg)));
      }
    };

    const onIncomingCall = (m: { from: ChatUser }) => {
      const room = roomRef.current;
      if (room.type === "dm" && room.peer?.robloxId === m.from.robloxId) {
        setIncomingCall({ from: m.from });
      }
    };

    socket.on("chat:message", onMessage);
    socket.on("dm:hello", onHello);
    socket.on("dm:hello-ack", onHelloAck);
    socket.on("chat:history", onHistory);
    socket.on("voice:call", onIncomingCall);

    return () => {
      socket.off("chat:message", onMessage);
      socket.off("dm:hello", onHello);
      socket.off("dm:hello-ack", onHelloAck);
      socket.off("chat:history", onHistory);
      socket.off("voice:call", onIncomingCall);
    };
  }, [socket, user.robloxId, appendMessage, decryptEnvelope]);

  const sendMessage = async () => {
    const text = draft.trim();
    if (!text || text.length > MAX_LEN) return;
    setDraft("");

    const id = randomId();
    const ts = Date.now();

    if (room.type === "dm" && room.peer) {
      const crypto = cryptoRef.current;
      if (!crypto) return;
      try {
        const key = await crypto.conversationKey(room.peer.robloxId, room.id);
        const { iv, ct } = await crypto.encrypt(key, text, user.robloxId, ts);
        const envelope: ChatEnvelope = { v: 1, id, iv, ct, sender: user.robloxId, ts };
        socket.emit("chat:send", { roomId: room.id, envelope });
        fetch("/api/chat/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ room: room.id, envelope }),
        }).catch(() => {});
        appendMessage({
          id,
          sender: user.robloxId,
          senderName: user.displayName || user.username,
          avatarUrl: user.avatarUrl,
          ts,
          text,
        });
      } catch {
        setPendingKeyPeer(room.peer.robloxId);
      }
    } else {
      const envelope: ChatEnvelope = {
        v: 1,
        id,
        iv: "",
        ct: text,
        sender: user.robloxId,
        ts,
      };
      socket.emit("chat:send", { roomId: room.id, envelope });
      appendMessage({
        id,
        sender: user.robloxId,
        senderName: user.displayName || user.username,
        avatarUrl: user.avatarUrl,
        ts,
        text,
      });
    }
  };

  const time = (ts: number) =>
    new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const keyPending = isDm && (pendingKeyPeer !== null || typingKey);

  return (
    <div className="flex flex-col h-full min-h-0 glass-card rounded-3xl overflow-hidden">
      {/* header */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/5 bg-surface/40">
        <div className="flex items-center gap-3 min-w-0">
          {isDm && room.peer && (
            <img
              src={room.peer.avatarUrl || "/levithan.jpg"}
              alt=""
              className="w-9 h-9 rounded-full ring-1 ring-white/10"
            />
          )}
          <div className="min-w-0">
            <p className="text-sm font-semibold text-on-surface truncate">
              {isDm ? room.peer?.displayName || room.peer?.username : `# ${room.label}`}
            </p>
            {isDm && room.peer && (
              <p className="text-[11px] flex items-center gap-1.5 text-on-surface-variant">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${peerOnline ? "bg-status-success" : "bg-surface-container"}`}
                />
                {peerOnline ? "online" : "offline"}
                {keyPending && <span className="text-accent-gold">· establishing E2EE key…</span>}
              </p>
            )}
          </div>
        </div>
        {isDm && room.peer && (
          <button
            onClick={() => onOpenVoice(room.peer!)}
            className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-primary-container text-background transition-transform active:scale-95 shadow-[0_0_12px_-3px_rgba(0,242,254,0.5)]"
          >
            <span className="material-symbols-outlined text-[16px]">call</span>
            Voice
          </button>
        )}
      </div>

      {/* messages */}
      <div ref={listRef} className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-3">
        {isDm && !keyPending && (
          <p className="text-[10px] text-center text-on-surface-variant/70 bg-surface-container/50 rounded-full py-1 px-3 mx-auto w-fit">
            End-to-end encrypted · only {room.peer?.username} can read these messages
          </p>
        )}
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center gap-2 text-center">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant opacity-30">
              {isDm ? "lock" : "forum"}
            </span>
            <p className="text-sm text-on-surface-variant">
              {isDm ? "Say hi to start the conversation." : "No messages yet. Be the first!"}
            </p>
            {isDm && keyPending && (
              <p className="text-xs text-accent-gold animate-pulse">
                Establishing end-to-end encryption key…
              </p>
            )}
          </div>
        )}
        {messages.map((m) => {
          const mine = m.sender === user.robloxId;
          return (
            <div key={m.id} className={`flex gap-2.5 ${mine ? "flex-row-reverse" : ""}`}>
              <img
                src={m.avatarUrl || "/levithan.jpg"}
                alt=""
                className="w-7 h-7 rounded-full shrink-0 ring-1 ring-white/10 mt-0.5"
              />
              <div className={`max-w-[75%] ${mine ? "items-end" : "items-start"} flex flex-col`}>
                {!mine && (
                  <p className="text-[10px] text-on-surface-variant mb-1 ml-1">{m.senderName}</p>
                )}
                <div
                  className={`px-3.5 py-2 rounded-2xl text-sm leading-relaxed break-words ${
                    mine
                      ? "bg-primary-container text-background rounded-tr-sm"
                      : "bg-surface-container border border-white/5 text-on-surface rounded-tl-sm"
                  }`}
                >
                  {m.text}
                </div>
                <p className="text-[9px] text-on-surface-variant/60 mt-1 mx-1 flex gap-1 items-center">
                  {time(m.ts)}
                  {m.fromStore && (
                    <span className="material-symbols-outlined text-[10px]" title="delivered from offline store">
                      cloud_done
                    </span>
                  )}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* input */}
      <div className="px-4 py-3 border-t border-white/5 bg-surface/40">
        <div className="flex items-end gap-2">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value.slice(0, MAX_LEN))}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            rows={1}
            placeholder={
              isDm && keyPending
                ? "Encryption key is being established…"
                : "Message… (Enter to send)"
            }
            disabled={isDm && keyPending}
            className="flex-1 resize-none bg-surface-container/70 border border-white/5 rounded-2xl px-4 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary-container/50 transition-colors disabled:opacity-50"
          />
          <button
            onClick={sendMessage}
            disabled={!draft.trim() || (isDm && keyPending)}
            className="w-10 h-10 shrink-0 rounded-full bg-primary-container text-background flex items-center justify-center transition-all active:scale-95 disabled:opacity-40 disabled:pointer-events-none shadow-[0_0_12px_-3px_rgba(0,242,254,0.5)]"
            aria-label="Send"
          >
            <span className="material-symbols-outlined text-[20px]">send</span>
          </button>
        </div>
        <div className="flex items-center justify-between mt-1.5 px-1">
          <p className="text-[10px] text-on-surface-variant/70">
            {isDm
              ? "Encrypted end-to-end · never stored in plaintext"
              : "Public room · messages are visible to everyone"}
          </p>
          <p className={`text-[10px] ${draft.length >= MAX_LEN ? "text-status-error" : "text-on-surface-variant/60"}`}>
            {draft.length}/{MAX_LEN}
          </p>
        </div>
      </div>

      {/* incoming call banner */}
      {incomingCall && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 glass-card rounded-2xl px-5 py-4 flex items-center gap-4 shadow-2xl animate-sheet-up w-[92%] max-w-sm">
          <img
            src={incomingCall.from.avatarUrl || "/levithan.jpg"}
            alt=""
            className="w-10 h-10 rounded-full ring-2 ring-primary-container/40"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-on-surface truncate">
              {incomingCall.from.displayName || incomingCall.from.username}
            </p>
            <p className="text-xs text-on-surface-variant">is calling you…</p>
          </div>
          <button
            onClick={() => setIncomingCall(null)}
            className="w-10 h-10 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center"
            aria-label="Decline"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
          <button
            onClick={() => {
              setIncomingCall(null);
              onOpenVoice(incomingCall.from);
            }}
            className="w-10 h-10 rounded-full bg-status-success text-white flex items-center justify-center"
            aria-label="Accept call"
          >
            <span className="material-symbols-outlined">call</span>
          </button>
        </div>
      )}
    </div>
  );
}
