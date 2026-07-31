'use client';

import { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { formatValue } from "@/lib/format";
import itemsData from "@/lib/items";
import { useAuth } from "@/context/AuthContext";

interface TradeItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  rarity: string;
  type: string;
  valueBeli: number;
  valueFormatted: string;
  demand: string;
  trend: string;
  imageUrl: string;
  description: string;
}

interface TradeAd {
  id: string;
  poster: string;
  offering: string;
  requesting: string;
  timestamp: number;
  status: "active" | "completed";
  offersCount: number;
  serverLink?: string;
}

const MAX_SLOTS = 4;
const AD_EXPIRY_MS = 60 * 60 * 1000; // 1 hour
const allItems: TradeItem[] = itemsData.items;

function isExpired(ad: TradeAd): boolean {
  return ad.status === "active" && Date.now() - ad.timestamp > AD_EXPIRY_MS;
}

const itemCategories = [
  { key: "all", label: "All" },
  { key: "Physical Fruits", label: "Fruits" },
  { key: "Perm Fruits", label: "Perm Fruits" },
  { key: "Gamepasses", label: "Gamepasses" },
  { key: "Fruit Skins", label: "Fruit Skins" },
];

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

function getItemInfos(name: string): (TradeItem | null)[] {
  const parts = name.split("+").map(p => p.trim()).filter(Boolean);
  if (parts.length === 0) {
    const cleanName = name.replace(/x\d+/g, '').trim().toLowerCase();
    const found = allItems.find(i => i.name.toLowerCase() === cleanName || i.slug === cleanName) || null;
    return found ? [found] : [];
  }
  return parts.map(part => {
    const cleanName = part.replace(/x\d+/g, '').trim().toLowerCase();
    return allItems.find(i => i.name.toLowerCase() === cleanName || i.slug === cleanName) || null;
  });
}

function getAvatarColor(name: string): string {
  const colors = ['#00f2fe', '#ff4a8d', '#fed83a', '#00e676', '#ff5252', '#5865F2', '#ffd700', '#00A2FF'];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

function itemNameSet(text: string): Set<string> {
  return new Set(
    text
      .split("+")
      .map((p) => p.replace(/x\d+/g, "").trim().toLowerCase())
      .filter(Boolean)
  );
}

function setsEqual(a: Set<string>, b: Set<string>): boolean {
  if (a.size !== b.size) return false;
  for (const v of a) if (!b.has(v)) return false;
  return true;
}

function subsetsCovered(sub: Set<string>, sup: Set<string>): boolean {
  for (const v of sub) if (!sup.has(v)) return false;
  return true;
}

function setsOverlap(a: Set<string>, b: Set<string>): boolean {
  for (const v of a) if (b.has(v)) return true;
  return false;
}

interface MatchGroups {
  exact: TradeAd[];
  wantYours: TradeAd[];
  haveYours: TradeAd[];
  partial: TradeAd[];
}

function computeMatches(ads: TradeAd[], offering: string, requesting: string, myUsername: string | undefined): MatchGroups {
  const groups: MatchGroups = { exact: [], wantYours: [], haveYours: [], partial: [] };
  if (!offering || !requesting) return groups;
  const myOffer = itemNameSet(offering);
  const myWant = itemNameSet(requesting);

  for (const ad of ads) {
    if (ad.status !== "active" || isExpired(ad)) continue;
    if (myUsername && ad.poster.toLowerCase() === myUsername.toLowerCase()) continue;
    const theirOffer = itemNameSet(ad.offering);
    const theirWant = itemNameSet(ad.requesting);

    if (setsEqual(theirOffer, myWant) && setsEqual(theirWant, myOffer)) {
      groups.exact.push(ad);
    } else if (subsetsCovered(theirWant, myOffer)) {
      groups.wantYours.push(ad);
    } else if (subsetsCovered(myWant, theirOffer)) {
      groups.haveYours.push(ad);
    } else if (setsOverlap(theirOffer, myWant) || setsOverlap(theirWant, myOffer) || setsOverlap(theirOffer, myOffer) || setsOverlap(theirWant, myWant)) {
      groups.partial.push(ad);
    }
  }
  return groups;
}

function SlotItem({ item, onRemove }: { item: TradeItem | null; onRemove?: () => void }) {
  if (!item) return null;
  return (
    <div className="flex items-center gap-2 bg-surface-dim/60 rounded-lg p-2 border border-white/5 group/slot">
      <div className="w-9 h-9 rounded-md bg-surface-container overflow-hidden shrink-0 flex items-center justify-center">
        <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-on-surface truncate">{item.name}</p>
        <p className="text-[10px] text-accent-gold font-semibold">{formatValue(item.valueBeli)}</p>
      </div>
      {onRemove && (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onRemove(); }}
          className="p-2 opacity-0 group-hover/slot:opacity-100 hover:text-status-error transition-all shrink-0 min-w-10 min-h-10 flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">close</span>
        </button>
      )}
    </div>
  );
}

function SlotButton({ slot, index, onSelect, onRemove }: { slot: TradeItem | null; index: number; onSelect: () => void; onRemove: () => void }) {
  return (
    <button
      type="button"
      onClick={slot ? undefined : onSelect}
      className={`rounded-xl border transition-all text-left ${
        slot
          ? "bg-surface-alt/60 border-white/10 cursor-default"
          : "bg-surface-alt/40 border-dashed border-white/10 hover:border-primary-container/50 hover:bg-surface-alt/60 cursor-pointer"
      }`}
    >
      {slot ? (
        <div className="relative">
          <SlotItem item={slot} onRemove={onRemove} />
          <div className="absolute top-1 left-1 w-5 h-5 rounded-full bg-surface-container/80 flex items-center justify-center">
            <span className="text-[10px] font-bold text-on-surface-variant">{index + 1}</span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-3 gap-1">
          <span className="material-symbols-outlined text-[18px] text-on-surface-variant/40">add_circle</span>
          <span className="text-[10px] text-on-surface-variant/40">Slot {index + 1}</span>
        </div>
      )}
    </button>
  );
}

export default function TradingPage() {
  const { user } = useAuth();
  const [ads, setAds] = useState<TradeAd[]>([]);
  const [adsLoading, setAdsLoading] = useState(true);
  const [adsError, setAdsError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [offeringSlots, setOfferingSlots] = useState<(TradeItem | null)[]>(Array(MAX_SLOTS).fill(null));
  const [requestingSlots, setRequestingSlots] = useState<(TradeItem | null)[]>(Array(MAX_SLOTS).fill(null));
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [filterOpen, setFilterOpen] = useState(false);

  const [showItemSelector, setShowItemSelector] = useState(false);
  const [activeSide, setActiveSide] = useState<"offering" | "requesting" | "haveFilter" | "wantFilter">("offering");
  const [activeSlot, setActiveSlot] = useState(0);
  const [itemSearch, setItemSearch] = useState("");
  const [itemCategory, setItemCategory] = useState("all");
  const [haveFilter, setHaveFilter] = useState("all");
  const [wantFilter, setWantFilter] = useState("all");
  const [haveFilterItems, setHaveFilterItems] = useState<(TradeItem | null)[]>(Array(MAX_SLOTS).fill(null));
  const [wantFilterItems, setWantFilterItems] = useState<(TradeItem | null)[]>(Array(MAX_SLOTS).fill(null));
  const [serverLink, setServerLink] = useState("");

  const haveNames = useMemo(() => haveFilterItems.filter(Boolean).map(i => i!.name), [haveFilterItems]);
  const wantNames = useMemo(() => wantFilterItems.filter(Boolean).map(i => i!.name), [wantFilterItems]);

  const fetchAds = useCallback(async () => {
    try {
      const res = await fetch("/api/ads");
      if (!res.ok) throw new Error(`Failed to load ads (${res.status})`);
      const data = await res.json();
      setAds(data.ads || []);
      setAdsError("");
    } catch (err) {
      setAdsError(err instanceof Error ? err.message : "Failed to load trade ads");
    } finally {
      setAdsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function refresh() {
      try {
        const res = await fetch("/api/ads", { signal: controller.signal });
        if (!res.ok) throw new Error(`Failed to load ads (${res.status})`);
        const data = await res.json();
        if (!cancelled) {
          setAds(data.ads || []);
          setAdsError("");
        }
      } catch (err) {
        if (!cancelled && !controller.signal.aborted) {
          setAdsError(err instanceof Error ? err.message : "Failed to load trade ads");
        }
      } finally {
        if (!cancelled) setAdsLoading(false);
      }
    }

    refresh();
    const timer = setInterval(refresh, 30000);
    return () => {
      cancelled = true;
      clearInterval(timer);
      controller.abort();
    };
  }, []);

  const filteredItems = useMemo(() => {
    let list = allItems;
    if (itemCategory !== "all") {
      list = list.filter((i) => i.category === itemCategory);
    }
    if (itemSearch.trim()) {
      const q = itemSearch.toLowerCase();
      list = list.filter((i) => i.name.toLowerCase().includes(q));
    }
    return list;
  }, [itemSearch, itemCategory]);

  const offeringText = offeringSlots.filter(Boolean).map(s => s!.name).join(" + ");
  const requestingText = requestingSlots.filter(Boolean).map(s => s!.name).join(" + ");

  const matches = useMemo(
    () => computeMatches(ads, offeringText, requestingText, user?.username),
    [ads, offeringText, requestingText, user?.username]
  );
  const matchGroups = [
    { key: "exact", label: "Exact Match", icon: "verified", ads: matches.exact, accent: "text-status-success" },
    { key: "wantYours", label: "They Want What You Have", icon: "swap_horiz", ads: matches.wantYours, accent: "text-primary" },
    { key: "haveYours", label: "They Have What You Want", icon: "swap_vert", ads: matches.haveYours, accent: "text-secondary" },
    { key: "partial", label: "Partial Match", icon: "link", ads: matches.partial, accent: "text-accent-gold" },
  ];

  function openItemSelector(side: "offering" | "requesting" | "haveFilter" | "wantFilter", slotIndex: number) {
    setActiveSide(side);
    setActiveSlot(slotIndex);
    setItemSearch("");
    setItemCategory("all");
    setShowItemSelector(true);
  }

  function selectItem(item: TradeItem) {
    if (activeSide === "offering") {
      const newSlots = [...offeringSlots];
      newSlots[activeSlot] = item;
      setOfferingSlots(newSlots);
    } else if (activeSide === "requesting") {
      const newSlots = [...requestingSlots];
      newSlots[activeSlot] = item;
      setRequestingSlots(newSlots);
    } else if (activeSide === "haveFilter") {
      setHaveFilterItems(prev => {
        const n = [...prev];
        n[activeSlot] = item;
        return n;
      });
    } else {
      setWantFilterItems(prev => {
        const n = [...prev];
        n[activeSlot] = item;
        return n;
      });
    }
    setShowItemSelector(false);
  }

  function clearHaveFilter() {
    setHaveFilterItems(Array(MAX_SLOTS).fill(null));
  }

  function clearWantFilter() {
    setWantFilterItems(Array(MAX_SLOTS).fill(null));
  }

  function removeHaveFilterItem(index: number) {
    setHaveFilterItems(prev => {
      const n = [...prev];
      n[index] = null;
      return n;
    });
  }

  function removeWantFilterItem(index: number) {
    setWantFilterItems(prev => {
      const n = [...prev];
      n[index] = null;
      return n;
    });
  }

  function removeSlot(side: "offering" | "requesting", index: number) {
    if (side === "offering") {
      const newSlots = [...offeringSlots];
      newSlots[index] = null;
      setOfferingSlots(newSlots);
    } else {
      const newSlots = [...requestingSlots];
      newSlots[index] = null;
      setRequestingSlots(newSlots);
    }
  }

  function clearSide(side: "offering" | "requesting") {
    if (side === "offering") {
      setOfferingSlots(Array(MAX_SLOTS).fill(null));
    } else {
      setRequestingSlots(Array(MAX_SLOTS).fill(null));
    }
  }

  async function handlePost(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !offeringText || !requestingText) return;
    const link = serverLink.trim();
    const validLink =
      link && (link.startsWith("http://") || link.startsWith("https://") || link.startsWith("roblox://"));
    const newAd: TradeAd = {
      id: crypto.randomUUID(),
      poster: user.username,
      offering: offeringText,
      requesting: requestingText,
      timestamp: Date.now(),
      status: "active",
      offersCount: 0,
      serverLink: validLink ? link : undefined,
    };
    try {
      const res = await fetch("/api/ads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          offering: offeringText,
          requesting: requestingText,
          serverLink: validLink ? link : "",
        }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ad) {
        setAds((prev) => [data.ad, ...prev]);
      } else {
        if (res.status === 401) {
          setAdsError("You must be signed in to post a trade ad.");
        } else {
          setAdsError(data?.error || "Failed to post trade ad — showing it locally only.");
          setAds((prev) => [newAd, ...prev]);
        }
      }
    } catch {
      setAdsError("Network error — showing your ad locally only.");
      setAds((prev) => [newAd, ...prev]);
    }
    setOfferingSlots(Array(MAX_SLOTS).fill(null));
    setRequestingSlots(Array(MAX_SLOTS).fill(null));
    setServerLink("");
    setShowForm(false);
  }

  async function deleteAd(id: string) {
    fetch(`/api/ads/${id}`, { method: "DELETE" }).catch(() => {});
    setAds((prev) => prev.filter(a => a.id !== id));
  }

  const filtered = useMemo(() => {
    let list = ads;
    if (filter !== "all") list = list.filter(a => a.status === filter);
    if (haveNames.length) {
      list = list.filter(a => getItemInfos(a.offering).some(i => i !== null && haveNames.includes(i.name)));
    }
    if (wantNames.length) {
      list = list.filter(a => getItemInfos(a.requesting).some(i => i !== null && wantNames.includes(i.name)));
    }
    return list;
  }, [ads, filter, haveNames, wantNames]);
  const allCount = ads.length;
  const activeCount = ads.filter(a => a.status === "active").length;

  function clearFilters() {
    clearHaveFilter();
    clearWantFilter();
    setFilter("all");
  }

  return (
    <main className="min-h-screen bg-background heavenly-bg overflow-x-hidden relative">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary-container opacity-[0.03] blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-[-10%] w-[30vw] h-[30vw] rounded-full bg-secondary opacity-[0.02] blur-[80px]"></div>
      </div>

      <Navbar />

      <div className="w-full max-w-7xl mx-auto px-4 lg:px-12 py-8 lg:py-12 flex flex-col gap-8 relative z-10">
        {/* Header */}
        <div className="divine-ring relative w-full rounded-2xl bg-surface-container-high/40 backdrop-blur-2xl p-6 lg:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary-container/10 blur-[100px] rounded-full animate-halo-pulse" />
          <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-2xl" />
          <div className="flex flex-col gap-2 z-10">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary-fixed-dim text-3xl drop-shadow-[0_0_14px_rgba(0,242,254,0.7)]" style={{ fontVariationSettings: "'FILL' 1" }}>currency_exchange</span>
              <h1 className="text-3xl font-bold tracking-tight text-glow">
                <span className="bg-gradient-to-r from-primary-container via-primary to-accent-gold bg-clip-text text-transparent">Trade Ads</span>
              </h1>
            </div>
            <p className="text-sm text-on-surface/80 max-w-lg leading-relaxed">Post trade ads with up to 4 items per side. Find the perfect deal. Ads auto-expire after 1 hour.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 z-10 w-full md:w-auto">
            <div className="flex items-center bg-surface-alt/50 rounded-lg p-1 backdrop-blur-md overflow-x-auto no-scrollbar max-w-full">
              {(["all", "active", "completed"] as const).map((f) => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-4 py-3 rounded-md text-sm font-medium transition-all min-h-11 whitespace-nowrap ${
                    filter === f ? "bg-primary-container/10 text-primary-fixed shadow-[inset_0_0_0_1px_rgba(0,242,254,0.3)]" : "text-on-surface-variant hover:text-on-surface"
                  }`}>
                  {f === "all" ? "All" : f === "active" ? "Active" : "Completed"}
                  {f !== "completed" && <span> ({f === "all" ? allCount : activeCount})</span>}
                </button>
              ))}
            </div>
            <button onClick={() => setShowForm(!showForm)}
              className="group relative px-6 py-2.5 rounded-lg bg-primary-container text-on-primary-container text-sm font-medium overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(0,242,254,0.15)] hover:shadow-[0_0_30px_rgba(0,242,254,0.3)] ml-auto md:ml-0 flex items-center gap-2">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              <span className="material-symbols-outlined text-[18px] relative z-10">{showForm ? "close" : "add"}</span>
              <span className="relative z-10">{showForm ? "Cancel" : "Post Ad"}</span>
            </button>
          </div>
        </div>

        {/* Filter bar */}
        {(haveNames.length > 0 || wantNames.length > 0) && (
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-primary/20 bg-primary/5 px-4 py-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">filter_alt</span> Active Filters
            </span>
            {haveNames.length > 0 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary">
                Have: {haveNames.join(" + ")}
                <button onClick={clearHaveFilter} aria-label="Clear have filters" className="hover:text-on-surface transition-colors">✕</button>
              </span>
            )}
            {wantNames.length > 0 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-medium text-primary">
                Want: {wantNames.join(" + ")}
                <button onClick={clearWantFilter} aria-label="Clear want filters" className="hover:text-on-surface transition-colors">✕</button>
              </span>
            )}
            <button onClick={clearFilters} className="text-xs font-medium text-on-surface-variant hover:text-on-surface transition-colors underline underline-offset-2">
              Clear all filters
            </button>
          </div>
        )}

        <div className="w-full rounded-2xl bg-surface-container/40 backdrop-blur-xl p-4 lg:p-5 flex flex-col lg:flex-row gap-4 lg:items-center">
          <button
            type="button"
            onClick={() => setFilterOpen((o) => !o)}
            aria-expanded={filterOpen}
            className="flex items-center gap-2 shrink-0 text-left cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px] text-primary-fixed-dim" style={{ fontVariationSettings: "'FILL' 1" }}>tune</span>
            <span className="text-sm font-semibold text-on-surface">Filter by Fruit</span>
            <span
              className={`material-symbols-outlined text-[18px] text-on-surface-variant transition-transform duration-300 ${filterOpen ? "rotate-180" : ""}`}
              aria-hidden="true"
            >
              expand_more
            </span>
          </button>
          <div className={`${filterOpen ? "grid animate-fade-in-up" : "hidden"} flex-1 grid-cols-1 lg:grid-cols-2 gap-4`}>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">Have (up to {MAX_SLOTS})</span>
                {haveFilterItems.some(Boolean) && (
                  <button type="button" onClick={clearHaveFilter} className="text-[11px] text-status-error hover:text-status-error/80">Clear all</button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {haveFilterItems.map((slot, i) => (
                  <SlotButton key={i} slot={slot} index={i} onSelect={() => openItemSelector("haveFilter", i)} onRemove={() => removeHaveFilterItem(i)} />
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">Want (up to {MAX_SLOTS})</span>
                {wantFilterItems.some(Boolean) && (
                  <button type="button" onClick={clearWantFilter} className="text-[11px] text-status-error hover:text-status-error/80">Clear all</button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {wantFilterItems.map((slot, i) => (
                  <SlotButton key={i} slot={slot} index={i} onSelect={() => openItemSelector("wantFilter", i)} onRemove={() => removeWantFilterItem(i)} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
          {showForm && user && (
          <form onSubmit={handlePost} className="w-full rounded-2xl bg-surface-container/60 backdrop-blur-xl p-6 lg:p-8 animate-fade-in-up">
            <h2 className="text-2xl font-semibold text-on-surface mb-6">Create New Advertisement</h2>
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface-alt/40 border border-white/5">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-primary-container/30 text-primary-container">
                  {user?.username.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm text-on-surface-variant">Posting as <strong className="text-on-surface">{user?.username}</strong></span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-on-surface-variant">Offering (up to {MAX_SLOTS})</label>
                    {offeringSlots.some(Boolean) && (
                      <button type="button" onClick={() => clearSide("offering")} className="text-[11px] text-status-error hover:text-status-error/80">Clear all</button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {offeringSlots.map((slot, i) => (
                      <SlotButton key={i} slot={slot} index={i} onSelect={() => openItemSelector("offering", i)} onRemove={() => removeSlot("offering", i)} />
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-on-surface-variant">Requesting (up to {MAX_SLOTS})</label>
                    {requestingSlots.some(Boolean) && (
                      <button type="button" onClick={() => clearSide("requesting")} className="text-[11px] text-status-error hover:text-status-error/80">Clear all</button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {requestingSlots.map((slot, i) => (
                      <SlotButton key={i} slot={slot} index={i} onSelect={() => openItemSelector("requesting", i)} onRemove={() => removeSlot("requesting", i)} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium text-on-surface-variant">
                Server Link <span className="text-on-surface-variant/50">(optional)</span>
              </span>
              <input
                type="text"
                value={serverLink}
                onChange={(e) => setServerLink(e.target.value)}
                placeholder="https://www.roblox.com/share?code=..."
                aria-label="Blox Fruits server link"
                className="w-full bg-surface-alt border border-white/10 rounded-xl px-4 py-3 text-sm text-on-surface focus:outline-none focus:border-primary transition-colors"
              />
              <p className="text-xs text-on-surface-variant/60">
                In Blox Fruits, copy the server link from the share button (or Roblox join screen) so traders can join you in-game.
              </p>
            </label>
            {offeringText && requestingText && (
              <div className="rounded-2xl border border-white/5 bg-surface-container-low/40 p-5">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-[18px] text-primary-fixed-dim" aria-hidden="true">auto_awesome</span>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-on-surface-variant">Available Matches</h3>
                  <span className="text-[11px] text-on-surface-variant/50 ml-auto">Live</span>
                </div>
                {matchGroups.every((g) => g.ads.length === 0) ? (
                  <p className="text-sm text-on-surface-variant/70 py-4 text-center">No matching ads right now — post yours and check back!</p>
                ) : (
                  <div className="flex flex-col gap-4">
                    {matchGroups.map((group) => group.ads.length > 0 && (
                      <div key={group.key}>
                        <p className={`flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider mb-2 ${group.accent}`}>
                          <span className="material-symbols-outlined text-[14px]" aria-hidden="true">{group.icon}</span>
                          {group.label}
                          <span className="ml-auto bg-white/5 rounded-full px-2 py-0.5 text-on-surface-variant">{group.ads.length}</span>
                        </p>
                        <div className="flex flex-col gap-2">
                          {group.ads.slice(0, 6).map((ad) => (
                            <div key={ad.id} className="flex items-center gap-3 bg-surface-alt/50 rounded-xl p-3 border border-white/5">
                              <div className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 text-xs font-bold shrink-0" style={{ backgroundColor: getAvatarColor(ad.poster) + "20", color: getAvatarColor(ad.poster) }}>
                                {ad.poster.charAt(0).toUpperCase()}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                  <p className="text-xs font-medium text-on-surface truncate">{ad.poster}</p>
                                  <span className="text-[10px] text-on-surface-variant shrink-0">{timeAgo(ad.timestamp)}</span>
                                </div>
                                <p className="text-[11px] text-on-surface-variant truncate mt-0.5">
                                  <span className="text-accent-gold font-medium">{ad.offering}</span>
                                  <span className="mx-1 opacity-50">↔</span>
                                  <span className="font-medium text-primary">{ad.requesting}</span>
                                </p>
                              </div>
                              {ad.serverLink && (
                                <a href={ad.serverLink} target="_blank" rel="noopener noreferrer" className="shrink-0 px-3 py-2 rounded-lg bg-primary-container/15 text-primary-fixed hover:bg-primary-container/25 text-[11px] font-semibold transition-colors flex items-center gap-1">
                                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">sports_esports</span>
                                  Join
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
              <button type="button" onClick={() => { setShowForm(false); setOfferingSlots(Array(MAX_SLOTS).fill(null)); setRequestingSlots(Array(MAX_SLOTS).fill(null)); setServerLink(""); }}
                className="px-5 py-3 sm:py-2.5 rounded-lg bg-transparent text-on-surface-variant hover:text-on-surface hover:bg-white/5 text-sm font-medium">Cancel</button>
              <button type="submit" className="w-full sm:w-auto justify-center px-6 py-3 sm:py-2.5 rounded-lg bg-primary-container/10 text-primary-container hover:bg-primary-container/20 text-sm font-medium flex items-center">Submit Ad</button>
            </div>
          </form>
        )}
        {showForm && !user && (
          <div className="w-full rounded-2xl bg-surface-container/60 backdrop-blur-xl p-6 lg:p-8 animate-fade-in-up text-center">
            <p className="text-on-surface-variant">You must be signed in to post a trade ad.</p>
            <Link href="/login" className="mt-4 inline-block px-6 py-2.5 rounded-lg bg-primary-container/10 text-primary-container hover:bg-primary-container/20 text-sm font-medium">Sign In</Link>
          </div>
        )}

        {/* Ad list */}
        {adsLoading ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-60">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant animate-spin mb-4" style={{ fontVariationSettings: "'wght' 200" }}>progress_activity</span>
            <p className="text-sm text-on-surface-variant">Loading trade ads...</p>
          </div>
        ) : adsError ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-70">
            <span className="material-symbols-outlined text-5xl text-status-error mb-4" style={{ fontVariationSettings: "'wght' 200" }}>cloud_off</span>
            <p className="text-lg font-semibold text-on-surface-variant">Could not load trade ads</p>
            <p className="text-sm text-on-surface-variant/70 mt-1 max-w-sm text-center">{adsError}</p>
            <button onClick={fetchAds} className="mt-4 px-5 py-2.5 rounded-lg bg-primary-container/10 text-primary-container hover:bg-primary-container/20 text-sm font-medium">
              Retry
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-50">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4" style={{ fontVariationSettings: "'wght' 200" }}>inbox</span>
            <p className="text-2xl font-semibold text-on-surface-variant">No ads found</p>
            <p className="text-sm text-outline mt-2">Post a new advertisement to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {filtered.map((ad) => {
              const offeringItems = getItemInfos(ad.offering);
              const requestingItems = getItemInfos(ad.requesting);
              const isCompleted = ad.status === "completed";
              const color = getAvatarColor(ad.poster);

              return (
                <div key={ad.id} className={`group relative divine-ring rounded-2xl p-5 transition-all duration-300 ${
                  isCompleted ? "bg-surface-container-low/20 backdrop-blur-xl opacity-70 grayscale-[30%]" : "bg-surface-container-high/30 backdrop-blur-xl hover:bg-surface-container-high/50 hover:shadow-[0_0_45px_rgba(0,242,254,0.12)]"
                }`}>
                  <div className={`absolute inset-0 pointer-events-none border border-white/5 rounded-2xl ${!isCompleted ? "group-hover:border-primary-container/20 transition-colors" : ""}`} />
                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 text-sm font-bold" style={{ backgroundColor: color + "20", color }}>
                        {ad.poster.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-on-surface">{ad.poster}</p>
                        <div className="flex items-center gap-1">
                          <div className={`w-2 h-2 rounded-full ${isCompleted ? "bg-outline" : "bg-status-success shadow-[0_0_8px_rgba(0,230,118,0.5)]"}`} />
                          <span className="text-[10px] font-medium text-on-surface-variant uppercase tracking-wider">{isCompleted ? "Completed" : "Active"} &bull; {timeAgo(ad.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                    {isCompleted ? (
                      <span className="material-symbols-outlined text-[20px] text-on-surface-variant">check_circle</span>
                    ) : (
                      <button className="w-10 h-10 rounded-full hover:bg-white/5 flex items-center justify-center text-on-surface-variant transition-colors" aria-label="More options">
                        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">more_vert</span>
                      </button>
                    )}
                  </div>

                  {isCompleted ? (
                    <div className="flex items-center justify-between gap-4 mb-6 relative z-10">
                      <div className="flex-1 bg-surface-alt/20 rounded-xl p-3 border border-white/5"><p className="text-sm text-on-surface-variant truncate">{ad.offering}</p></div>
                      <span className="material-symbols-outlined text-xl text-on-surface-variant/30">sync_alt</span>
                      <div className="flex-1 bg-surface-alt/20 rounded-xl p-3 border border-white/5"><p className="text-sm text-on-surface-variant truncate">{ad.requesting}</p></div>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between gap-4 mb-6 relative z-10">
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-medium text-on-surface-variant uppercase tracking-wider mb-2">Offering</p>
                        <div className="grid grid-cols-2 gap-1.5">
                          {offeringItems.map((item, i) => (<SlotItem key={i} item={item} />))}
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-2xl text-primary-container/50 pt-6 animate-pulse">arrow_right_alt</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-medium text-on-surface-variant uppercase tracking-wider mb-2">Requesting</p>
                        <div className="grid grid-cols-2 gap-1.5">
                          {requestingItems.map((item, i) => (<SlotItem key={i} item={item} />))}
                        </div>
                      </div>
                    </div>
                  )}

                  {!isCompleted && ad.serverLink && (
                    <a
                      href={ad.serverLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary-container/10 border border-primary-container/25 hover:bg-primary-container/20 hover:border-primary-container/40 transition-all mb-4 relative z-10 group/server"
                    >
                      <span className="material-symbols-outlined text-[18px] text-primary-fixed" aria-hidden="true">sports_esports</span>
                      <span className="flex-1 min-w-0 text-xs text-on-surface-variant truncate">{ad.serverLink}</span>
                      <span className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary-container/20 text-primary-fixed text-[11px] font-semibold uppercase tracking-wider transition-colors group-hover/server:bg-primary-container/30">
                        Join Server
                        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">open_in_new</span>
                      </span>
                    </a>
                  )}

                  {!isCompleted && (
                    <div className="flex justify-between items-center pt-4 border-t border-white/5 relative z-10">
                      <span className="text-sm font-medium text-on-surface-variant">{ad.offersCount} Offers</span>
                      <div className="flex gap-2">
                        <button onClick={() => deleteAd(ad.id)} className="px-4 py-3 rounded-md text-status-error hover:bg-status-error/10 text-xs font-medium min-h-11">Delete</button>
                        <button className={`px-4 py-3 rounded-md text-xs font-medium transition-colors min-h-11 ${ad.offersCount > 0 ? "bg-white/5 hover:bg-white/10 text-on-surface" : "bg-white/5 text-on-surface opacity-50 cursor-not-allowed"}`}>View Offers</button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Item Selector Modal */}
      {showItemSelector && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-md" onClick={() => setShowItemSelector(false)} />
          <div className="relative w-full max-w-2xl bg-surface-container-high rounded-3xl border border-white/10 shadow-[0_32px_64px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col max-h-[calc(100dvh-2rem)] lg:max-h-[819px] divine-ring">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-container/10 blur-[90px] rounded-full animate-halo-pulse pointer-events-none" />
            <div className="p-5 sm:p-6 border-b border-white/5 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-on-surface">
                  {activeSide === "haveFilter" ? "Select Item — Filter Have" : activeSide === "wantFilter" ? "Select Item — Filter Want" : <>Select {activeSide} Item <span className="text-sm font-normal text-on-surface-variant ml-2">(Slot {activeSlot + 1})</span></>}
                </h2>
                <button onClick={() => setShowItemSelector(false)} aria-label="Close modal" className="p-2 hover:bg-white/5 rounded-full transition-colors cursor-pointer min-w-10 min-h-10 flex items-center justify-center">
                  <span className="material-symbols-outlined" aria-hidden="true">close</span>
                </button>
              </div>
              <input type="text" value={itemSearch} onChange={(e) => setItemSearch(e.target.value)} placeholder="Search items..."
                className="w-full bg-surface-alt border border-white/10 rounded-xl py-3 px-4 text-on-surface focus:outline-none focus:border-primary transition-colors text-base" autoFocus />
              <div className="flex gap-2 flex-wrap">
                {itemCategories.map((cat) => (
                  <button key={cat.key} onClick={() => setItemCategory(cat.key)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${itemCategory === cat.key ? "bg-primary text-on-primary" : "bg-white/5 text-on-surface-variant hover:bg-white/10"}`}>
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {filteredItems.map((item) => (
                <button key={item.id} onClick={() => selectItem(item)}
                  className="flex flex-col gap-2 p-4 bg-surface-alt rounded-2xl border border-white/5 hover:border-primary-container/50 hover:shadow-[0_0_25px_rgba(0,242,254,0.15)] transition-all cursor-pointer group text-left">
                  <div className="aspect-square rounded-xl bg-surface-container overflow-hidden flex items-center justify-center">
                    <img src={item.imageUrl} alt="" className="w-full h-full object-cover group-hover:scale-110 group-hover:drop-shadow-[0_0_18px_rgba(0,242,254,0.4)] transition-transform duration-500" />
                  </div>
                  <div className="text-sm font-medium text-on-surface truncate">{item.name}</div>
                  <div className="text-[11px] font-semibold text-accent-gold">{formatValue(item.valueBeli)}</div>
                  <p className="text-[10px] text-on-surface-variant leading-tight line-clamp-2">{item.description}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
