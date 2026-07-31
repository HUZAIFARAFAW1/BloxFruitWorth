import Link from "next/link";
import AuroraFlux from "@/components/ui/aurora-flux";
import Starfield from "@/components/Starfield";
import SplineScene from "@/components/SplineScene";
import CountUp from "@/components/CountUp";

const stats = [
  { value: 42, suffix: "", label: "Fruits Tracked", gradient: "from-accent-gold to-tertiary-container", glow: "text-glow-gold" },
  { value: null, staticText: "Live", label: "Community Sourced", gradient: "from-primary-container to-primary", glow: "text-glow-cyan" },
  { value: null, staticText: "24/7", label: "Updated", gradient: "from-secondary-container to-secondary", glow: "text-glow-pink" },
];

export default function Hero() {
  return (
    <section className="relative w-full px-6 lg:px-8 py-16 sm:py-24 lg:py-28 flex flex-col lg:flex-row items-center gap-10 sm:gap-12 lg:gap-16 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <AuroraFlux fullScreen={false} className="opacity-35" />
      </div>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Starfield />
      </div>
      <div className="absolute inset-0 hero-scrim pointer-events-none" aria-hidden="true"></div>
      <div className="absolute -top-32 -left-32 w-[480px] h-[480px] bg-primary-container/15 rounded-full blur-[140px] animate-aurora-drift pointer-events-none"></div>
      <div className="absolute top-1/3 -right-40 w-[420px] h-[420px] bg-secondary-container/15 rounded-full blur-[130px] animate-aurora-drift pointer-events-none" style={{ animationDelay: "-6s" }}></div>
      <div className="absolute -bottom-40 left-1/3 w-[520px] h-[520px] bg-tertiary-container/10 rounded-full blur-[150px] animate-aurora-drift pointer-events-none" style={{ animationDelay: "-12s" }}></div>

      <div className="relative z-10 flex-1 space-y-7 sm:space-y-8">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 glass-card rounded-full animate-fade-in-up border-primary-container/30 shadow-[0_0_28px_rgba(0,242,254,0.25)]">
          <span className="relative flex w-2.5 h-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-primary-container opacity-60 animate-ping"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-container shadow-[0_0_10px_rgba(0,242,254,0.9)]"></span>
          </span>
          <span className="text-label-sm sm:text-label-md text-primary uppercase tracking-widest font-bold text-glow-cyan">Powered by Cosmic Values</span>
        </div>
        <h1 className="text-[42px] sm:text-[58px] lg:text-[86px] leading-[1.04] sm:leading-[0.95] font-extrabold tracking-tighter animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
          <span className="bg-gradient-to-r from-[#9ff9ff] via-primary to-[#8ff0ff] bg-clip-text text-transparent text-glow-cyan drop-shadow-[0_0_45px_rgba(0,242,254,0.4)]">
            Blox Fruits
          </span>{" "}
          <br />
          <span className="text-sheen text-glow">Values</span>
        </h1>
        <p className="max-w-xl text-body-md sm:text-body-lg text-on-surface/85 leading-relaxed text-glow animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          The ultimate hub for Blox Fruits trading. Real-time data, community-driven insights, and the most accurate market analysis in the galaxy.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <Link
            href="/values"
            className="btn-shine group w-full sm:w-auto justify-center px-7 sm:px-9 py-4 sm:py-4.5 bg-primary-container/20 hover:bg-primary-container/30 text-primary text-label-md rounded-xl transition-all hover:scale-105 border border-primary-container/50 backdrop-blur-md inline-flex items-center gap-2 min-h-11 shadow-[0_0_35px_rgba(0,242,254,0.35)] hover:shadow-[0_0_60px_rgba(0,242,254,0.55)]"
          >
            EXPLORE VALUES
            <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">arrow_forward</span>
          </Link>
          <Link
            href="/items"
            className="group w-full sm:w-auto justify-center px-7 sm:px-9 py-4 sm:py-4.5 bg-white/5 hover:bg-white/10 text-on-surface text-label-md rounded-xl transition-all border border-white/10 hover:border-accent-gold/50 inline-flex items-center gap-2 min-h-11 hover:shadow-[0_0_40px_rgba(255,215,0,0.2)]"
          >
            VIEW CATALOG
            <span className="material-symbols-outlined text-lg text-accent-gold transition-transform group-hover:translate-x-1">inventory_2</span>
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-5 sm:gap-10 pt-6 sm:pt-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          <div className="flex flex-col">
            <span className={`text-3xl sm:text-4xl font-extrabold bg-gradient-to-r ${stats[0].gradient} bg-clip-text text-transparent ${stats[0].glow}`}>
              <CountUp target={stats[0].value!} />
            </span>
            <span className="text-label-sm text-on-surface-variant uppercase tracking-wide">{stats[0].label}</span>
          </div>
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-primary-container/70 to-transparent shadow-[0_0_10px_rgba(0,242,254,0.5)]"></div>
          <div className="flex flex-col">
            <span className={`text-3xl sm:text-4xl font-extrabold bg-gradient-to-r ${stats[1].gradient} bg-clip-text text-transparent ${stats[1].glow}`}>{stats[1].staticText}</span>
            <span className="text-label-sm text-on-surface-variant uppercase tracking-wide">{stats[1].label}</span>
          </div>
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-primary-container/70 to-transparent shadow-[0_0_10px_rgba(0,242,254,0.5)]"></div>
          <div className="flex flex-col">
            <span className={`text-3xl sm:text-4xl font-extrabold bg-gradient-to-r ${stats[2].gradient} bg-clip-text text-transparent ${stats[2].glow}`}>{stats[2].staticText}</span>
            <span className="text-label-sm text-on-surface-variant uppercase tracking-wide">{stats[2].label}</span>
          </div>
        </div>
      </div>

      <div className="lg:hidden relative z-10 w-full max-w-[260px] mx-auto">
        <div className="relative aspect-square">
          <div className="absolute inset-0 bg-primary-container/20 blur-[90px] rounded-full animate-halo-pulse pointer-events-none"></div>
          <div className="absolute inset-4 rounded-full border border-white/10 glass-card"></div>
          <SplineScene className="p-3" ariaLabel="3D Blox Fruits orb" />
        </div>
      </div>

      <div className="hidden lg:flex relative z-10 w-[420px] h-[420px] xl:w-[460px] xl:h-[460px] shrink-0 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-primary-container/15 blur-[110px] animate-halo-pulse pointer-events-none"></div>
        <div className="absolute inset-6 rounded-full border border-white/10 glass-card animate-halo-pulse"></div>
        <div className="absolute inset-0 rounded-full animate-orbit-spin pointer-events-none" aria-hidden="true">
          <span className="absolute top-1/2 -left-2 w-3.5 h-3.5 rounded-full bg-primary-container shadow-[0_0_18px_rgba(0,242,254,0.9)]"></span>
          <span className="absolute top-1/2 -right-2 w-3.5 h-3.5 rounded-full bg-tertiary-container shadow-[0_0_18px_rgba(254,216,58,0.9)]"></span>
        </div>
        <div className="absolute inset-0 rounded-full animate-orbit-spin pointer-events-none" style={{ animationDirection: "reverse", animationDuration: "30s" }} aria-hidden="true">
          <span className="absolute top-6 left-1/2 w-2.5 h-2.5 rounded-full bg-secondary-container shadow-[0_0_14px_rgba(255,74,141,0.9)]"></span>
          <span className="absolute bottom-6 left-1/2 w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_14px_rgba(224,253,255,0.9)]"></span>
        </div>
        <SplineScene className="p-8 animate-float-slow" ariaLabel="3D Blox Fruits divine orb" />
      </div>
    </section>
  );
}
