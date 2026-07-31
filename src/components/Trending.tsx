import Link from "next/link";
import { fruits } from "@/data/fruits";
import { formatValue } from "@/lib/format";
import FruitImage from "./FruitImage";

const rarityColors: Record<string, string> = {
  Mythical: "text-rose-400",
  Legendary: "text-fuchsia-400",
  Rare: "text-sky-400",
  Uncommon: "text-emerald-400",
  Common: "text-slate-400",
};

export default function Trending() {
  const trending = [...fruits].sort((a, b) => b.demand - a.demand || b.tradingValue - a.tradingValue).slice(0, 4);

  return (
    <section className="px-6 pb-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">Live market</p>
            <h2 className="text-xl font-bold text-white">Trending fruits</h2>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {trending.map((fruit) => (
            <Link
              key={fruit.id}
              href={`/fruits/${fruit.slug}`}
              className="group rounded-xl border border-white/[0.06] bg-[#0e0e14] p-4 transition-all duration-200 hover:border-white/[0.12] hover:bg-[#13131b]"
            >
              <div className="flex items-center justify-center rounded-lg bg-white/[0.02] p-5 mb-3">
                <FruitImage fruit={fruit} className="h-20 w-20 drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition duration-200 group-hover:scale-110" />
              </div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <h3 className="text-sm font-semibold text-white truncate">{fruit.name}</h3>
                <span className={`shrink-0 text-[10px] font-semibold uppercase ${rarityColors[fruit.rarity]} opacity-80`}>
                  {fruit.rarity}
                </span>
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Value</span>
                  <span className="font-semibold text-gray-200">{formatValue(fruit.tradingValue)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Demand</span>
                  <span className="text-orange-300/70">{fruit.demand}/10</span>
                </div>
              </div>
              <p className={`mt-2 text-[11px] font-medium ${
                fruit.trend === "Rising" ? "text-emerald-500" :
                fruit.trend === "Falling" ? "text-red-400" : "text-gray-600"
              }`}>
                {fruit.trend === "Rising" ? "↑ " : fruit.trend === "Falling" ? "↓ " : "→ "}
                {fruit.trend}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
