"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Socket } from "socket.io-client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatInterface from "@/components/ChatInterface";
import VoiceCall from "@/components/VoiceCall";
import { useAuth } from "@/context/AuthContext";
import { CHANNELS, type ChatRoom, type ChatUser } from "@/lib/chat/types";
import { CHAT_SERVER_URL, connectChatSocket, disconnectChatSocket } from "@/lib/chat/socket";

/**
 * /chat — public channels + E2EE private DMs + voice calling.
 * The UI lives here (Vercel); signaling lives on the standalone
 * Socket.IO server (see /server) with TURN relay on your COTURN VPS.
 */

type View = "channels" | "people";

export default function ChatPage() {
  const { user, login, isAuthenticated, loading } = useAuth();
  const [activeRoom, setActiveRoom] = useState<ChatRoom>(() => ({
    id: "general-trading",
    type: "channel",
    label: "general-trading",
  }));
  const [view, setView] = useState<View>("channels");
  const [socket, setSocket] = useState<Socket | null>(null);
  const [onlineUsers, setOnlineUsers] = useState<ChatUser[]>([]);
  const [chatServerDown, setChatServerDown] = useState(() => !CHAT_SERVER_URL);
  const [voiceCall, setVoiceCall] = useState<{ roomId: string; peer: ChatUser } | null>(null);

  useEffect(() => {
    if (!isAuthenticated || !user) return;
    let cancelled = false;
    connectChatSocket()
      .then((s) => {
        if (!cancelled) setSocket(s);
      })
      .catch(() => {
        if (!cancelled) setChatServerDown(true);
      });
    return () => {
      cancelled = true;
      disconnectChatSocket();
    };
  }, [isAuthenticated, user]);

  const presenceHandler = useCallback(
    (members: ChatUser[]) => {
      setOnlineUsers((prev) => {
        const byId = new Map(prev.map((u) => [u.robloxId, u]));
        members.forEach((m) => byId.set(m.robloxId, m));
        const list = [...byId.values()];
        return list.filter((u) => u.robloxId !== user?.robloxId);
      });
    },
    [user?.robloxId]
  );

  useEffect(() => {
    if (!socket) return;
    const s = socket as Socket;
    s.on("presence", presenceHandler);
    return () => {
      s.off("presence", presenceHandler);
    };
  }, [socket, presenceHandler]);

  const openDm = useCallback(
    (peer: ChatUser) => {
      const me = user!.robloxId;
      const a = me < peer.robloxId ? me : peer.robloxId;
      const b = me < peer.robloxId ? peer.robloxId : me;
      setActiveRoom({ id: `dm:${a}:${b}`, type: "dm", peer });
      setView("people");
    },
    [user]
  );

  const openChannel = useCallback(
    (label: string) => {
      setActiveRoom({ id: label, type: "channel", label });
      setView("channels");
    },
    []
  );

  const peerOnline = useMemo(
    () =>
      activeRoom.type === "dm" &&
      !!activeRoom.peer &&
      onlineUsers.some((u) => u.robloxId === activeRoom.peer!.robloxId),
    [activeRoom, onlineUsers]
  );

  if (loading) {
    return (
      <main className="min-h-screen bg-background flex flex-col heavenly-bg">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-sm text-on-surface-variant">Loading chat…</p>
        </div>
        <Footer />
      </main>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <main className="min-h-screen bg-background flex flex-col heavenly-bg">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6">
          <span className="material-symbols-outlined text-6xl text-on-surface-variant opacity-40">
            forum
          </span>
          <h1 className="text-2xl font-bold text-on-surface text-glow">Sign in with Roblox</h1>
          <p className="text-on-surface-variant text-sm max-w-md text-center">
            Chat with traders, form private E2E-encrypted conversations, and voice call your
            Blox Fruits squad.
          </p>
          <button
            onClick={login}
            className="btn-shine relative overflow-hidden px-6 py-2.5 rounded-lg bg-gradient-to-r from-primary-container via-primary to-accent-gold text-background text-sm font-semibold shadow-[0_0_20px_rgba(0,242,254,0.25)] hover:shadow-[0_0_30px_rgba(0,242,254,0.4)] transition-all"
          >
            Sign in with Roblox
          </button>
        </div>
        <Footer />
      </main>
    );
  }

  const me: ChatUser = {
    robloxId: user.robloxId,
    username: user.username,
    displayName: user.displayName,
    avatarUrl: user.avatarUrl,
    hasVerifiedBadge: user.hasVerifiedBadge,
  };

  return (
    <main className="min-h-screen bg-background text-on-surface heavenly-bg overflow-x-hidden relative">
      <Navbar />

      <section className="max-w-6xl mx-auto px-4 py-6 lg:py-10">
        <div className="flex items-center gap-3 mb-6">
          <span className="material-symbols-outlined text-4xl text-primary-container">forum</span>
          <div>
            <h1 className="text-2xl font-bold text-on-surface text-glow">Bloxworth Chat</h1>
            <p className="text-sm text-on-surface-variant">
              Public trading rooms · private end-to-end encrypted DMs · voice calls
            </p>
          </div>
        </div>

        {chatServerDown && (
          <div className="mb-4 text-xs text-status-error bg-status-error/10 border border-status-error/25 rounded-xl px-4 py-3">
            Chat server is not reachable. Set <code className="font-mono">NEXT_PUBLIC_CHAT_SERVER_URL</code> and make
            sure the Socket.IO server is running.
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-4 h-[calc(100dvh-220px)] min-h-[480px]">
          {/* sidebar */}
          <aside className="hidden md:flex flex-col gap-4 min-h-0">
            <div className="glass-card rounded-3xl p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant mb-3 px-1">
                Public Channels
              </p>
              <div className="space-y-1">
                {CHANNELS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => openChannel(c.id)}
                    className={`w-full text-left px-3 py-2 rounded-2xl transition-colors ${
                      activeRoom.type === "channel" && activeRoom.id === c.id
                        ? "bg-primary-container/15 text-primary-container"
                        : "hover:bg-surface-container text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    <p className="text-sm font-medium flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px]">tag</span>
                      {c.label}
                    </p>
                    <p className="text-[10px] mt-0.5 opacity-70">{c.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-3xl p-4 flex-1 overflow-y-auto no-scrollbar">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant mb-3 px-1">
                Online — Direct Messages
              </p>
              {onlineUsers.length === 0 && (
                <p className="text-xs text-on-surface-variant/70 px-1">
                  {socket ? "No one is online right now." : "Connecting to chat server…"}
                </p>
              )}
              <div className="space-y-1">
                {onlineUsers.map((u) => (
                  <button
                    key={u.robloxId}
                    onClick={() => openDm(u)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-2xl transition-colors ${
                      activeRoom.type === "dm" && activeRoom.peer?.robloxId === u.robloxId
                        ? "bg-secondary-container/15 text-secondary-container"
                        : "hover:bg-surface-container text-on-surface"
                    }`}
                  >
                    <span className="relative">
                      <img
                        src={u.avatarUrl || "/levithan.jpg"}
                        alt=""
                        className="w-8 h-8 rounded-full ring-1 ring-white/10"
                      />
                      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-status-success ring-2 ring-background" />
                    </span>
                    <span className="text-sm font-medium truncate">
                      {u.displayName || u.username}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* mobile tabs */}
          <div className="md:hidden flex gap-2 mb-3">
            <button
              onClick={() => setView("channels")}
              className={`flex-1 text-sm font-semibold py-2 rounded-full transition-colors ${
                view === "channels"
                  ? "bg-primary-container text-background"
                  : "bg-surface-container text-on-surface-variant"
              }`}
            >
              Channels
            </button>
            <button
              onClick={() => setView("people")}
              className={`flex-1 text-sm font-semibold py-2 rounded-full transition-colors ${
                view === "people"
                  ? "bg-secondary-container text-background"
                  : "bg-surface-container text-on-surface-variant"
              }`}
            >
              Online · {onlineUsers.length}
            </button>
          </div>

          {/* mobile people list */}
          <div className="md:hidden min-h-0">
            {view === "people" && (
              <div className="glass-card rounded-3xl p-3 space-y-1 max-h-72 overflow-y-auto no-scrollbar">
                {onlineUsers.length === 0 && (
                  <p className="text-xs text-on-surface-variant/70 p-3">
                    {socket ? "No one is online right now." : "Connecting to chat server…"}
                  </p>
                )}
                {onlineUsers.map((u) => (
                  <button
                    key={u.robloxId}
                    onClick={() => openDm(u)}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-2xl hover:bg-surface-container transition-colors"
                  >
                    <span className="relative">
                      <img
                        src={u.avatarUrl || "/levithan.jpg"}
                        alt=""
                        className="w-8 h-8 rounded-full ring-1 ring-white/10"
                      />
                      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-status-success ring-2 ring-background" />
                    </span>
                    <span className="text-sm font-medium truncate">
                      {u.displayName || u.username}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* chat pane */}
          <div className="min-h-0 h-full">
            {socket ? (
              <ChatInterface
                key={activeRoom.id}
                user={me}
                socket={socket}
                room={activeRoom}
                peerOnline={peerOnline}
                onOpenVoice={(peer) => {
                  const meId = user.robloxId;
                  const a = meId < peer.robloxId ? meId : peer.robloxId;
                  const b = meId < peer.robloxId ? peer.robloxId : meId;
                  setVoiceCall({ roomId: `dm:${a}:${b}`, peer });
                }}
              />
            ) : (
              <div className="h-full glass-card rounded-3xl flex flex-col items-center justify-center gap-3 text-center px-6">
                <span className="material-symbols-outlined text-5xl text-on-surface-variant opacity-40 animate-pulse">
                  wifi_tethering
                </span>
                <p className="text-sm text-on-surface-variant">
                  {chatServerDown
                    ? "Chat server is not reachable."
                    : "Connecting to chat server…"}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {voiceCall && socket && (
        <VoiceCall
          user={me}
          socket={socket}
          roomId={voiceCall.roomId}
          peer={voiceCall.peer}
          onClose={() => setVoiceCall(null)}
        />
      )}

      <Footer />
    </main>
  );
}
