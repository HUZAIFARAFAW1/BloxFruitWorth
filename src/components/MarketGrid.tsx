import { fruits, rarityStyles } from "@/data/fruits";
import { formatValue } from "@/lib/format";
import FruitImage from "@/components/FruitImage";
import SectionHeader from "@/components/SectionHeader";

export default function MarketGrid() {
  const sortedByValue = [...fruits].sort((a, b) => b.tradingValue - a.tradingValue);
  const top3 = sortedByValue.slice(0, 3);
  const mythicalByValue = fruits.filter((f) => f.rarity === "Mythical").sort((a, b) => b.tradingValue - a.tradingValue).slice(0, 3);
  const legendaryByValue = fruits.filter((f) => f.rarity === "Legendary").sort((a, b) => b.tradingValue - a.tradingValue).slice(0, 3);
  const highDemand = [...fruits].sort((a, b) => b.demand - a.demand || b.tradingValue - a.tradingValue).slice(0, 3);
  const tableRows = sortedByValue.slice(0, 8);

  const getRankColor = (index: number) => {
    if (index === 0) return "text-accent-gold drop-shadow-[0_0_10px_rgba(255,215,0,0.6)]";
    if (index === 1) return "text-on-surface-variant/60";
    return "text-[#CD7F32]";
  };

  return (
    <section className="w-full px-6 lg:px-8 py-12 sm:py-16 bg-surface-container-lowest/50">
      <SectionHeader kicker="Premium Trading Desk" title="Market Data Command" action="View Full Value List" actionHref="/values" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
        <div className="divine-ring bg-surface-alt/60 rounded-3xl p-5 sm:p-8 border border-white/5">
          <div className="flex items-center gap-3 mb-8">
            <span className="material-symbols-outlined text-accent-gold drop-shadow-[0_0_12px_rgba(255,215,0,0.5)]">rewarded_ads</span>
            <h3 className="font-headline-md text-[20px] text-on-surface">Top 3 Most Valuable</h3>
          </div>
          <div className="space-y-3 sm:space-y-4">
            {top3.map((fruit, i) => {
              const theme = rarityStyles[fruit.rarity];
              return (
                <div key={fruit.slug} className="flex items-center justify-between gap-3 p-3.5 sm:p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-primary-container/40 hover:bg-white/[0.07] hover:shadow-[0_0_28px_rgba(0,242,254,0.12)] transition-all duration-300">
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                    <span className={`text-[24px] font-bold w-8 shrink-0 ${getRankColor(i)}`}>#{i + 1}</span>
                    <FruitImage fruit={fruit} className="w-10 h-10 sm:w-12 sm:h-12 object-contain shrink-0" />
                    <div className="min-w-0">
                      <span className="font-headline-md text-base sm:text-[18px] block truncate">{fruit.name}</span>
                      <span className={`ml-0 text-[10px] font-semibold uppercase ${theme.badge}`}>{fruit.rarity}</span>
                    </div>
                  </div>
                  <span className="font-label-md text-accent-gold shrink-0">{formatValue(fruit.tradingValue)}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="divine-ring bg-surface-alt/60 rounded-3xl p-5 sm:p-8 border border-white/5">
          <h3 className="font-headline-md text-[20px] text-on-surface mb-6 flex justify-between items-center gap-3">
            Sort By Value <span className="material-symbols-outlined text-primary-container drop-shadow-[0_0_10px_rgba(0,242,254,0.6)]">arrow_downward</span>
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[320px]">
              <thead>
                <tr className="text-on-surface-variant font-label-sm border-b border-white/5">
                  <th scope="col" className="pb-3 px-2">Fruit</th>
                  <th scope="col" className="pb-3 px-2">Value</th>
                  <th scope="col" className="pb-3 px-2 text-right">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {tableRows.map((fruit) => (
                  <tr key={fruit.slug} className="group hover:bg-white/5 transition-colors">
                    <td className="py-3 px-2 flex items-center gap-3">
                      <span className="text-on-surface">{fruit.name}</span>
                      <span className={`text-[10px] font-semibold uppercase ${rarityStyles[fruit.rarity].badge}`}>{fruit.rarity}</span>
                    </td>
                    <td className="py-3 px-2 font-label-md text-accent-gold">{formatValue(fruit.tradingValue)}</td>
                    <td className="py-3 px-2 text-right">
                      {fruit.valueStatus === "Rising" && <span className="text-status-success">↑</span>}
                      {fruit.valueStatus === "Falling" && <span className="text-status-error">↓</span>}
                      {fruit.valueStatus === "Stable" && <span className="text-on-surface-variant">–</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
          <div className="glow-stat-card p-5 sm:p-6 rounded-2xl">
            <span className="corner-line topl"></span>
            <span className="corner-line leftl"></span>
            <h4 className="font-label-md text-status-error mb-4">Mythical Items</h4>
            <div className="space-y-3 relative">
              {mythicalByValue.map((fruit) => (
                <div key={fruit.slug} className="flex items-center justify-between text-on-surface text-[14px]">
                  <span>{fruit.name}</span> <span className="text-accent-gold">{formatValue(fruit.tradingValue)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glow-stat-card p-5 sm:p-6 rounded-2xl">
            <span className="corner-line topl"></span>
            <span className="corner-line leftl"></span>
            <h4 className="font-label-md text-secondary-container mb-4">Legendary Items</h4>
            <div className="space-y-3 relative">
              {legendaryByValue.map((fruit) => (
                <div key={fruit.slug} className="flex items-center justify-between text-on-surface text-[14px]">
                  <span>{fruit.name}</span> <span className="text-accent-gold">{formatValue(fruit.tradingValue)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glow-stat-card p-5 sm:p-6 rounded-2xl">
            <span className="corner-line topl"></span>
            <span className="corner-line leftl"></span>
            <h4 className="font-label-md text-primary-container mb-4">High Demand</h4>
            <div className="space-y-3 relative">
              {highDemand.map((fruit) => (
                <div key={fruit.slug} className="flex items-center justify-between text-on-surface text-[14px]">
                  <span>{fruit.name}</span> <span className="text-accent-gold">{formatValue(fruit.tradingValue)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
