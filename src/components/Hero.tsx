import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full px-6 lg:px-8 py-20 lg:py-32 flex flex-col lg:flex-row items-center gap-12 lg:gap-24 overflow-visible">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-container/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 -right-24 w-80 h-80 bg-secondary-container/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="relative z-10 flex-1 space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
          <span className="w-2 h-2 bg-primary-container rounded-full animate-pulse"></span>
          <span className="text-label-md text-on-surface-variant uppercase tracking-widest">Powered by Cosmic Values</span>
        </div>
        <h1 className="text-[56px] lg:text-[84px] leading-[0.95] font-extrabold tracking-tighter bg-gradient-to-r from-primary-container via-secondary-container to-primary-container bg-clip-text text-transparent drop-shadow-2xl">
          Blox Fruits <br /> Values
        </h1>
        <p className="max-w-xl text-body-lg text-on-surface-variant leading-relaxed">
          The ultimate hub for Blox Fruits trading. Real-time data, community-driven insights, and the most accurate market analysis in the galaxy.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/values"
            className="px-8 py-4 bg-primary-container/20 hover:bg-primary-container/30 text-primary-container text-label-md rounded-xl transition-all hover:scale-105 border border-primary-container/30 backdrop-blur-md inline-flex items-center gap-2"
          >
            EXPLORE VALUES
          </Link>
          <Link
            href="/items"
            className="px-8 py-4 bg-white/5 hover:bg-white/10 text-on-surface text-label-md rounded-xl transition-all border border-white/10 inline-flex items-center gap-2"
          >
            VIEW CATALOG
          </Link>
        </div>
        <div className="flex items-center gap-10 pt-8">
          <div className="flex flex-col">
            <span className="text-headline-md text-on-surface">41</span>
            <span className="text-label-sm text-on-surface-variant uppercase">Fruits Tracked</span>
          </div>
          <div className="w-px h-10 bg-white/10"></div>
          <div className="flex flex-col">
            <span className="text-headline-md text-on-surface">Live</span>
            <span className="text-label-sm text-on-surface-variant uppercase">Community Sourced</span>
          </div>
          <div className="w-px h-10 bg-white/10"></div>
          <div className="flex flex-col">
            <span className="text-headline-md text-on-surface">24/7</span>
            <span className="text-label-sm text-on-surface-variant uppercase">Updated</span>
          </div>
        </div>
      </div>
      <div className="hidden lg:flex absolute right-16 top-1/2 -translate-y-1/2 w-[380px] h-[380px] items-center justify-center">
        <div className="absolute inset-0 bg-primary-container/15 blur-[100px]"></div>
        <img src="/hero-bg.png" alt="" className="relative w-full h-full object-contain p-4 drop-shadow-[0_0_40px_rgba(0,242,254,0.2)]" />
      </div>
    </section>
  );
}
