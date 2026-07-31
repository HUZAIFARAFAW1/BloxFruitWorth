export default function FruitLoading() {
  return (
    <div className="min-h-screen bg-[#05070d] text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8 sm:px-8">
        <div className="h-5 w-48 animate-pulse rounded-full bg-gray-800" />
        <section className="overflow-hidden rounded-[32px] border border-gray-800 bg-[#0f1118]/90">
          <div className="p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div className="space-y-4">
                <div className="h-5 w-32 animate-pulse rounded-full bg-gray-800" />
                <div className="h-12 w-72 animate-pulse rounded-2xl bg-gray-800" />
                <div className="h-16 w-full animate-pulse rounded-2xl bg-gray-800" />
                <div className="flex gap-3">
                  <div className="h-8 w-24 animate-pulse rounded-full bg-gray-800" />
                  <div className="h-8 w-28 animate-pulse rounded-full bg-gray-800" />
                  <div className="h-8 w-20 animate-pulse rounded-full bg-gray-800" />
                </div>
              </div>
              <div className="mx-auto h-56 w-56 animate-pulse rounded-[28px] bg-gray-800" />
            </div>
          </div>
          <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-24 animate-pulse rounded-2xl bg-gray-800" />
                ))}
              </div>
              <div className="h-40 animate-pulse rounded-3xl bg-gray-800" />
            </div>
            <div className="space-y-6">
              <div className="h-48 animate-pulse rounded-3xl bg-gray-800" />
              <div className="h-32 animate-pulse rounded-3xl bg-gray-800" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
