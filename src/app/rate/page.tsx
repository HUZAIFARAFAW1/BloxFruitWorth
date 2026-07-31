'use client';

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { useAuth } from "@/context/AuthContext";

interface Rating {
  id: string;
  username: string;
  score: number;
  comment: string;
  timestamp: number;
}

const STORAGE_KEY = "bloxfruitsworth_ratings";
const EMOJIS = ["😡", "😞", "😐", "😊", "🔥"];
const LABELS = ["Terrible", "Poor", "Okay", "Good", "Excellent"];
const SCORE_COLORS = ["#ff5252", "#ff8a50", "#fed83a", "#00e676", "#00f2fe"];
const RATINGS_PER_PAGE = 10;

function loadRatings(): Rating[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch { return []; }
}

function saveRatings(ratings: Rating[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ratings));
}

function CircularProgress({ value, size = 120, strokeWidth = 8, color }: { value: number; size?: number; strokeWidth?: number; color: string }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 5) * circumference;

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth} />
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        className="transition-all duration-1000 ease-out"
      />
    </svg>
  );
}

export default function RatePage() {
  const { user } = useAuth();
  const [ratings, setRatings] = useState<Rating[]>(() => loadRatings());
  const [score, setScore] = useState(0);
  const [comment, setComment] = useState("");
  const [hoverScore, setHoverScore] = useState(0);
  const [sortBy, setSortBy] = useState<"newest" | "highest" | "lowest">("newest");
  const [page, setPage] = useState(1);

  function handleSortChange(newSort: typeof sortBy) {
    setSortBy(newSort);
    setPage(1);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user || score === 0) return;
    const newRating: Rating = {
      id: crypto.randomUUID(),
      username: user.username,
      score,
      comment: comment.trim(),
      timestamp: Date.now(),
    };
    const updated = [newRating, ...ratings];
    setRatings(updated);
    saveRatings(updated);
    setScore(0);
    setComment("");
  }

  const avg = ratings.length ? (ratings.reduce((a, r) => a + r.score, 0) / ratings.length) : 0;
  const avgColor = SCORE_COLORS[Math.round(avg) - 1] || SCORE_COLORS[2];
  const avgEmoji = EMOJIS[Math.round(avg) - 1] || "😐";

  const sorted = useMemo(() => {
    const copy = [...ratings];
    switch (sortBy) {
      case "highest": return copy.sort((a, b) => b.score - a.score || b.timestamp - a.timestamp);
      case "lowest": return copy.sort((a, b) => a.score - b.score || b.timestamp - a.timestamp);
      default: return copy.sort((a, b) => b.timestamp - a.timestamp);
    }
  }, [ratings, sortBy]);

  const totalPages = Math.ceil(sorted.length / RATINGS_PER_PAGE);
  const paged = sorted.slice((page - 1) * RATINGS_PER_PAGE, page * RATINGS_PER_PAGE);

  const scoreCounts = useMemo(() => {
    const counts = [0, 0, 0, 0, 0];
    ratings.forEach(r => { if (r.score >= 1 && r.score <= 5) counts[r.score - 1]++; });
    return counts;
  }, [ratings]);

  return (
    <main className="min-h-screen bg-background text-on-surface heavenly-bg overflow-x-hidden relative">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-gold/5 blur-[80px] rounded-full" />
      </div>
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-12 relative z-10">
        <Reveal delay={0}>
          <div className="flex items-center gap-3 mb-10">
            <div className="relative shrink-0">
              <span className="absolute -inset-1 bg-primary-container/40 blur-md rounded-full animate-halo-pulse"></span>
              <div className="relative w-2 h-10 bg-primary-container rounded-full"></div>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-glow">
                <span className="bg-gradient-to-r from-primary-container via-primary to-accent-gold bg-clip-text text-transparent">Rate the Market</span>
              </h1>
              <p className="text-sm text-on-surface-variant">Share your experience with Blox Fruits trading.</p>
            </div>
          </div>
        </Reveal>

        {/* Stats Overview */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="glow-stat-card rounded-2xl p-6 flex flex-col items-center justify-center gap-3">
              <span className="corner-line topl"></span>
              <span className="corner-line leftl"></span>
              <span className="shine-ray"></span>
              <div className="relative flex items-center justify-center">
                <CircularProgress value={Math.round(avg)} size={110} strokeWidth={7} color={avgColor} />
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl">{avgEmoji}</span>
                </div>
              </div>
              <div className="text-center">
                <span className="text-2xl font-bold" style={{ color: avgColor, textShadow: `0 0 18px ${avgColor}66` }}>{avg.toFixed(1)}</span>
                <span className="text-sm text-on-surface-variant ml-1">/ 5</span>
              </div>
              <p className="text-xs text-on-surface-variant">{ratings.length} {ratings.length === 1 ? "review" : "reviews"}</p>
            </div>

            <div className="md:col-span-2 glow-stat-card rounded-2xl p-6">
              <span className="corner-line topl"></span>
              <span className="corner-line leftl"></span>
              <span className="shine-ray"></span>
              <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-4">Score Distribution</p>
              <div className="flex flex-col gap-2">
                {[5, 4, 3, 2, 1].map((n) => {
                  const count = scoreCounts[n - 1];
                  const pct = ratings.length ? (count / ratings.length) * 100 : 0;
                  return (
                    <div key={n} className="flex items-center gap-3">
                      <span className="text-xs font-medium text-on-surface-variant w-4 text-right">{n}</span>
                      <span className="text-xs">{EMOJIS[n - 1]}</span>
                      <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${pct}%`, backgroundColor: SCORE_COLORS[n - 1] }}
                        />
                      </div>
                      <span className="text-xs text-on-surface-variant w-8 text-right">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Submit Form */}
        <Reveal delay={200}>
          <form onSubmit={handleSubmit} className="divine-ring bg-surface-container/60 backdrop-blur-xl rounded-2xl p-6 lg:p-8 border border-white/5 mb-10">
            <h2 className="text-xl font-semibold text-on-surface mb-6">
              Leave a <span className="text-sheen">Review</span>
            </h2>
            <div className="flex flex-col gap-5">
              {user && (
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-surface-alt/40 border border-white/5">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold bg-primary-container/30 text-primary-container">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm text-on-surface-variant">Reviewing as <strong className="text-on-surface">{user.username}</strong></span>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">Your Rating</label>
                <div className="flex gap-1.5 items-center">
                  {[1, 2, 3, 4, 5].map((n) => {
                    const active = (hoverScore || score) >= n;
                    return (
                      <button
                        key={n} type="button"
                        onClick={() => setScore(n)}
                        onMouseEnter={() => setHoverScore(n)}
                        onMouseLeave={() => setHoverScore(0)}
                        className={`text-2xl p-2.5 rounded-xl transition-all duration-200 ${
                          active
                            ? "scale-110 shadow-[0_0_20px_rgba(0,242,254,0.2)] bg-white/5"
                            : "opacity-40 grayscale hover:opacity-70"
                        }`}
                      >
                        {EMOJIS[n - 1]}
                      </button>
                    );
                  })}
                  <span className="text-sm font-medium text-on-surface-variant ml-3 min-w-[100px]">
                    {score > 0 ? (
                      <span style={{ color: SCORE_COLORS[score - 1] }}>{LABELS[score - 1]}</span>
                    ) : "Tap to rate"}
                  </span>
                </div>
              </div>

              <textarea
                value={comment} onChange={e => setComment(e.target.value)} rows={3}
                className="w-full bg-surface-alt/80 rounded-xl py-3.5 px-4 text-sm text-on-surface border border-white/5 focus:outline-none focus:ring-1 focus:ring-primary-container/50 resize-none placeholder:text-on-surface-variant/40"
                placeholder="Share your thoughts... (optional)"
              />

              <div className="flex justify-end">
                {user ? (
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary-container/20 to-primary-container/10 text-primary-container hover:from-primary-container/30 hover:to-primary-container/20 text-sm font-medium transition-all border border-primary-container/20 hover:border-primary-container/40"
                  >
                    Submit Review
                  </button>
                ) : (
                  <Link
                    href="/login"
                    className="px-8 py-3 rounded-xl bg-gradient-to-r from-primary-container/20 to-primary-container/10 text-primary-container hover:from-primary-container/30 hover:to-primary-container/20 text-sm font-medium transition-all border border-primary-container/20 hover:border-primary-container/40"
                  >
                    Sign In to Review
                  </Link>
                )}
              </div>
            </div>
          </form>
        </Reveal>

        {/* Reviews Section */}
        <Reveal delay={300}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-on-surface">
              Reviews
              {ratings.length > 0 && <span className="text-sm font-normal text-on-surface-variant ml-2">({ratings.length})</span>}
            </h2>
            <select
              value={sortBy}
              onChange={e => handleSortChange(e.target.value as typeof sortBy)}
              className="bg-surface-alt/80 border border-white/10 rounded-xl py-2 px-4 text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary-container/50 appearance-none cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="highest">Highest Rated</option>
              <option value="lowest">Lowest Rated</option>
            </select>
          </div>
        </Reveal>

        {paged.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-50">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4" style={{ fontVariationSettings: "'wght' 200" }}>
              rate_review
            </span>
            <p className="text-xl font-semibold text-on-surface-variant">No reviews yet</p>
            <p className="text-sm text-on-surface-variant/60 mt-1">Be the first to share your experience.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {paged.map((r, i) => (
              <Reveal key={r.id} delay={i * 30}>
                <div className="group divine-ring bg-surface-container-low/40 backdrop-blur-sm rounded-xl p-5 border border-white/5 hover:border-primary-container/30 hover:shadow-[0_0_30px_rgba(0,242,254,0.1)] transition-all duration-300">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
                        style={{ backgroundColor: SCORE_COLORS[r.score - 1] + "20", color: SCORE_COLORS[r.score - 1] }}
                      >
                        {r.username.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-on-surface">{r.username}</p>
                        <p className="text-[10px] text-on-surface-variant/60">{new Date(r.timestamp).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-lg">{EMOJIS[r.score - 1]}</span>
                      <span className="text-xs font-semibold" style={{ color: SCORE_COLORS[r.score - 1] }}>{LABELS[r.score - 1]}</span>
                    </div>
                  </div>
                  {r.comment && (
                    <p className="text-sm text-on-surface-variant ml-12 mt-1 leading-relaxed">{r.comment}</p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-3 lg:p-2 rounded-lg bg-surface-container-low border border-white/5 text-on-surface-variant hover:text-on-surface disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`w-11 h-11 lg:w-9 lg:h-9 rounded-lg text-sm font-medium transition-all ${
                  page === i + 1
                    ? "bg-primary-container/20 text-primary-container border border-primary-container/30"
                    : "bg-surface-container-low border border-white/5 text-on-surface-variant hover:text-on-surface hover:bg-white/5"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-3 lg:p-2 rounded-lg bg-surface-container-low border border-white/5 text-on-surface-variant hover:text-on-surface disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}
