import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Starfield from "@/components/Starfield";
import SplineScene from "@/components/SplineScene";

export const metadata: Metadata = {
  title: "Giveaways — Blox Fruits Community Events | BloxFruitsWorth",
  description: "Join Blox Fruits giveaways and win free fruits, gamepasses, and more. Community-hosted events with real prizes. Coming soon!",
  robots: { index: false, follow: false },
  alternates: { canonical: "/giveaways" },
};

export default function GiveawaysPage() {
  return (
    <main className="min-h-screen bg-background text-on-surface flex flex-col heavenly-bg relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Starfield />
      </div>
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-primary-container/10 blur-[140px] rounded-full animate-aurora-drift pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-tertiary-container/10 blur-[140px] rounded-full animate-aurora-drift pointer-events-none" style={{ animationDelay: "-8s" }}></div>
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16 gap-8 relative z-10">
        <div className="divine-ring glass-card rounded-[40px] p-10 sm:p-16 flex flex-col items-center text-center max-w-2xl relative overflow-hidden">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-40 bg-accent-gold/[0.08] blur-[90px] rounded-full animate-halo-pulse pointer-events-none" />
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 mb-8">
            <div className="absolute inset-0 bg-primary-container/20 blur-[80px] rounded-full animate-halo-pulse pointer-events-none"></div>
            <div className="absolute inset-2 rounded-full border border-white/10 glass-card animate-halo-pulse"></div>
            <SplineScene className="p-4" ariaLabel="3D giveaway prize orb" />
          </div>
          <span className="section-kicker inline-flex items-center gap-2 mb-4">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent-gold opacity-60 animate-ping"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-gold"></span>
            </span>
            Community Events
          </span>
          <h1 className="text-5xl sm:text-6xl font-black tracking-tight text-glow mb-5">
            <span className="bg-gradient-to-r from-primary-container via-accent-gold to-secondary-container bg-clip-text text-transparent">Giveaways</span>
          </h1>
          <p className="text-lg text-on-surface/85 max-w-lg leading-relaxed mb-10">
            Epic fruit giveaways are on the way. Win mythical fruits, gamepasses, and exclusive prizes — hosted by the community, for the community.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="btn-shine w-full sm:w-auto justify-center px-8 py-4 bg-gradient-to-r from-primary-container to-primary-fixed text-on-primary-container text-sm font-semibold rounded-xl hover:scale-105 transition-all shadow-[0_0_35px_rgba(0,242,254,0.35)] inline-flex items-center gap-2"
            >
              <span className="material-symbols-outlined">notifications_active</span>
              Notify Me
            </Link>
            <a
              href="https://discord.gg/bloxworth"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto justify-center px-8 py-4 bg-white/5 text-on-surface text-sm font-semibold rounded-xl border border-white/10 hover:border-accent-gold/50 hover:shadow-[0_0_35px_rgba(255,215,0,0.2)] transition-all inline-flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-accent-gold">hub</span>
              Join Discord
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
