"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";

type EventType = "leviathan" | "dough_king" | "raid" | "boss" | "sea_events";

interface EventConfig {
  value: EventType;
  label: string;
  img?: string;
  icon?: string;
}

const EVENT_TYPES: EventConfig[] = [
  { value: "leviathan", label: "Leviathan", img: "/levithan.jpg" },
  { value: "dough_king", label: "Dough King", img: "/dough-king.webp" },
  { value: "raid", label: "Raid", img: "/f/raid.png" },
  { value: "boss", label: "Boss", img: "/f/boss.png" },
  { value: "sea_events", label: "Sea Events", img: "/f/sea-events.png" },
];

const EVENT_MAP: Record<EventType, EventConfig> = Object.fromEntries(
  EVENT_TYPES.map((e) => [e.value, e])
) as Record<EventType, EventConfig>;

const EVENT_GRADIENT: Record<EventType, string> = {
  leviathan: "from-primary-container to-[#0096ff]",
  dough_king: "from-secondary-container to-[#9d4dff]",
  raid: "from-accent-gold to-[#ff8a00]",
  boss: "from-on-surface-variant to-[#6b6f7e]",
  sea_events: "from-status-success to-[#00a572]",
};

interface TeamMember {
  robloxId: string;
  username: string;
  avatarUrl: string | null;
}

interface HelpRequest {
  id: string;
  eventType: EventType;
  playersNeeded: number;
  playersJoined: number;
  description: string;
  serverLink?: string;
  streamLink?: string;
  creator: TeamMember;
  members: TeamMember[];
  createdAt: number;
}

function timeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

const PLAYER_OPTIONS = Array.from({ length: 9 }, (_, i) => i + 2);

const ROBLOX_LINK_RE = /^(https?:\/\/)?(www\.)?roblox\.com(\/|$)/i;
const ROBLOX_DEEP_LINK_RE = /^roblox:\/\//i;
const STREAM_LINK_RE = /^(https?:\/\/)(www\.)?(youtube\.com\/|youtu\.be\/|twitch\.tv\/)/i;

function isRobloxLink(url: string): boolean {
  return ROBLOX_LINK_RE.test(url) || ROBLOX_DEEP_LINK_RE.test(url);
}

function isStreamLink(url: string): boolean {
  return STREAM_LINK_RE.test(url);
}

async function fetchRequests(): Promise<HelpRequest[]> {
  const res = await fetch("/api/team-finder");
  if (!res.ok) throw new Error("Failed to load requests");
  const data = await res.json();
  return data.requests;
}

export default function TeamFinderPage() {
  const { user, login, isAuthenticated, loading } = useAuth();

  const [requests, setRequests] = useState<HelpRequest[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string>("");
  const [actionError, setActionError] = useState<string>("");

  const [search, setSearch] = useState<string>("");
  const [activities, setActivities] = useState<EventType[]>([]);
  const [openOnly, setOpenOnly] = useState(false);
  const [vcOnly, setVcOnly] = useState(false);
  const [sort, setSort] = useState<"newest" | "needed">("newest");

  const [modalOpen, setModalOpen] = useState(false);
  const [eventType, setEventType] = useState<EventType>("leviathan");
  const [playersNeeded, setPlayersNeeded] = useState<number>(4);
  const [description, setDescription] = useState<string>("");
  const [serverLink, setServerLink] = useState<string>("");
  const [streamLink, setStreamLink] = useState<string>("");
  const [formError, setFormError] = useState<string>("");
  const [serverError, setServerError] = useState<string>("");
  const [streamError, setStreamError] = useState<string>("");

  const refreshRequests = useCallback(async () => {
    try {
      setRequests(await fetchRequests());
      setLoadError("");
    } catch {
      setLoadError("Could not load requests. Please try again.");
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchRequests()
      .then((list) => {
        if (!cancelled) {
          setRequests(list);
          setLoadError("");
        }
      })
      .catch(() => {
        if (!cancelled) setLoadError("Could not load requests. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  const filteredRequests = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = requests.filter((r) => {
      if (activities.length > 0 && !activities.includes(r.eventType)) return false;
      if (openOnly && r.playersJoined >= r.playersNeeded) return false;
      if (vcOnly && !r.streamLink) return false;
      if (q && !`${r.description} ${r.creator.username}`.toLowerCase().includes(q)) return false;
      return true;
    });
    return list.sort((a, b) =>
      sort === "needed"
        ? b.playersNeeded - b.playersJoined - (a.playersNeeded - a.playersJoined)
        : b.createdAt - a.createdAt
    );
  }, [requests, activities, openOnly, vcOnly, search, sort]);

  const activeCount = requests.filter((r) => r.playersJoined < r.playersNeeded).length;
  const activePlayers = requests.reduce((sum, r) => sum + r.playersJoined, 0);

  const openModal = () => {
    setFormError("");
    setServerError("");
    setStreamError("");
    setModalOpen(true);
  };

  const closeModal = () => {
    setFormError("");
    setServerError("");
    setStreamError("");
    setModalOpen(false);
  };

  const resetFilters = () => {
    setSearch("");
    setActivities([]);
    setOpenOnly(false);
    setVcOnly(false);
  };

  const scrollToTeams = () => {
    document.getElementById("active-teams")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    const trimmed = description.trim();
    if (!trimmed) {
      setFormError("Please write a short description of what you need help with.");
      return;
    }
    const server = serverLink.trim();
    if (!server) {
      setServerError("Paste your Roblox server link — it's required.");
      return;
    }
    if (!isRobloxLink(server)) {
      setServerError("That's not a valid Roblox link. Use a roblox.com or roblox:// link.");
      return;
    }
    const stream = streamLink.trim();
    if (stream && !isStreamLink(stream)) {
      setStreamError("That's not a valid YouTube or Twitch link.");
      return;
    }
    const res = await fetch("/api/team-finder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventType,
        playersNeeded,
        description: trimmed,
        serverLink: server,
        streamLink: stream || undefined,
      }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setFormError(data.error || "Failed to post request. Please try again.");
      return;
    }
    setDescription("");
    setServerLink("");
    setStreamLink("");
    setModalOpen(false);
    await refreshRequests();
  };

  const handleJoin = async (id: string) => {
    setActionError("");
    const res = await fetch(`/api/team-finder/${id}`, { method: "PATCH" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setActionError(data.error || "Failed to join. Please try again.");
      return;
    }
    await refreshRequests();
  };

  const handleDelete = async (id: string) => {
    setActionError("");
    const res = await fetch(`/api/team-finder/${id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setActionError(data.error || "Failed to delete request.");
      return;
    }
    await refreshRequests();
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-background flex flex-col heavenly-bg">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-primary-container/30 border-t-primary-container animate-spin" />
            <p className="text-sm text-on-surface-variant">Loading team finder...</p>
          </div>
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
          <span className="material-symbols-outlined text-6xl text-on-surface-variant opacity-40">groups</span>
          <h1 className="text-2xl font-bold text-on-surface text-glow">Sign in with Roblox</h1>
          <p className="text-on-surface-variant text-sm max-w-md text-center">
            Only Roblox players can post and join squads for Leviathan, Raids,
            Bosses, and Dough King.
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

  const allFiltersInactive = activities.length === 0 && !openOnly && !vcOnly;

  const chipBase =
    "shrink-0 text-xs font-medium px-4 py-1.5 rounded-full transition-colors flex items-center gap-1";
  const chipActive =
    "bg-primary-container text-background shadow-[0_0_10px_-2px_rgba(0,242,254,0.4)]";
  const chipIdle =
    "bg-surface-container border border-white/5 text-on-surface-variant hover:text-on-surface";

  return (
    <main className="min-h-screen bg-background text-on-surface heavenly-bg overflow-x-hidden relative">
      <Navbar />

      <section className="relative lg:hidden h-[353px] min-h-[300px] flex flex-col justify-end p-4 overflow-hidden rounded-b-3xl">
        <img
          src="/hero-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080B] via-[#08080B]/80 to-transparent" />
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary-container/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 -left-16 w-56 h-56 bg-secondary-container/15 blur-[90px] rounded-full pointer-events-none" />
        <div className="relative z-10 space-y-4 mb-4">
          <h1 className="text-[26px] leading-tight font-bold text-on-surface text-glow">
            Find Your Perfect <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container to-secondary-container">
              Blox Fruits Team
            </span>
          </h1>
          <p className="text-sm text-on-surface-variant max-w-[280px]">
            Group up for Leviathan Hunts, Sea Events, and elite Raids. Never sail alone.
          </p>
          <div className="flex gap-3 pt-2">
            <button
              onClick={openModal}
              className="bg-primary-container text-background font-semibold text-sm px-6 py-3 rounded-full flex items-center justify-center gap-2 shadow-[0_0_15px_-3px_rgba(0,242,254,0.5)] transition-transform active:scale-95"
            >
              <span className="material-symbols-outlined text-[20px]">add_circle</span>
              Create Team
            </button>
            <button
              onClick={scrollToTeams}
              className="bg-surface/30 backdrop-blur-md border border-white/10 text-on-surface font-semibold text-sm px-6 py-3 rounded-full flex items-center justify-center gap-2 hover:bg-surface/50 transition-colors"
            >
              Browse
            </button>
          </div>
        </div>
      </section>

      <div className="sticky top-16 z-30 bg-[#08080B]/80 backdrop-blur-xl px-4 py-4 border-b border-white/5 shadow-md lg:hidden">
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg pointer-events-none">search</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Leviathan, Raids, PvP..."
            className="w-full bg-surface-container/50 border border-white/5 rounded-xl py-3 pl-12 pr-4 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary-container/50 focus:ring-1 focus:ring-primary-container/50 transition-all"
          />
        </div>
        <div className="flex overflow-x-auto gap-2 pt-4 pb-1 no-scrollbar scroll-smooth">
          <button
            onClick={() => {
              setActivities([]);
              setOpenOnly(false);
              setVcOnly(false);
            }}
            className={`${chipBase} ${allFiltersInactive ? chipActive : chipIdle}`}
          >
            All Activities
          </button>
          <button onClick={() => setOpenOnly(!openOnly)} className={`${chipBase} ${openOnly ? chipActive : chipIdle}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${openOnly ? "bg-background" : "bg-status-success"}`} />
            Open Slots
          </button>
          <button onClick={() => setVcOnly(!vcOnly)} className={`${chipBase} ${vcOnly ? chipActive : chipIdle}`}>
            <span className="material-symbols-outlined text-[14px]">mic</span>
            VC Req
          </button>
        </div>
      </div>

      <section className="hidden lg:flex relative h-[400px] items-center justify-center overflow-hidden bg-surface-container-lowest">
        <img
          src="/hero-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-transparent" />
        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto gap-5">
          <h1 className="text-5xl font-extrabold tracking-tight text-on-surface drop-shadow-2xl text-glow">
            Find Your Perfect <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container to-secondary-container">
              Blox Fruits Team
            </span>
          </h1>
          <p className="text-lg text-on-surface-variant max-w-2xl">
            Group up for Leviathan Hunts, Sea Events, and elite Raids. Never sail alone in the deep seas.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <button
              onClick={openModal}
              className="btn-shine relative overflow-hidden bg-gradient-to-r from-primary-container to-secondary-container text-background font-semibold text-sm px-8 py-3.5 rounded-xl shadow-[0_0_20px_rgba(0,242,254,0.3)] hover:shadow-[0_0_30px_rgba(0,242,254,0.45)] hover:scale-[1.02] transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">group_add</span>
              Create Team
            </button>
            <button
              onClick={scrollToTeams}
              className="bg-surface/50 backdrop-blur-md border border-white/15 text-on-surface font-semibold text-sm px-8 py-3.5 rounded-xl hover:bg-surface-variant transition-all flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">search</span>
              Browse Teams
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 lg:px-12 py-6 lg:py-12">
        <div className="grid grid-cols-12 gap-8 items-start">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 bg-surface-container/50 backdrop-blur-xl rounded-[20px] p-6 border border-white/10 shadow-lg flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-on-surface">Filters</h2>
                <button onClick={resetFilters} className="text-xs font-semibold text-primary-container hover:underline transition-colors">
                  Reset
                </button>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">Search</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60 text-[18px] pointer-events-none">search</span>
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search teams, players..."
                    className="w-full bg-surface/40 border border-white/10 rounded-lg py-2.5 pl-10 pr-3 text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary-container/50 transition-colors"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">Activity</label>
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={activities.length === 0}
                    onChange={() => setActivities([])}
                    className="peer sr-only"
                  />
                  <div className="w-4 h-4 rounded border border-white/20 peer-checked:bg-primary-container peer-checked:border-primary-container flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-[12px] text-background opacity-0 peer-checked:opacity-100 font-bold">check</span>
                  </div>
                  <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">All Activities</span>
                </label>
                {EVENT_TYPES.map((ev) => {
                  const checked = activities.includes(ev.value);
                  return (
                    <label key={ev.value} className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          setActivities((prev) =>
                            checked ? prev.filter((v) => v !== ev.value) : [...prev, ev.value]
                          )
                        }
                        className="peer sr-only"
                      />
                      <div className="w-4 h-4 rounded border border-white/20 peer-checked:bg-primary-container peer-checked:border-primary-container flex items-center justify-center transition-colors">
                        <span className="material-symbols-outlined text-[12px] text-background opacity-0 peer-checked:opacity-100 font-bold">check</span>
                      </div>
                      <span className="text-sm text-on-surface-variant group-hover:text-on-surface transition-colors">
                        {ev.label} {ev.img && <span className="text-[10px] text-on-surface-variant/50">Hunt</span>}
                      </span>
                    </label>
                  );
                })}
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm text-on-surface-variant cursor-pointer">Voice Chat Required</label>
                <button
                  onClick={() => setVcOnly(!vcOnly)}
                  aria-pressed={vcOnly}
                  className={`w-10 h-6 rounded-full relative transition-colors ${vcOnly ? "bg-primary-container" : "bg-surface-variant"}`}
                >
                  <div className={`w-4 h-4 bg-on-surface rounded-full absolute top-1 left-1 transition-transform ${vcOnly ? "translate-x-4" : ""}`} />
                </button>
              </div>
            </div>
          </aside>

          <div className="col-span-12 lg:col-span-9 flex flex-col gap-8">
            <section className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                Hot Activities
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {EVENT_TYPES.map((ev) => {
                  const count = requests.filter((r) => r.eventType === ev.value).length;
                  const selected = activities.length > 0 && activities.includes(ev.value);
                  return (
                    <button
                      key={ev.value}
                      onClick={() => {
                        setActivities([ev.value]);
                        setOpenOnly(false);
                        setVcOnly(false);
                      }}
                      className={`relative bg-surface-container/40 backdrop-blur-md rounded-2xl p-4 flex flex-col items-center justify-center gap-2 border transition-all group overflow-hidden ${
                        selected ? "border-primary-container/40" : "border-white/5 hover:border-primary-container/30"
                      }`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-container/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      {ev.img ? (
                        <div className={`w-12 h-12 rounded-full p-[2px] bg-gradient-to-br ${EVENT_GRADIENT[ev.value]} shadow-inner`}>
                          <img
                            src={ev.img}
                            alt={ev.label}
                            className="w-full h-full rounded-full object-cover border-2 border-surface-container"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center shadow-inner">
                          <span className="material-symbols-outlined text-[26px] text-on-surface-variant">{ev.icon}</span>
                        </div>
                      )}
                      <span className="text-xs font-semibold text-on-surface">{ev.label}</span>
                      <span
                        className={`absolute top-2 right-2 text-[10px] px-1.5 py-0.5 rounded ${
                          count > 0
                            ? "bg-primary-container/15 text-primary-container"
                            : "bg-surface-container-highest text-on-surface-variant"
                        }`}
                      >
                        {count} Teams
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            <section id="active-teams" className="flex flex-col gap-4 scroll-mt-32">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-on-surface">Active Teams</h2>
                <div className="hidden md:flex items-center gap-2 text-xs text-on-surface-variant">
                  <span>Sort by:</span>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as "newest" | "needed")}
                    className="bg-transparent text-primary-container focus:outline-none cursor-pointer"
                  >
                    <option value="newest" className="bg-surface">Newest</option>
                    <option value="needed" className="bg-surface">Most Needed</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-primary-container/10 text-primary-container border border-primary-container/20">
                  {activeCount} open
                </span>
                <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/5 text-on-surface-variant border border-white/10">
                  {requests.length - activeCount} full
                </span>
              </div>

              {actionError && (
                <p className="text-sm text-status-error bg-status-error/10 border border-status-error/20 rounded-lg px-4 py-2.5" role="alert">
                  {actionError}
                </p>
              )}
              {loadError && (
                <p className="text-sm text-status-error bg-status-error/10 border border-status-error/20 rounded-lg px-4 py-2.5" role="alert">
                  {loadError}
                </p>
              )}

              {!loaded ? (
                <div className="flex flex-col gap-4">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-24 rounded-[20px] bg-surface-container/40 border border-white/5 animate-pulse" />
                  ))}
                </div>
              ) : filteredRequests.length === 0 ? (
                <div className="bg-surface-container/40 backdrop-blur-lg rounded-[20px] border border-white/5 p-10 flex flex-col items-center text-center gap-3">
                  <span className="material-symbols-outlined text-5xl text-on-surface-variant opacity-40">groups</span>
                  <p className="font-semibold text-on-surface">No teams match</p>
                  <p className="text-sm text-on-surface-variant max-w-sm">
                    {requests.length === 0
                      ? "Be the first to create a team — or check back soon for squads that need you."
                      : "Try clearing your filters, or create a team of your own."}
                  </p>
                </div>
              ) : (
                <ul className="flex flex-col gap-4">
                  {filteredRequests.map((r) => {
                    const isFull = r.playersJoined >= r.playersNeeded;
                    const isCreator = r.creator.robloxId === user.robloxId;
                    const progress = Math.min(100, (r.playersJoined / r.playersNeeded) * 100);
                    const config = EVENT_MAP[r.eventType];
                    return (
                      <li
                        key={r.id}
                        className="relative bg-surface-container/40 backdrop-blur-lg rounded-[20px] border border-white/5 hover:border-white/15 transition-colors p-4 md:px-5 md:py-4 overflow-hidden"
                      >
                        <div
                          className={`absolute top-0 left-0 w-1 h-full hidden md:block ${
                            isFull
                              ? "bg-status-error shadow-[0_0_10px_rgba(255,82,82,0.5)]"
                              : "bg-status-success shadow-[0_0_10px_rgba(0,230,118,0.5)]"
                          }`}
                        />
                        <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-5">
                          <div className="flex items-center gap-3 md:flex-1 md:min-w-0">
                            <div className={`w-12 h-12 rounded-full p-[2px] shrink-0 bg-gradient-to-br ${EVENT_GRADIENT[r.eventType]}`}>
                              {config.img ? (
                                <img
                                  src={config.img}
                                  alt={config.label}
                                  className="w-full h-full rounded-full object-cover border-2 border-surface-container"
                                />
                              ) : (
                                <div className="w-full h-full rounded-full bg-surface-container flex items-center justify-center border-2 border-surface-container">
                                  <span className="material-symbols-outlined text-[20px] text-on-surface-variant">{config.icon}</span>
                                </div>
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3 className="font-bold text-on-surface truncate flex items-center gap-2">
                                {config.label}
                                {isCreator && (
                                  <span className="text-[10px] font-semibold text-accent-gold border border-accent-gold/30 rounded-full px-2 py-0.5 shrink-0">
                                    You
                                  </span>
                                )}
                              </h3>
                              <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-on-surface-variant">
                                <span className="truncate">@{r.creator.username}</span>
                                <span className="w-1 h-1 rounded-full bg-white/20 shrink-0" />
                                <span className="shrink-0">{timeAgo(r.createdAt)}</span>
                              </div>
                            </div>
                            <div className="md:hidden text-right shrink-0">
                              <span
                                className={`font-mono text-[12px] flex items-center gap-1 ${
                                  isFull ? "text-status-error" : "text-status-success"
                                }`}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${isFull ? "bg-status-error" : "bg-status-success"}`} />
                                {r.playersJoined}/{r.playersNeeded}
                              </span>
                            </div>
                          </div>

                          <div className="md:hidden flex flex-col gap-2 -mt-1">
                            <p className="text-sm text-on-surface/75 leading-relaxed line-clamp-2">{r.description}</p>
                            <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all ${
                                  isFull
                                    ? "bg-gradient-to-r from-status-error to-accent-gold"
                                    : "bg-gradient-to-r from-primary-container to-secondary-container"
                                }`}
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-3 mt-1 border-t border-white/5 md:border-t-0 md:pt-0 md:mt-0 md:gap-3">
                            <span
                              className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full border ${
                                isFull
                                  ? "bg-status-error/10 text-status-error border-status-error/25"
                                  : "bg-status-success/10 text-status-success border-status-success/25"
                              }`}
                            >
                              {isFull ? "Full" : "Open"}
                            </span>
                            {r.serverLink && (
                              <a
                                href={r.serverLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[10px] font-medium px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant border border-white/10 hover:text-primary-container transition-colors"
                              >
                                <span className="material-symbols-outlined text-[12px]">link</span>
                                Server
                              </a>
                            )}
                            {r.streamLink && (
                              <a
                                href={r.streamLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-status-error/10 text-status-error border border-status-error/25 hover:bg-status-error/20 transition-colors"
                              >
                                <span className="material-symbols-outlined text-[12px]">live_tv</span>
                                Live
                              </a>
                            )}
                            <div className="hidden md:flex flex-col items-end ml-auto">
                              <span className="text-[10px] uppercase tracking-wider text-on-surface-variant">Players</span>
                              <span className={`font-mono text-sm text-on-surface ${isFull ? "text-status-error" : ""}`}>
                                {r.playersJoined}/{r.playersNeeded}
                              </span>
                            </div>
                            <button
                              onClick={() => handleJoin(r.id)}
                              disabled={isFull}
                              className="px-5 py-2 rounded-lg text-sm font-semibold bg-primary-container/10 text-primary-container border border-primary-container/30 hover:bg-primary-container hover:text-background transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-primary-container/10 disabled:hover:text-primary-container"
                            >
                              {isFull ? "Full" : "Join"}
                            </button>
                            {isCreator && (
                              <button
                                onClick={() => handleDelete(r.id)}
                                aria-label="Delete team"
                                title="Delete team"
                                className="p-2 rounded-lg bg-white/5 border border-white/10 text-on-surface-variant hover:text-status-error hover:border-status-error/30 hover:bg-status-error/10 transition-all"
                              >
                                <span className="material-symbols-outlined text-lg">delete</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            <section className="bg-surface-container/40 backdrop-blur-lg rounded-[20px] border border-white/5 py-4 flex items-center justify-around">
              <div className="text-center">
                <div className="text-2xl font-extrabold text-on-surface">{activePlayers}</div>
                <div className="text-[10px] uppercase tracking-wider text-on-surface-variant mt-1">Active Players</div>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                <div className="text-2xl font-extrabold text-on-surface">{requests.length}</div>
                <div className="text-[10px] uppercase tracking-wider text-on-surface-variant mt-1">Teams Formed</div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <button
        onClick={openModal}
        aria-label="Create team"
        className="fixed bottom-6 right-4 lg:hidden w-14 h-14 bg-primary-container text-background rounded-full shadow-[0_0_20px_-5px_rgba(0,242,254,0.6)] flex items-center justify-center z-40 transition-transform active:scale-90 hover:scale-105"
      >
        <span className="material-symbols-outlined text-[28px]">add</span>
      </button>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-end lg:items-center justify-center">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-2xl" onClick={closeModal} aria-hidden="true" />
          <form
            onSubmit={handleCreate}
            role="dialog"
            aria-modal="true"
            aria-label="Create a team"
            className="relative w-full lg:max-w-lg bg-surface-container-lowest/95 backdrop-blur-xl border border-white/10 rounded-t-[24px] lg:rounded-[24px] p-5 lg:p-6 max-h-[90dvh] overflow-y-auto no-scrollbar animate-sheet-up lg:animate-fade-in-up shadow-2xl shadow-black/50 flex flex-col gap-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-on-surface">Create a Team</h2>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 text-on-surface-variant hover:text-on-surface transition-colors flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">Event Type</span>
              <div className="grid grid-cols-2 gap-2">
                {EVENT_TYPES.map((ev) => {
                  const selected = eventType === ev.value;
                  return (
                    <button
                      key={ev.value}
                      type="button"
                      onClick={() => setEventType(ev.value)}
                      className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left transition-all ${
                        selected
                          ? "border-primary-container/60 bg-primary-container/10"
                          : "border-white/10 bg-surface-container/40 hover:border-white/20"
                      }`}
                    >
                      {ev.img ? (
                        <img
                          src={ev.img}
                          alt=""
                          className="w-9 h-9 rounded-full object-cover border border-white/10 shrink-0"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-[20px] text-on-surface-variant">{ev.icon}</span>
                        </div>
                      )}
                      <span className={`text-sm font-semibold ${selected ? "text-primary-container" : "text-on-surface"}`}>
                        {ev.label}
                      </span>
                      {selected && (
                        <span className="material-symbols-outlined text-primary-container text-base ml-auto">check_circle</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">Players Needed</span>
              <select
                value={playersNeeded}
                onChange={(e) => setPlayersNeeded(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-xl bg-surface-container border border-white/10 text-on-surface text-sm outline-none focus:border-primary-container/60 focus:shadow-[0_0_20px_rgba(0,242,254,0.15)] transition-all"
              >
                {PLAYER_OPTIONS.map((n) => (
                  <option key={n} value={n}>
                    {n} players
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">Description</span>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                maxLength={200}
                placeholder="e.g. Looking for 2 carry players for raid, I have the fragments..."
                className="w-full px-4 py-3 rounded-xl bg-surface-container border border-white/10 text-on-surface text-sm resize-none outline-none placeholder:text-on-surface-variant/50 focus:border-primary-container/60 focus:shadow-[0_0_20px_rgba(0,242,254,0.15)] transition-all"
              />
              <span className="text-xs text-on-surface-variant/60 self-end">{description.length}/200</span>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
                Server Link <span className="text-status-error">(required)</span>
              </span>
              <input
                type="url"
                value={serverLink}
                onChange={(e) => {
                  setServerLink(e.target.value);
                  setServerError("");
                }}
                placeholder="https://www.roblox.com/share?code=..."
                className={`w-full px-4 py-3 rounded-xl bg-surface-container border text-on-surface text-sm outline-none placeholder:text-on-surface-variant/50 transition-all ${
                  serverError
                    ? "border-status-error/60 focus:border-status-error/80"
                    : "border-white/10 focus:border-primary-container/60 focus:shadow-[0_0_20px_rgba(0,242,254,0.15)]"
                }`}
              />
              <p className="text-xs text-on-surface-variant/60">
                Paste the Roblox link to your server so teammates can join.
              </p>
              {serverError && (
                <p className="text-sm text-status-error bg-status-error/10 border border-status-error/20 rounded-lg px-4 py-2.5" role="alert">
                  {serverError}
                </p>
              )}
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
                Stream Link <span className="normal-case tracking-normal text-on-surface-variant/50">(optional)</span>
              </span>
              <input
                type="url"
                value={streamLink}
                onChange={(e) => {
                  setStreamLink(e.target.value);
                  setStreamError("");
                }}
                placeholder="https://www.youtube.com/watch?v=... or https://twitch.tv/yourchannel"
                className={`w-full px-4 py-3 rounded-xl bg-surface-container border text-on-surface text-sm outline-none placeholder:text-on-surface-variant/50 transition-all ${
                  streamError
                    ? "border-status-error/60 focus:border-status-error/80"
                    : "border-white/10 focus:border-primary-container/60 focus:shadow-[0_0_20px_rgba(0,242,254,0.15)]"
                }`}
              />
              <p className="text-xs text-on-surface-variant/60">
                Optional — share your YouTube or Twitch stream so teammates can watch live.
              </p>
              {streamError && (
                <p className="text-sm text-status-error bg-status-error/10 border border-status-error/20 rounded-lg px-4 py-2.5" role="alert">
                  {streamError}
                </p>
              )}
            </label>

            {formError && (
              <p className="text-sm text-status-error bg-status-error/10 border border-status-error/20 rounded-lg px-4 py-2.5" role="alert">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="btn-shine relative overflow-hidden w-full px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary-container via-primary to-secondary-container text-background text-sm font-bold shadow-[0_0_25px_rgba(0,242,254,0.25)] hover:shadow-[0_0_35px_rgba(0,242,254,0.4)] hover:scale-[1.02] transition-all"
            >
              Create Request
            </button>
          </form>
        </div>
      )}

      <Footer />
    </main>
  );
}
