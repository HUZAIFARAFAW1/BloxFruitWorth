import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Starfield from "@/components/Starfield";

export const metadata: Metadata = {
  title: "Top Donators — Supporters of BloxFruitsWorth",
  description: "Meet the legends who support BloxFruitsWorth. The top donators hall of fame. Coming soon!",
  robots: { index: false, follow: false },
  alternates: { canonical: "/donators" },
};

const podiumPlaceholders = [
  { rank: 2, label: "Runner Up", icon: "workspace_premium", accent: "text-on-surface-variant", tile: "bg-surface-container-highest" },
  { rank: 1, label: "Top Donator", icon: "military_tech", accent: "text-accent-gold", tile: "bg-gradient-to-b from-accent-gold/20 to-transparent" },
  { rank: 3, label: "Bronze", icon: "emoji_events", accent: "text-[#CD7F32]", tile: "bg-surface-container-highest" },
];

export default function DonatorsPage() {
  return (
    <main className="min-h-screen bg-background text-on-surface heavenly-bg relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Starfield />
      </div>
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent-gold/5 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-primary/5 blur-[80px] rounded-full" />
      </div>
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 py-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-container/10 rounded-full border border-primary-container/25 shadow-[0_0_25px_rgba(0,242,254,0.2)] mb-8">
          <span className="relative flex w-2 h-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-primary-container opacity-60 animate-ping"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-container"></span>
          </span>
          <span className="font-label-md text-label-md text-primary-container uppercase tracking-widest">Coming Soon</span>
        </div>
        <h1 className="text-5xl sm:text-6xl font-black tracking-tight text-glow mb-4 text-center">
          <span className="bg-gradient-to-r from-accent-gold via-tertiary-container to-primary-container bg-clip-text text-transparent">Donators</span>
        </h1>
        <p className="text-on-surface/80 text-center max-w-md text-lg leading-relaxed mb-14">
          Support BloxFruitsWorth and get recognized. The hall of legends is being forged.
        </p>

        <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-3xl w-full">
          {podiumPlaceholders.map((p) => (
            <div key={p.rank} className="flex flex-col items-center gap-4">
              <div className={`w-full aspect-square rounded-3xl ${p.tile} border border-white/10 flex flex-col items-center justify-center gap-2 glass-card hover:border-primary-container/40 transition-all duration-300 hover:-translate-y-1`}>
                <span className={`material-symbols-outlined text-4xl sm:text-5xl ${p.accent} drop-shadow-[0_0_15px_rgba(255,215,0,0.4)]`} style={{ fontVariationSettings: "'FILL' 1" }}>
                  {p.icon}
                </span>
                <span className={`text-xs font-semibold uppercase tracking-wider ${p.accent}`}>#{p.rank}</span>
              </div>
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-on-surface-variant">{p.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3">
          <p className="text-sm text-on-surface-variant/70">Want to claim your spot at the top?</p>
          <Link
            href="https://discord.gg/bloxworth"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-accent-gold to-tertiary-container text-on-tertiary text-sm font-bold rounded-xl hover:scale-105 transition-all shadow-[0_0_35px_rgba(255,215,0,0.3)]"
          >
            <span className="material-symbols-outlined">favorite</span>
            Become a Donator
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  );
}
