"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Socket } from "socket.io-client";
import type { ChatUser, VoiceMember, VoiceSignalData } from "@/lib/chat/types";

/**
 * 1-on-1 WebRTC voice call (E2EE via DTLS-SRTP built into WebRTC).
 * Signaling flows over the authenticated Socket.IO connection:
 *   join -> voice:join (server verifies voice JWT + room membership)
 *   offer/answer/ICE -> voice:signal (relayed by server, never recorded)
 *   Media packets go peer-to-peer (TURN relay if NAT traversal fails).
 * Mesh rule: the joiner initiates offers; existing members only answer,
 * which avoids offer glare except in the rare simultaneous-join case
 * (handled by rolling back a local pending offer).
 */

interface VoiceCallProps {
  user: ChatUser;
  socket: Socket;
  roomId: string;
  peer: ChatUser;
  onClose: () => void;
}

export default function VoiceCall({ user, socket, roomId, peer, onClose }: VoiceCallProps) {
  const [members, setMembers] = useState<VoiceMember[]>([]);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [connecting, setConnecting] = useState(true);

  const localStreamRef = useRef<MediaStream | null>(null);
  const pcsRef = useRef(new Map<string, RTCPeerConnection>());
  const remoteAudioRef = useRef(new Map<string, HTMLAudioElement>());
  const audioHostRef = useRef<HTMLDivElement | null>(null);
  const memberIdsRef = useRef<Set<string>>(new Set([user.robloxId]));

  const closePeer = useCallback((peerId: string) => {
    const pc = pcsRef.current.get(peerId);
    if (pc) {
      pc.ontrack = null;
      pc.onicecandidate = null;
      pc.close();
      pcsRef.current.delete(peerId);
    }
    remoteAudioRef.current.get(peerId)?.remove();
    remoteAudioRef.current.delete(peerId);
    memberIdsRef.current.delete(peerId);
    setMembers((prev) => prev.filter((m) => m.robloxId !== peerId));
  }, []);

  const ensurePc = useCallback(
    async (peerId: string, turnConfig: RTCConfiguration): Promise<RTCPeerConnection | null> => {
      const existing = pcsRef.current.get(peerId);
      if (existing) return existing;

      const pc = new RTCPeerConnection(turnConfig);
      pcsRef.current.set(peerId, pc);

      localStreamRef.current?.getTracks().forEach((track) => {
        if (localStreamRef.current) pc.addTrack(track, localStreamRef.current);
      });

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit("voice:signal", {
            to: peerId,
            data: { type: "ice", candidate: event.candidate.toJSON() },
          });
        }
      };

      pc.ontrack = (event) => {
        let audio = remoteAudioRef.current.get(peerId);
        if (!audio) {
          audio = document.createElement("audio");
          audio.autoplay = true;
          audio.setAttribute("playsinline", "");
          audio.srcObject = event.streams[0];
          audioHostRef.current?.appendChild(audio);
          remoteAudioRef.current.set(peerId, audio);
        }
        audio.play().catch(() => {});
      };

      pc.onconnectionstatechange = () => {
        if (["failed", "disconnected", "closed"].includes(pc.connectionState)) {
          closePeer(peerId);
        }
      };

      return pc;
    },
    [socket, closePeer]
  );

  const initiateOffer = useCallback(
    async (peerId: string) => {
      const pc = pcsRef.current.get(peerId);
      if (!pc || pc.signalingState === "have-local-offer") return;
      try {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        socket.emit("voice:signal", {
          to: peerId,
          data: { type: "offer", sdp: pc.localDescription?.sdp },
        });
      } catch {
        closePeer(peerId);
      }
    },
    [socket, closePeer]
  );

  const handleSignal = useCallback(
    async (fromId: string, data: VoiceSignalData, turnConfig: RTCConfiguration) => {
      const pc = await ensurePc(fromId, turnConfig);
      if (!pc) return;
      try {
        if (data.type === "offer") {
          if (pc.signalingState === "have-local-offer") {
            await pc.setLocalDescription({ type: "rollback" });
          }
          await pc.setRemoteDescription({ type: "offer", sdp: data.sdp });
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          socket.emit("voice:signal", {
            to: fromId,
            data: { type: "answer", sdp: pc.localDescription?.sdp },
          });
        } else if (data.type === "answer") {
          await pc.setRemoteDescription({ type: "answer", sdp: data.sdp });
        } else if (data.type === "ice" && data.candidate) {
          await pc.addIceCandidate(data.candidate);
        }
      } catch {
        closePeer(fromId);
      }
    },
    [socket, ensurePc, closePeer]
  );

  useEffect(() => {
    let cancelled = false;
    let turnConfig: RTCConfiguration = { iceServers: [] };

    async function init() {
      try {
        const res = await fetch(`/api/voice/token?roomId=${encodeURIComponent(roomId)}`, {
          credentials: "include",
        });
        if (!res.ok) throw new Error("Voice authorization failed");
        const data = (await res.json()) as {
          voiceToken: string;
          turn?: { urls: string[]; username: string; credential: string };
        };
        if (data.turn) {
          turnConfig = {
            iceServers: [
              { urls: data.turn.urls, username: data.turn.username, credential: data.turn.credential },
            ],
          };
        }

        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        localStreamRef.current = stream;
        setConnecting(false);

        socket.emit("voice:join", { roomId, token: data.voiceToken });
      } catch (err) {
        setError(
          err instanceof Error && err.name === "NotAllowedError"
            ? "Microphone permission denied. Allow the mic in your browser and try again."
            : "Could not start the call."
        );
        setConnecting(false);
      }
    }

    init();

    const onMembers = (list: VoiceMember[]) => {
      setMembers(list.filter((m) => m.robloxId !== user.robloxId));
      list.forEach((m) => memberIdsRef.current.add(m.robloxId));
    };
    const onPeerJoined = (m: VoiceMember) => {
      if (m.robloxId === user.robloxId) return;
      memberIdsRef.current.add(m.robloxId);
      setMembers((prev) => (prev.some((x) => x.robloxId === m.robloxId) ? prev : [...prev, m]));
      // Joiner initiates offers; we only answer.
    };
    const onPeerLeft = (m: { robloxId: string }) => closePeer(m.robloxId);
    const onSignal = (m: { from: string; data: VoiceSignalData }) => {
      if (m.from === user.robloxId) return;
      handleSignal(m.from, m.data, turnConfig);
    };
    const onPeerState = (m: { robloxId: string; muted: boolean }) => {
      setMembers((prev) =>
        prev.map((x) => (x.robloxId === m.robloxId ? { ...x, muted: m.muted } : x))
      );
    };

    socket.on("voice:members", onMembers);
    socket.on("voice:peer-joined", onPeerJoined);
    socket.on("voice:peer-left", onPeerLeft);
    socket.on("voice:signal", onSignal);
    socket.on("voice:peer-state", onPeerState);

    return () => {
      cancelled = true;
      socket.off("voice:members", onMembers);
      socket.off("voice:peer-joined", onPeerJoined);
      socket.off("voice:peer-left", onPeerLeft);
      socket.off("voice:signal", onSignal);
      socket.off("voice:peer-state", onPeerState);
      const pcs = pcsRef.current;
      const remoteAudios = remoteAudioRef.current;
      localStreamRef.current?.getTracks().forEach((t) => t.stop());
      pcs.forEach((pc) => pc.close());
      pcs.clear();
      remoteAudios.forEach((a) => a.remove());
      remoteAudios.clear();
      socket.emit("voice:leave", { roomId });
    };
  }, [socket, roomId, user.robloxId, closePeer, handleSignal]);

  // Joiner initiates offers to everyone already in the room.
  useEffect(() => {
    if (connecting) return;
    members.forEach((m) => {
      if (m.robloxId !== user.robloxId && !pcsRef.current.has(m.robloxId)) {
        (async () => {
          const res = await fetch(`/api/voice/token?roomId=${encodeURIComponent(roomId)}`, {
            credentials: "include",
          });
          const data = (await res.json()) as { turn?: { urls: string[]; username: string; credential: string } };
          const turnConfig: RTCConfiguration = data.turn
            ? {
                iceServers: [
                  { urls: data.turn.urls, username: data.turn.username, credential: data.turn.credential },
                ],
              }
            : { iceServers: [] };
          const pc = await ensurePc(m.robloxId, turnConfig);
          if (pc) await initiateOffer(m.robloxId);
        })();
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [connecting, members, user.robloxId]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    localStreamRef.current?.getAudioTracks().forEach((t) => (t.enabled = !next));
    socket.emit("voice:state", { roomId, muted: next });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4">
      <div className="w-full max-w-sm glass-card rounded-3xl p-6 text-center space-y-5 animate-sheet-up">
        <div className="flex items-center justify-between">
          <button
            onClick={onClose}
            aria-label="Close call"
            className="material-symbols-outlined text-on-surface-variant hover:text-on-surface transition-colors"
          >
            close
          </button>
          <span className="flex items-center gap-2 text-xs font-semibold text-status-success">
            <span className="w-2 h-2 rounded-full bg-status-success animate-pulse" />
            {connecting ? "Connecting..." : "Encrypted"}
          </span>
        </div>

        <img
          src={peer.avatarUrl || "/levithan.jpg"}
          alt={peer.username}
          className="w-24 h-24 rounded-full mx-auto ring-4 ring-primary-container/30 shadow-[0_0_30px_-5px_rgba(0,242,254,0.4)]"
        />
        <div>
          <p className="font-bold text-on-surface text-lg">{peer.displayName || peer.username}</p>
          <p className="text-sm text-on-surface-variant">@{peer.username}</p>
        </div>

        {members.length > 0 && (
          <div className="flex justify-center gap-2 flex-wrap">
            {members.map((m) => (
              <span
                key={m.robloxId}
                className="flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-surface-container border border-white/5 text-on-surface-variant"
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    m.muted ? "bg-status-error" : "bg-status-success"
                  }`}
                />
                {m.username}
              </span>
            ))}
          </div>
        )}

        {error && (
          <p className="text-xs text-status-error bg-status-error/10 border border-status-error/25 rounded-xl px-3 py-2">
            {error}
          </p>
        )}

        <div className="flex items-center justify-center gap-4 pt-2">
          <button
            onClick={toggleMute}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all active:scale-95 ${
              muted
                ? "bg-status-error text-white"
                : "bg-surface-container text-on-surface hover:bg-surface"
            }`}
            aria-label={muted ? "Unmute" : "Mute"}
          >
            <span className="material-symbols-outlined text-2xl">
              {muted ? "mic_off" : "mic"}
            </span>
          </button>
          <button
            onClick={onClose}
            className="w-14 h-14 rounded-full bg-status-error text-white flex items-center justify-center transition-all active:scale-95 shadow-[0_0_20px_-4px_rgba(255,77,79,0.6)]"
            aria-label="End call"
          >
            <span className="material-symbols-outlined text-2xl">call_end</span>
          </button>
        </div>

        <p className="text-[10px] text-on-surface-variant/70">
          E2E encrypted via DTLS-SRTP. Calls are never recorded or stored.
        </p>

        <div ref={audioHostRef} className="hidden" />
      </div>
    </div>
  );
}
