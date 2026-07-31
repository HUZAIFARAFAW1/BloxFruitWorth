'use client';

export default function ValueListHeader() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-container/20 via-surface-container-low to-surface-container-highest/50 rounded-3xl opacity-50" />
      <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 max-w-7xl mx-auto">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <span className="w-12 h-[2px] bg-primary" />
            <span className="text-xs uppercase tracking-widest text-primary font-medium">Database v4.2</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-on-surface">Value List</h1>
          <p className="text-base sm:text-lg text-on-surface-variant max-w-xl">
            Browse all fruits within the ecosystem. Our values are updated in real-time by expert community analysts and trade data.
          </p>
        </div>
        <div className="flex -space-x-4">
          <div className="w-16 h-16 rounded-full bg-surface-container-highest border-4 border-background flex items-center justify-center overflow-hidden">
            <img
              className="w-full h-full object-cover"
              alt="West Dragon fruit icon"
              src="/fruits/dragon.png"
            />
          </div>
          <div className="w-16 h-16 rounded-full bg-surface-container-highest border-4 border-background flex items-center justify-center overflow-hidden">
            <img
              className="w-full h-full object-cover"
              alt="Tiger fruit icon"
              src="/fruits/tiger.png"
            />
          </div>
          <div className="w-16 h-16 rounded-full bg-surface-container-highest border-4 border-background flex items-center justify-center overflow-hidden">
            <img
              className="w-full h-full object-cover"
              alt="Kitsune fruit icon"
              src="/fruits/kitsune.png"
            />
          </div>
          <div className="w-16 h-16 rounded-full bg-surface-container-highest border-4 border-background flex items-center justify-center text-sm font-medium text-on-surface-variant">
            +99
          </div>
        </div>
      </div>
    </section>
  );
}
