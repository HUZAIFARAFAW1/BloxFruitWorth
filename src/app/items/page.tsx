'use client';

import { useState, useMemo, useRef } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { formatValue } from "@/lib/format";
import itemsData from "@/lib/items";

interface TradeItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  rarity: string;
  type: string;
  valueBeli: number;
  valueFormatted: string;
  demand: string;
  trend: string;
  imageUrl: string;
  description: string;
}

const allItems: TradeItem[] = itemsData.items;

const categories = [
  { label: "All", key: "All" },
  { label: "Fruits", key: "Physical Fruits" },
  { label: "Perm Fruits", key: "Perm Fruits" },
  { label: "Gamepasses", key: "Gamepasses" },
  { label: "Fruit Skins", key: "Fruit Skins" },
];

const sorts = [
  { value: "value-desc", label: "Value: High to Low" },
  { value: "value-asc", label: "Value: Low to High" },
  { value: "demand", label: "Demand: Highest" },
  { value: "name", label: "Name: A to Z" },
];

const demandLabel: Record<string, string> = {
  High: "Very High",
  Medium: "Moderate",
  Low: "Low",
};

const demandPercent: Record<string, number> = {
  High: 90,
  Medium: 65,
  Low: 30,
};

const trendConfig: Record<string, { icon: string; color: string }> = {
  Rising: { icon: "trending_up", color: "text-status-success" },
  Stable: { icon: "trending_flat", color: "text-on-surface-variant" },
  Falling: { icon: "trending_down", color: "text-status-error" },
};

const rarityCardStyles: Record<string, { border: string; badgeColor: string; nameHover: string; btnHover: string }> = {
  Mythical: { border: "hover:border-primary/30", badgeColor: "text-primary-fixed-dim", nameHover: "group-hover:text-primary-container", btnHover: "hover:bg-primary text-on-surface hover:text-on-primary" },
  Legendary: { border: "hover:border-secondary/30", badgeColor: "text-secondary", nameHover: "group-hover:text-secondary", btnHover: "hover:bg-secondary text-on-surface hover:text-on-secondary" },
  Rare: { border: "hover:border-primary/30", badgeColor: "text-on-surface-variant", nameHover: "group-hover:text-primary-container", btnHover: "hover:bg-primary text-on-surface hover:text-on-primary" },
  Uncommon: { border: "hover:border-primary/30", badgeColor: "text-on-surface-variant", nameHover: "group-hover:text-primary-container", btnHover: "hover:bg-primary text-on-surface hover:text-on-primary" },
  Common: { border: "hover:border-primary/30", badgeColor: "text-on-surface-variant", nameHover: "group-hover:text-primary-container", btnHover: "hover:bg-primary text-on-surface hover:text-on-primary" },
};

const demandGradient: Record<string, string> = {
  High: "from-primary to-primary-container",
  Medium: "from-secondary to-secondary-container",
  Low: "from-tertiary-fixed-dim to-tertiary-fixed",
};

function getBadgeText(item: TradeItem): string {
  if (item.category === "Gamepasses") return "Gamepass";
  if (item.category === "Fruit Skins") return "Skin";
  if (item.category === "Swords" || item.category === "Guns" || item.category === "Accessories") return item.category;
  return item.rarity;
}

function getCardStyle(rarity: string, category: string) {
  if (category === "Gamepasses") {
    return { border: "hover:border-tertiary-fixed/30", badgeColor: "text-accent-gold", nameHover: "group-hover:text-tertiary-fixed", btnHover: "hover:bg-tertiary-fixed text-on-surface hover:text-on-tertiary-fixed" };
  }
  if (category === "Fruit Skins") {
    return { border: "hover:border-accent-gold/30", badgeColor: "text-accent-gold", nameHover: "group-hover:text-accent-gold", btnHover: "hover:bg-accent-gold text-on-surface hover:text-on-surface" };
  }
  if (category === "Swords" || category === "Guns" || category === "Accessories") {
    return { border: "hover:border-primary/30", badgeColor: "text-on-surface-variant", nameHover: "group-hover:text-primary-container", btnHover: "hover:bg-primary text-on-surface hover:text-on-primary" };
  }
  return rarityCardStyles[rarity] || rarityCardStyles.Common;
}

export default function ItemsPage() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [sort, setSort] = useState("value-desc");
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = allItems.filter((item) => {
      if (activeTab !== "All") {
        if (activeTab === "Physical Fruits" && !item.category.startsWith("Physical Fruits") && item.category !== "Physical Fruits") return false;
        if (activeTab === "Perm Fruits" && item.category !== "Perm Fruits") return false;
        if (activeTab === "Gamepasses" && item.category !== "Gamepasses") return false;
        if (activeTab === "Fruit Skins" && item.category !== "Fruit Skins") return false;
      }
      if (q && !item.name.toLowerCase().includes(q) && !item.rarity.toLowerCase().includes(q)) return false;
      return true;
    });

    result.sort((a, b) => {
      switch (sort) {
        case "value-asc": return a.valueBeli - b.valueBeli;
        case "demand": {
          const order: Record<string, number> = { High: 0, Medium: 1, Low: 2 };
          return (order[a.demand] ?? 0) - (order[b.demand] ?? 0);
        }
        case "name": return a.name.localeCompare(b.name);
        case "value-desc":
        default: return b.valueBeli - a.valueBeli;
      }
    });

    return result;
  }, [query, activeTab, sort]);

  return (
    <main className="min-h-screen bg-background text-on-surface heavenly-bg overflow-x-hidden relative">
      <Navbar />

      <section className="relative w-full overflow-hidden px-6 lg:px-8 py-16 lg:py-24">
        <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none animate-halo-pulse" />
        <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-80 h-80 bg-secondary/10 blur-[100px] rounded-full pointer-events-none animate-halo-pulse" style={{ animationDelay: "-2.5s" }} />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-accent-gold/[0.05] blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <span className="text-xs uppercase tracking-widest text-primary-fixed-dim bg-primary-container/10 px-3 py-1 rounded-full font-medium border border-primary-container/25 shadow-[0_0_20px_rgba(0,242,254,0.15)]">
                Database v4.2
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-primary/30 to-transparent" />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-glow">
              <span className="bg-gradient-to-r from-primary-container via-primary to-accent-gold bg-clip-text text-transparent">All Items</span>
            </h1>
            <p className="text-base sm:text-lg text-on-surface/80 max-w-2xl leading-relaxed">
              Explore the definitive index of value, demand, and market trends. Our real-time engine tracks thousands of trades to provide the most accurate pricing in the multiverse.
            </p>
          </div>
        </div>
      </section>

      <section className="sticky top-16 z-40 w-full bg-background/80 backdrop-blur-md border-b border-white/5 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-4 lg:gap-6 items-center justify-between">
          <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-xl w-full lg:w-auto overflow-x-auto no-scrollbar -mx-1 px-1">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveTab(cat.key)}
                className={`px-4 sm:px-6 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap min-h-11 flex items-center ${
                  activeTab === cat.key
                    ? "bg-primary-container text-on-primary-container"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 sm:gap-4 w-full lg:w-auto">
            <div className="relative flex-1 min-w-0 lg:w-80">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-lg">
                search
              </span>
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search items..."
                className="w-full bg-surface-container-highest border-none rounded-xl py-3 pl-12 pr-4 text-base sm:text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary/30 transition-all outline-none min-h-11"
              />
            </div>
            <div className="relative shrink-0">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none bg-surface-container-highest border-none rounded-xl py-3 pl-5 pr-11 text-sm text-on-surface cursor-pointer focus:ring-2 focus:ring-primary/30 transition-all outline-none min-h-11"
              >
                {sorts.map((s) => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
              <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-lg">
                unfold_more
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-6">
            {filtered.map((item) => {
              const trend = trendConfig[item.trend] || trendConfig.Stable;
              const demandColor = demandGradient[item.demand] || demandGradient.Medium;
              const style = getCardStyle(item.rarity, item.category);
              const badgeText = getBadgeText(item);

              return (
                <div
                  key={item.id}
                  className={`group divine-ring relative bg-surface-glass backdrop-blur-xl rounded-xl p-5 border border-white/10 ${style.border} transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(0,242,254,0.15)]`}
                >
                  <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-surface-alt/50 mb-4 flex items-center justify-center">
                    <div className="absolute inset-6 rounded-full bg-primary-container/10 blur-2xl opacity-0 group-hover:opacity-100 group-hover:animate-halo-pulse transition-opacity" />
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-4/5 h-4/5 object-contain group-hover:scale-110 group-hover:drop-shadow-[0_0_22px_rgba(0,242,254,0.4)] transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3">
                      <span className={`px-2 py-1 bg-surface-container-highest/80 backdrop-blur-md rounded text-[10px] font-medium uppercase tracking-wider ${style.badgeColor} border border-white/5`}>
                        {badgeText}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-start mb-2">
                    <div className="min-w-0">
                      <h2 className={`text-[18px] font-semibold text-on-surface truncate ${style.nameHover} transition-colors`}>
                        {item.name}
                      </h2>
                      <p className="text-xs text-on-surface-variant uppercase font-medium tracking-wide">
                        {item.category === "Physical Fruits" ? "Fruits" : item.category}
                      </p>
                    </div>
                    <div className={`flex items-center ${trend.color} shrink-0 ml-2`}>
                      <span className="material-symbols-outlined text-[18px]">{trend.icon}</span>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-surface-container-low rounded-lg space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-on-surface-variant uppercase font-medium tracking-wide">Value</span>
                      <span className="text-sm font-semibold text-accent-gold">{formatValue(item.valueBeli)}</span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-[11px] text-on-surface-variant uppercase font-medium tracking-wide">
                        <span>Demand</span>
                        <span className="text-on-surface">{demandLabel[item.demand] || item.demand}</span>
                      </div>
                      <div className="h-1.5 w-full bg-surface-variant rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${demandColor}`}
                          style={{ width: `${demandPercent[item.demand] || 50}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/item/${item.id}`}
                    className={`mt-4 flex items-center justify-center gap-2 w-full py-3 bg-white/5 ${style.btnHover} font-medium text-sm rounded-lg transition-all`}
                  >
                    View Details
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </Link>
                </div>
              );
            })}
          </div>

          {!filtered.length && (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-5xl text-on-surface-variant/30 mb-4">
                search_off
              </span>
              <p className="text-lg font-medium text-on-surface-variant">No items match your search</p>
              <p className="text-sm text-on-surface-variant/60 mt-1">Try adjusting your filters or search term.</p>
            </div>
          )}

          <div className="mt-16 flex flex-col items-center">
            <div className="h-px w-32 bg-white/10" />
          </div>
        </div>
      </section>

      <section className="mt-12 bg-surface-container-low/60 backdrop-blur-xl py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute -top-24 right-1/4 w-72 h-72 bg-primary-container/10 blur-[110px] rounded-full animate-halo-pulse pointer-events-none" />
        <div className="max-w-7xl mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-1">
              <span className="section-kicker mb-2 inline-flex">Live Intelligence</span>
              <h2 className="text-2xl font-bold text-on-surface mb-4">
                Market <span className="text-sheen">Insights</span>
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Our algorithms parse 50,000+ public trade offers daily to maintain the most accurate valuation index in the community.
              </p>
            </div>
            <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="glow-stat-card p-6 rounded-2xl">
                <span className="corner-line topl"></span>
                <span className="corner-line leftl"></span>
                <span className="shine-ray"></span>
                <p className="text-xs text-primary-fixed-dim uppercase tracking-wider font-medium mb-2">Total Trades</p>
                <p className="text-3xl font-bold text-glow-cyan bg-gradient-to-r from-primary-container to-primary bg-clip-text text-transparent">1.4M+</p>
              </div>
              <div className="glow-stat-card p-6 rounded-2xl">
                <span className="corner-line topl"></span>
                <span className="corner-line leftl"></span>
                <span className="shine-ray"></span>
                <p className="text-xs text-secondary uppercase tracking-wider font-medium mb-2">Price Accuracy</p>
                <p className="text-3xl font-bold text-glow-pink bg-gradient-to-r from-secondary-container to-secondary bg-clip-text text-transparent">99.8%</p>
              </div>
              <div className="glow-stat-card p-6 rounded-2xl">
                <span className="corner-line topl"></span>
                <span className="corner-line leftl"></span>
                <span className="shine-ray"></span>
                <p className="text-xs text-accent-gold uppercase tracking-wider font-medium mb-2">Active Users</p>
                <p className="text-3xl font-bold text-glow-gold bg-gradient-to-r from-accent-gold to-tertiary-container bg-clip-text text-transparent">12.5k</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
