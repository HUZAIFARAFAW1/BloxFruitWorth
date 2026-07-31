'use client';

export default function ValueListHeader() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-12 sm:py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-container/20 via-surface-container-low to-surface-container-highest/50 rounded-3xl opacity-50" />
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-secondary-container/10 blur-[110px] animate-halo-pulse rounded-full" />
      <div className="absolute -bottom-24 -left-20 w-80 h-80 bg-accent-gold/[0.06] blur-[110px] animate-halo-pulse rounded-full" style={{ animationDelay: "-2.5s" }} />
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 max-w-7xl mx-auto">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="w-12 h-[2px] bg-primary shadow-[0_0_12px_rgba(0,242,254,0.8)]" />
            <span className="text-xs uppercase tracking-widest text-primary font-medium section-kicker">Database v4.2</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-glow">
            <span className="bg-gradient-to-r from-primary-container via-primary to-accent-gold bg-clip-text text-transparent">Value List</span>
          </h1>
          <p className="text-base sm:text-lg text-on-surface/80 max-w-xl text-glow">
            Browse all fruits within the ecosystem. Our values are updated in real-time by expert community analysts and trade data.
          </p>
        </div>
        <div className="flex -space-x-4">
          <div className="w-16 h-16 rounded-full bg-surface-container-highest border-4 border-background flex items-center justify-center overflow-hidden ring-1 ring-primary-container/30">
            <img
              className="w-full h-full object-cover group-hover:scale-110 transition-transform"
              alt="West Dragon fruit icon"
              src="/fruits/dragon.png"
            />
          </div>
          <div className="w-16 h-16 rounded-full bg-surface-container-highest border-4 border-background flex items-center justify-center overflow-hidden ring-1 ring-primary-container/30">
            <img
              className="w-full h-full object-cover"
              alt="Tiger fruit icon"
              src="/fruits/tiger.png"
            />
          </div>
          <div className="w-16 h-16 rounded-full bg-surface-container-highest border-4 border-background flex items-center justify-center overflow-hidden ring-1 ring-primary-container/30">
            <img
              className="w-full h-full object-cover"
              alt="Kitsune fruit icon"
              src="/fruits/kitsune.png"
            />
          </div>
          <div className="w-16 h-16 rounded-full bg-surface-container-highest border-4 border-background flex items-center justify-center text-sm font-medium text-primary shadow-[0_0_20px_rgba(0,242,254,0.25)]">
            +99
          </div>
        </div>
      </div>
    </section>
  );
}
