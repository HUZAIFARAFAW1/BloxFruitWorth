'use client';

import { useEffect, useState } from "react";

const DISCORD_INVITE = process.env.NEXT_PUBLIC_DISCORD_INVITE || "https://discord.gg/bloxworth";
const GUILD_ID = process.env.NEXT_PUBLIC_DISCORD_GUILD_ID;

interface DiscordWidgetData {
  presence_count: number;
  members?: { id: string; username: string; avatar: string; status: string }[];
}

export default function DiscordWidget() {
  const [data, setData] = useState<DiscordWidgetData | null>(null);
  const [status, setStatus] = useState<"loading" | "live" | "static">(GUILD_ID ? "loading" : "static");

  useEffect(() => {
    if (!GUILD_ID) {
      return;
    }
    const controller = new AbortController();
    fetch(`https://discord.com/api/guilds/${GUILD_ID}/widget.json`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    })
      .then((res) => {
        if (!res.ok) throw new Error("widget unavailable");
        return res.json();
      })
      .then((json: DiscordWidgetData) => {
        setData(json);
        setStatus("live");
      })
      .catch(() => setStatus("static"));
    return () => controller.abort();
  }, []);

  const online = data?.presence_count ?? null;

  return (
    <a
      href={DISCORD_INVITE}
      target="_blank"
      rel="noopener noreferrer"
      className="group divine-ring relative block rounded-2xl border border-white/[0.06] bg-surface-glass p-6 overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:border-brand-discord/40 hover:shadow-[0_0_35px_rgba(88,101,242,0.2)]"
    >
      <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-brand-discord/10 blur-[60px] transition-opacity duration-300 group-hover:opacity-100 opacity-60" />
      <div className="absolute -bottom-20 -left-16 w-44 h-44 rounded-full bg-primary-container/[0.07] blur-[70px] transition-opacity duration-300 group-hover:opacity-100 opacity-40" />
      <div className="flex items-center gap-3 mb-4">
        <div className="w-11 h-11 rounded-2xl bg-brand-discord/15 flex items-center justify-center shrink-0">
          <svg className="w-6 h-6 fill-brand-discord" viewBox="0 0 127.14 96.36" aria-hidden="true">
            <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
          </svg>
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-on-surface">Join our Discord</p>
          <p className="text-xs text-on-surface-variant">Live trading chat &amp; value updates</p>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex w-2.5 h-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-success opacity-60" />
            <span className="relative inline-flex rounded-full w-2.5 h-2.5 bg-status-success" />
          </span>
          <span className="text-xs font-medium text-on-surface-variant">
            {status === "live"
              ? `${online ?? 0} member${online === 1 ? "" : "s"} online now`
              : status === "loading"
                ? "Connecting..."
                : "Community online"}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-discord bg-brand-discord/10 border border-brand-discord/20 rounded-lg px-3 py-1.5 transition-all group-hover:bg-brand-discord group-hover:text-white">
          Join
          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">open_in_new</span>
        </span>
      </div>
    </a>
  );
}
