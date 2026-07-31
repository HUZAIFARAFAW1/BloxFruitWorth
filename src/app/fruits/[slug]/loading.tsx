export default function FruitLoading() {
  return (
    <div className="min-h-screen bg-background heavenly-bg text-on-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 sm:px-8">
        <div className="h-5 w-48 animate-pulse rounded-full bg-surface-container-high" />
        <section className="divine-ring overflow-hidden rounded-[32px] border border-white/10 bg-surface-container-low/70 backdrop-blur-sm">
          <div className="p-5 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div className="space-y-4">
                <div className="h-5 w-32 animate-pulse rounded-full bg-surface-container-high" />
                <div className="h-12 w-72 animate-pulse rounded-2xl bg-gradient-to-r from-surface-container-high via-primary-container/20 to-surface-container-high bg-[length:200%_100%] animate-shimmer" />
                <div className="h-16 w-full animate-pulse rounded-2xl bg-surface-container-high" />
                <div className="flex gap-3">
                  <div className="h-8 w-24 animate-pulse rounded-full bg-surface-container-high" />
                  <div className="h-8 w-28 animate-pulse rounded-full bg-surface-container-high" />
                  <div className="h-8 w-20 animate-pulse rounded-full bg-surface-container-high" />
                </div>
              </div>
              <div className="mx-auto h-56 w-56 animate-pulse rounded-[28px] bg-gradient-to-br from-primary-container/20 via-surface-container-high to-accent-gold/10" />
            </div>
          </div>
          <div className="grid gap-8 p-5 sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-24 animate-pulse rounded-2xl bg-surface-container-high" />
                ))}
              </div>
              <div className="h-40 animate-pulse rounded-3xl bg-surface-container-high" />
            </div>
            <div className="space-y-6">
              <div className="h-48 animate-pulse rounded-3xl bg-surface-container-high" />
              <div className="h-32 animate-pulse rounded-3xl bg-surface-container-high" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
