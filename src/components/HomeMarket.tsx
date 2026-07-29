import Link from "next/link";
import { formatValue } from "@/lib/format";
import { fruits, rarityStyles } from "@/data/fruits";
import FruitImage from "@/components/FruitImage";

const rankedSections = [
  {
    title: "By value",
    subtitle: "The biggest market movers",
    items: [...fruits].sort((a, b) => b.tradingValue - a.tradingValue).slice(0, 8),
  },
  {
    title: "By demand",
    subtitle: "Most wanted fruits right now",
    items: [...fruits].sort((a, b) => b.demand - a.demand || b.tradingValue - a.tradingValue).slice(0, 8),
  },
  {
    title: "Mythical",
    subtitle: "The ultimate prestige tier",
    items: fruits.filter((f) => f.rarity === "Mythical").slice(0, 8),
  },
  {
    title: "Legendary",
    subtitle: "High-tier staples",
    items: fruits.filter((f) => f.rarity === "Legendary").slice(0, 8),
  },
];

function SectionCard({ fruit }: { fruit: typeof fruits[number] }) {
  const theme = rarityStyles[fruit.rarity];

  return (
    <Link
      href={`/fruits/${fruit.slug}`}
      className="group block rounded-xl border border-white/[0.06] bg-surface-container p-4 transition-all duration-200 hover:border-white/[0.12] hover:bg-surface-container-high"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-white/[0.03]">
          <FruitImage fruit={fruit} className="h-10 w-10 transition duration-200 group-hover:scale-110" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-sm font-semibold text-white">{fruit.name}</h3>
            <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${theme.badge}`}>
              {fruit.rarity}
            </span>
          </div>
          <div className="mt-1 flex items-center justify-between gap-2">
            <span className="text-xs text-on-surface-variant">{formatValue(fruit.tradingValue)}</span>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-orange-300/60">{fruit.demand}/10</span>
              <span className={`text-[11px] ${
                fruit.valueStatus === "Rising" ? "text-status-success" :
                fruit.valueStatus === "Falling" ? "text-status-error" : "text-on-surface-variant"
              }`}>
                {fruit.valueStatus === "Rising" ? "↑" : fruit.valueStatus === "Falling" ? "↓" : "–"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function HomeMarket() {
  const top3 = [...fruits].sort((a, b) => b.tradingValue - a.tradingValue).slice(0, 3);

  return (
    <section className="px-6 pb-24 sm:px-8">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-xl border border-white/[0.06] bg-surface-container p-8">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.25em] text-on-surface-variant">Market</p>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Premium trading desk.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-on-surface-variant">
              Compare values, track demand, and find the best trades in the current meta.
            </p>
            <Link
              href="/values"
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-white/[0.06] px-4 py-2 text-sm font-medium text-gray-300 transition hover:bg-white/[0.10] hover:text-white min-h-10"
            >
              Open catalog
              <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
          <div className="rounded-xl border border-white/[0.06] bg-surface-container p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-on-surface-variant">Top values</p>
            <div className="mt-5 space-y-3">
              {top3.map((fruit, i) => (
                <Link key={fruit.slug} href={`/fruits/${fruit.slug}`} className="flex items-center justify-between rounded-lg border border-white/[0.04] bg-white/[0.02] px-4 py-3 transition hover:bg-white/[0.05]">
                  <div className="flex items-center gap-3">
                    <span className="w-4 text-xs font-bold text-gray-600">{i + 1}</span>
                    <div>
                      <p className="text-sm font-medium text-white">{fruit.name}</p>
                      <p className="text-xs text-on-surface-variant">{fruit.rarity}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-gray-200">{formatValue(fruit.tradingValue)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {rankedSections.map((section) => (
          <div key={section.title} className="animate-fade-in-up">
            <div className="mb-5 flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-on-surface-variant">{section.title}</p>
                <h3 className="mt-0.5 text-xl font-bold text-white">{section.subtitle}</h3>
              </div>
              <Link href="/values" className="text-xs font-medium text-on-surface-variant transition hover:text-gray-300">
                Browse all &rarr;
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {section.items.map((fruit) => (
                <SectionCard key={fruit.slug} fruit={fruit} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
