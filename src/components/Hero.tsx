import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full px-6 lg:px-8 py-16 sm:py-24 lg:py-32 flex flex-col lg:flex-row items-center gap-10 sm:gap-12 lg:gap-24 overflow-visible">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-container/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/2 -right-24 w-80 h-80 bg-secondary-container/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="relative z-10 flex-1 space-y-7 sm:space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
          <span className="w-2 h-2 bg-primary-container rounded-full animate-pulse"></span>
          <span className="text-label-sm sm:text-label-md text-on-surface-variant uppercase tracking-widest">Powered by Cosmic Values</span>
        </div>
        <h1 className="text-[40px] sm:text-[56px] lg:text-[84px] leading-[1.05] sm:leading-[0.95] font-extrabold tracking-tighter bg-gradient-to-r from-primary-container via-secondary-container to-primary-container bg-clip-text text-transparent">
          Blox Fruits <br /> Values
        </h1>
        <p className="max-w-xl text-body-md sm:text-body-lg text-on-surface-variant leading-relaxed">
          The ultimate hub for Blox Fruits trading. Real-time data, community-driven insights, and the most accurate market analysis in the galaxy.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
          <Link
            href="/values"
            className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-primary-container/20 hover:bg-primary-container/30 text-primary-container text-label-md rounded-xl transition-all hover:scale-105 border border-primary-container/30 backdrop-blur-md inline-flex items-center gap-2 min-h-11"
          >
            EXPLORE VALUES
          </Link>
          <Link
            href="/items"
            className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3.5 sm:py-4 bg-white/5 hover:bg-white/10 text-on-surface text-label-md rounded-xl transition-all border border-white/10 inline-flex items-center gap-2 min-h-11"
          >
            VIEW CATALOG
          </Link>
        </div>
        <div className="flex flex-wrap items-center gap-5 sm:gap-10 pt-6 sm:pt-8">
          <div className="flex flex-col">
            <span className="text-headline-md text-on-surface">42</span>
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
      <div className="lg:hidden flex items-center justify-center w-full max-w-[240px]">
        <div className="relative w-full aspect-square">
          <div className="absolute inset-0 bg-primary-container/15 blur-[80px] rounded-full pointer-events-none"></div>
          <img src="/hero-bg.png" alt="" className="relative w-full h-full object-contain drop-shadow-[0_0_40px_rgba(0,242,254,0.2)]" />
        </div>
      </div>
      <div className="hidden lg:flex absolute right-16 top-1/2 -translate-y-1/2 w-[380px] h-[380px] items-center justify-center">
        <div className="absolute inset-0 bg-primary-container/15 blur-[100px]"></div>
        <img src="/hero-bg.png" alt="" className="relative w-full h-full object-contain p-4 drop-shadow-[0_0_40px_rgba(0,242,254,0.2)]" />
      </div>
    </section>
  );
}
