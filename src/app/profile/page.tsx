'use client';

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InventoryPanel from "@/components/InventoryPanel";
import { useAuth } from "@/context/AuthContext";

interface TradeAd {
  id: string;
  poster: string;
  offering: string;
  requesting: string;
  timestamp: number;
  status: "active" | "completed";
  offersCount: number;
}

interface Rating {
  id: string;
  username: string;
  score: number;
  comment: string;
  timestamp: number;
}

const EMOJIS = ["😡", "😞", "😐", "😊", "🔥"];
const LABELS = ["Terrible", "Poor", "Okay", "Good", "Excellent"];
const SCORE_COLORS = ["#ff5252", "#ff8a50", "#fed83a", "#00e676", "#00f2fe"];

function loadAds(): TradeAd[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem("bloxfruitsworth_trade_ads") || "[]"); }
  catch { return []; }
}

function loadRatings(): Rating[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem("bloxfruitsworth_ratings") || "[]"); }
  catch { return []; }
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

function getAccountAge(createdAt: string): string {
  if (!createdAt) return "Unknown";
  const created = new Date(createdAt);
  const now = new Date();
  const years = now.getFullYear() - created.getFullYear();
  const months = now.getMonth() - created.getMonth();
  const totalMonths = years * 12 + months;
  if (totalMonths < 12) return `${totalMonths} months`;
  const y = Math.floor(totalMonths / 12);
  const m = totalMonths % 12;
  return m > 0 ? `${y}y ${m}m` : `${y} years`;
}

export default function ProfilePage() {
  const { user, logout, isAuthenticated, loading } = useAuth();
  const [tab, setTab] = useState<"ads" | "ratings" | "inventory">("ads");
  const userAds = useMemo(() => {
    if (!user) return [];
    return loadAds().filter(a => a.poster.toLowerCase() === user.username.toLowerCase());
  }, [user]);
  const userRatings = useMemo(() => {
    if (!user) return [];
    return loadRatings().filter(r => r.username.toLowerCase() === user.username.toLowerCase());
  }, [user]);

  const avgRating = userRatings.length
    ? (userRatings.reduce((a, r) => a + r.score, 0) / userRatings.length)
    : 0;

  if (loading) {
    return (
      <main className="min-h-screen bg-background flex flex-col heavenly-bg">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-primary-container/30 border-t-primary-container animate-spin" />
            <p className="text-sm text-on-surface-variant">Loading profile...</p>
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
          <span className="material-symbols-outlined text-6xl text-on-surface-variant opacity-40">person_off</span>
          <h1 className="text-2xl font-bold text-on-surface text-glow">Not Signed In</h1>
          <p className="text-on-surface-variant text-sm">Sign in to view your profile.</p>
          <Link href="/login" className="btn-shine relative overflow-hidden px-6 py-2.5 rounded-lg bg-gradient-to-r from-primary-container via-primary to-accent-gold text-background text-sm font-semibold shadow-[0_0_20px_rgba(0,242,254,0.25)] hover:shadow-[0_0_30px_rgba(0,242,254,0.4)] transition-all">Sign In</Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background heavenly-bg">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 blur-[100px] rounded-full animate-halo-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-gold/5 blur-[80px] rounded-full animate-halo-pulse" style={{ animationDelay: "-2.5s" }} />
      </div>
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-12 relative z-10">
        <div className="divine-ring bg-surface-container/60 backdrop-blur-xl rounded-2xl p-8 border border-white/5 mb-8 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-52 h-52 bg-primary-container/10 blur-[80px] rounded-full animate-halo-pulse pointer-events-none" />
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative">
            <div className="relative">
              {user.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={`${user.username}'s avatar`}
                  className="w-24 h-24 rounded-2xl border-2 border-white/10 object-cover bg-surface-container"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-bold bg-primary-container/20 text-primary-container border-2 border-primary-container/30">
                  {user.username.charAt(0).toUpperCase()}
                </div>
              )}
              {user.hasVerifiedBadge && (
                <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-[#00A2FF] flex items-center justify-center shadow-[0_0_12px_rgba(0,162,255,0.6)]" title="Verified Roblox Account">
                  <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                  </svg>
                </div>
              )}
            </div>
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
                <h1 className="text-2xl font-bold text-on-surface">{user.displayName}</h1>
                {user.hasVerifiedBadge && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#00A2FF]/10 text-[#00A2FF] text-[10px] font-semibold uppercase tracking-wider w-fit mx-auto sm:mx-0">
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                    </svg>
                    Verified
                  </span>
                )}
              </div>
              <p className="text-sm text-on-surface-variant mb-1">@{user.username}</p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-on-surface-variant/60">
                <span>ID: {user.robloxId}</span>
                {user.createdAt && (
                  <>
                    <span className="w-1 h-1 rounded-full bg-on-surface-variant/30" />
                    <span>Account age: {getAccountAge(user.createdAt)}</span>
                    <span className="w-1 h-1 rounded-full bg-on-surface-variant/30" />
                    <span>Joined {new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  </>
                )}
              </div>
            </div>
            <button onClick={logout} className="shrink-0 px-4 py-2 rounded-lg bg-status-error/10 text-status-error hover:bg-status-error/20 text-sm font-medium transition-all">Log Out</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="glow-stat-card rounded-2xl p-6 text-center">
            <span className="corner-line topl"></span>
            <span className="corner-line leftl"></span>
            <span className="shine-ray"></span>
            <p className="text-3xl font-bold text-primary-container text-glow-cyan">{userAds.length}</p>
            <p className="text-sm text-on-surface-variant mt-1">Trade Ads</p>
          </div>
          <div className="glow-stat-card rounded-2xl p-6 text-center">
            <span className="corner-line topl"></span>
            <span className="corner-line leftl"></span>
            <span className="shine-ray"></span>
            <p className="text-3xl font-bold" style={{ color: avgRating > 0 ? SCORE_COLORS[Math.round(avgRating) - 1] : 'inherit', textShadow: avgRating > 0 ? `0 0 18px ${SCORE_COLORS[Math.round(avgRating) - 1]}66` : undefined }}>
              {avgRating > 0 ? avgRating.toFixed(1) : "—"}
            </p>
            <p className="text-sm text-on-surface-variant mt-1">Avg Rating</p>
          </div>
          <div className="glow-stat-card rounded-2xl p-6 text-center">
            <span className="corner-line topl"></span>
            <span className="corner-line leftl"></span>
            <span className="shine-ray"></span>
            <p className="text-3xl font-bold text-primary-container text-glow-cyan">{userRatings.length}</p>
            <p className="text-sm text-on-surface-variant mt-1">Reviews Given</p>
          </div>
        </div>

        <div className="flex gap-2 mb-6 flex-wrap">
          <button onClick={() => setTab("ads")} className={`btn-shine relative overflow-hidden px-5 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${tab === "ads" ? "bg-gradient-to-r from-primary-container/30 via-primary/20 to-accent-gold/20 text-primary-container border border-primary-container/40 shadow-[0_0_20px_rgba(0,242,254,0.15)]" : "bg-surface-container-low border border-white/5 text-on-surface-variant hover:text-on-surface"}`}>
            My Trade Ads ({userAds.length})
          </button>
          <button onClick={() => setTab("ratings")} className={`btn-shine relative overflow-hidden px-5 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${tab === "ratings" ? "bg-gradient-to-r from-primary-container/30 via-primary/20 to-accent-gold/20 text-primary-container border border-primary-container/40 shadow-[0_0_20px_rgba(0,242,254,0.15)]" : "bg-surface-container-low border border-white/5 text-on-surface-variant hover:text-on-surface"}`}>
            My Reviews ({userRatings.length})
          </button>
          <button onClick={() => setTab("inventory")} className={`btn-shine relative overflow-hidden px-5 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${tab === "inventory" ? "bg-gradient-to-r from-primary-container/30 via-primary/20 to-accent-gold/20 text-primary-container border border-primary-container/40 shadow-[0_0_20px_rgba(0,242,254,0.15)]" : "bg-surface-container-low border border-white/5 text-on-surface-variant hover:text-on-surface"}`}>
            My Inventory
          </button>
        </div>

        {tab === "inventory" && (
          <InventoryPanel userId={user.robloxId} username={user.username} />
        )}

        {tab === "ads" && (
          userAds.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 opacity-50">
              <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4" style={{ fontVariationSettings: "'wght' 200" }}>campaign</span>
              <p className="text-xl font-semibold text-on-surface-variant">No trade ads yet</p>
              <Link href="/trading" className="mt-2 text-sm text-primary hover:text-primary-fixed transition-colors">Post your first ad</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {userAds.map(ad => (
                <div key={ad.id} className="divine-ring bg-surface-container-low/40 backdrop-blur-sm rounded-xl p-5 border border-white/5 flex items-center justify-between transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,242,254,0.08)]">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-on-surface truncate">{ad.offering} ↔ {ad.requesting}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className={`w-2 h-2 rounded-full ${ad.status === "active" ? "bg-status-success" : "bg-outline"}`} />
                      <span className="text-xs text-on-surface-variant capitalize">{ad.status} &bull; {timeAgo(ad.timestamp)}</span>
                    </div>
                  </div>
                  <span className="text-xs text-on-surface-variant">{ad.offersCount} offers</span>
                </div>
              ))}
            </div>
          )
        )}

        {tab === "ratings" && (
          userRatings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 opacity-50">
              <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4" style={{ fontVariationSettings: "'wght' 200" }}>rate_review</span>
              <p className="text-xl font-semibold text-on-surface-variant">No reviews yet</p>
              <Link href="/rate" className="mt-2 text-sm text-primary hover:text-primary-fixed transition-colors">Rate the market</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {userRatings.map(r => (
                <div key={r.id} className="divine-ring bg-surface-container-low/40 backdrop-blur-sm rounded-xl p-5 border border-white/5 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,242,254,0.08)]">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{EMOJIS[r.score - 1]}</span>
                      <span className="text-sm font-medium" style={{ color: SCORE_COLORS[r.score - 1] }}>{LABELS[r.score - 1]}</span>
                    </div>
                    <span className="text-xs text-on-surface-variant">{new Date(r.timestamp).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  </div>
                  {r.comment && <p className="text-sm text-on-surface-variant">{r.comment}</p>}
                </div>
              ))}
            </div>
          )
        )}
      </div>
      <Footer />
    </main>
  );
}
