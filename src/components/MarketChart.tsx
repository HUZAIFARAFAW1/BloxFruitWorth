import { formatValue } from "@/lib/format";
import type { Fruit } from "@/types/fruit";

interface MarketChartProps {
  items: Fruit[];
  title?: string;
  subtitle?: string;
}

export default function MarketChart({ items, title = "Market graph", subtitle = "Top movers by trading value" }: MarketChartProps) {
  const maxValue = Math.max(...items.map((item) => item.tradingValue), 1);

  return (
    <div className="rounded-[30px] border border-white/10 bg-[#06080d]/90 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">{title}</p>
          <h3 className="text-xl font-bold text-white">{subtitle}</h3>
        </div>
        <div className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-medium text-rose-200">
          Live pulse
        </div>
      </div>

      <div className="space-y-4">
        {items.slice(0, 8).map((item) => {
          const width = Math.max(8, (item.tradingValue / maxValue) * 100);
          return (
            <div key={item.slug} className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/[0.07]">
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.rarity} &bull; {item.currentTier}</p>
                </div>
                <span className="shrink-0 text-sm font-semibold text-purple-200">{formatValue(item.tradingValue)}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-500 via-fuchsia-500 to-violet-500 transition-all duration-500"
                  style={{ width: `${width}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                <span>Demand {item.demand}/10</span>
                <span className={
                  item.valueStatus === "Rising" ? "text-emerald-400" :
                  item.valueStatus === "Falling" ? "text-red-400" : "text-gray-400"
                }>{item.valueStatus}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
