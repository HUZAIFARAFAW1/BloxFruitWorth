'use client';

import { useState, useMemo } from "react";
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
}

const MAX_SLOTS = 4;
const STORAGE_KEY = "bloxfruitsworth_trade_ads";
const allItems: TradeItem[] = itemsData.items;

const itemCategories = [
  { key: "all", label: "All" },
  { key: "Physical Fruits", label: "Fruits" },
  { key: "Perm Fruits", label: "Perm Fruits" },
  { key: "Gamepasses", label: "Gamepasses" },
  { key: "Fruit Skins", label: "Fruit Skins" },
];

function loadAds(): TradeAd[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAds(ads: TradeAd[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ads));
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
  const [ads, setAds] = useState<TradeAd[]>(() => loadAds());
  const [showForm, setShowForm] = useState(false);
  const [offeringSlots, setOfferingSlots] = useState<(TradeItem | null)[]>(Array(MAX_SLOTS).fill(null));
  const [requestingSlots, setRequestingSlots] = useState<(TradeItem | null)[]>(Array(MAX_SLOTS).fill(null));
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const [showItemSelector, setShowItemSelector] = useState(false);
  const [activeSide, setActiveSide] = useState<"offering" | "requesting">("offering");
  const [activeSlot, setActiveSlot] = useState(0);
  const [itemSearch, setItemSearch] = useState("");
  const [itemCategory, setItemCategory] = useState("all");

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

  function openItemSelector(side: "offering" | "requesting", slotIndex: number) {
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
    } else {
      const newSlots = [...requestingSlots];
      newSlots[activeSlot] = item;
      setRequestingSlots(newSlots);
    }
    setShowItemSelector(false);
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

  function handlePost(e: React.FormEvent) {
    e.preventDefault();
    if (!user || !offeringText || !requestingText) return;
    const newAd: TradeAd = {
      id: crypto.randomUUID(),
      poster: user.username,
      offering: offeringText,
      requesting: requestingText,
      timestamp: Date.now(),
      status: "active",
      offersCount: 0,
    };
    const updated = [newAd, ...ads];
    setAds(updated);
    saveAds(updated);
    setOfferingSlots(Array(MAX_SLOTS).fill(null));
    setRequestingSlots(Array(MAX_SLOTS).fill(null));
    setShowForm(false);
  }

  function deleteAd(id: string) {
    const updated = ads.filter(a => a.id !== id);
    setAds(updated);
    saveAds(updated);
  }

  const filtered = filter === "all" ? ads : ads.filter(a => a.status === filter);
  const allCount = ads.length;
  const activeCount = ads.filter(a => a.status === "active").length;

  return (
    <main className="min-h-screen bg-background pt-16">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/4 left-[-10%] w-[40vw] h-[40vw] rounded-full bg-primary-container opacity-[0.03] blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-[-10%] w-[30vw] h-[30vw] rounded-full bg-secondary opacity-[0.02] blur-[80px]"></div>
      </div>

      <Navbar />

      <div className="w-full max-w-7xl mx-auto px-4 lg:px-12 py-8 lg:py-12 flex flex-col gap-8 relative z-10">
        {/* Header */}
        <div className="relative w-full rounded-2xl bg-surface-container-high/40 backdrop-blur-2xl p-6 lg:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-2xl" />
          <div className="flex flex-col gap-2 z-10">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary-fixed-dim text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>currency_exchange</span>
              <h1 className="text-3xl font-bold tracking-tight text-on-surface">Trade Ads</h1>
            </div>
            <p className="text-sm text-on-surface-variant max-w-lg leading-relaxed">Post trade ads with up to 4 items per side. Find the perfect deal.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 z-10 w-full md:w-auto">
            <div className="flex items-center bg-surface-alt/50 rounded-lg p-1 backdrop-blur-md">
              {(["all", "active", "completed"] as const).map((f) => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-4 py-3 rounded-md text-sm font-medium transition-all min-h-11 ${
                    filter === f ? "bg-surface-tint/10 text-primary-fixed" : "text-on-surface-variant hover:text-on-surface"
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

        {/* Form */}
          {showForm && user && (
          <form onSubmit={handlePost} className="w-full rounded-2xl bg-surface-container/60 backdrop-blur-xl p-6 lg:p-8 animate-fade-in-up">
            <h3 className="text-2xl font-semibold text-on-surface mb-6">Create New Advertisement</h3>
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
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => { setShowForm(false); setOfferingSlots(Array(MAX_SLOTS).fill(null)); setRequestingSlots(Array(MAX_SLOTS).fill(null)); }}
                className="px-5 py-2.5 rounded-lg bg-transparent text-on-surface-variant hover:text-on-surface hover:bg-white/5 text-sm font-medium">Cancel</button>
              <button type="submit" className="px-6 py-2.5 rounded-lg bg-primary-container/10 text-primary-container hover:bg-primary-container/20 text-sm font-medium">Submit Ad</button>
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
        {filtered.length === 0 ? (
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
                <div key={ad.id} className={`group relative rounded-2xl p-5 transition-all duration-300 ${
                  isCompleted ? "bg-surface-container-low/20 backdrop-blur-xl opacity-70 grayscale-[30%]" : "bg-surface-container-high/30 backdrop-blur-xl hover:bg-surface-container-high/50"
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
          <div className="relative w-full max-w-2xl bg-surface-container-high rounded-3xl border border-white/10 shadow-[0_32px_64px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col max-h-[819px]">
            <div className="p-6 border-b border-white/5 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold text-on-surface">Select {activeSide} Item <span className="text-sm font-normal text-on-surface-variant ml-2">(Slot {activeSlot + 1})</span></h3>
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
                  className="flex flex-col gap-2 p-4 bg-surface-alt rounded-2xl border border-white/5 hover:border-primary/50 transition-all cursor-pointer group text-left">
                  <div className="aspect-square rounded-xl bg-surface-container overflow-hidden flex items-center justify-center">
                    <img src={item.imageUrl} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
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
