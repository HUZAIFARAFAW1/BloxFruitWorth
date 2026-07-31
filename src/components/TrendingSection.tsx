import Link from "next/link";
import { fruits, rarityStyles } from "@/data/fruits";
import { formatValue } from "@/lib/format";

const fruitImages: Record<string, string> = {
  kitsune: "/fruits/kitsune.png",
  tiger: "/fruits/tiger.png",
  buddha: "/fruits/buddha.png",
  dragon: "/fruits/dragon.png",
};

export default function TrendingSection() {
  const trendingFruits = [
    fruits.find((f) => f.slug === "kitsune"),
    fruits.find((f) => f.slug === "tiger"),
    fruits.find((f) => f.slug === "buddha"),
    fruits.find((f) => f.slug === "west-dragon"),
  ].filter(Boolean);

  return (
    <section className="w-full px-6 lg:px-8 py-12 sm:py-16">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-10">
        <div className="flex items-center gap-4">
          <div className="relative">
            <span className="absolute -inset-1 bg-primary-container/40 blur-md rounded-full animate-halo-pulse"></span>
            <div className="relative w-2 h-8 bg-primary-container rounded-full"></div>
          </div>
          <h2 className="text-headline-lg text-on-surface bg-gradient-to-r from-on-surface via-primary to-on-surface bg-clip-text text-transparent">Live Market / Trending</h2>
        </div>
        <Link href="/values" className="text-label-md text-primary-container hover:underline inline-flex items-center gap-1 group">
          View All Movements
          <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">east</span>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {trendingFruits.map((fruit) => {
          if (!fruit) return null;
          const theme = rarityStyles[fruit.rarity];
          return (
            <Link
              key={fruit.slug}
              href={`/fruits/${fruit.slug}`}
              className="group divine-ring block bg-surface-glass backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-white/5 hover:border-primary-container/50 transition-all duration-300 hover:shadow-[0_0_45px_rgba(0,242,254,0.18)] hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${theme.badge}`}>
                  {fruit.rarity}
                </div>
                <div className={`flex items-center gap-1 text-label-md ${
                  fruit.valueStatus === "Rising" ? "text-status-success" :
                  fruit.valueStatus === "Falling" ? "text-status-error" : "text-on-surface-variant"
                }`}>
                  <span className="material-symbols-outlined text-sm">
                    {fruit.valueStatus === "Rising" ? "trending_up" :
                     fruit.valueStatus === "Falling" ? "trending_down" : "horizontal_rule"}
                  </span>
                  {fruit.valueStatus}
                </div>
              </div>
              <div className="w-full aspect-square mb-5 sm:mb-6 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-white/[0.03] rounded-full blur-2xl group-hover:opacity-75 transition-all"></div>
                <div className="absolute inset-8 rounded-full bg-primary-container/[0.07] blur-2xl opacity-0 group-hover:opacity-100 group-hover:animate-halo-pulse transition-opacity"></div>
                <img
                  className="w-24 h-24 sm:w-32 sm:h-32 object-contain relative z-10 group-hover:scale-110 transition-transform duration-300 group-hover:drop-shadow-[0_0_25px_rgba(0,242,254,0.45)]"
                  src={fruitImages[fruit.slug] || fruit.image}
                  alt={`${fruit.name} fruit`}
                />
              </div>
              <h3 className="text-lg sm:text-[20px] text-on-surface font-semibold mb-1">
                {fruit.name}
                {fruit.altName && <span className="text-body-sm text-on-surface-variant ml-2">({fruit.altName})</span>}
              </h3>
              <p className="text-label-md text-accent-gold mb-4">{formatValue(fruit.tradingValue)}</p>
              <div className="space-y-2">
                <div className="flex justify-between text-label-sm text-on-surface-variant">
                  <span>Demand</span>
                  <span>{fruit.demand}/10</span>
                </div>
                <div className="flex gap-1">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 flex-1 rounded-full ${
                        i < fruit.demand ? "bg-primary-container" : "bg-white/10"
                      }`}
                    ></div>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
