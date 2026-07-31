'use client';

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import PriceHistoryChart from "@/components/PriceHistoryChart";
import itemsData from "@/lib/items";
import { formatValue } from "@/lib/format";
import { getFruitBySlug } from "@/data/fruits";
import type { Fruit, Move } from "@/types/fruit";

interface TradeItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  rarity: string;
  type: string;
  valueBeli: number;
  robuxValue: number;
  valueFormatted: string;
  demand: string;
  trend: string;
  imageUrl: string;
  description: string;
  obtainment?: string;
}

const allItems: TradeItem[] = itemsData.items;

const rarityColors: Record<string, string> = {
  Mythical: "text-tertiary-container bg-tertiary-container/10 border-tertiary-container/30",
  Legendary: "text-secondary-container bg-secondary-container/10 border-secondary-container/30",
  Rare: "text-primary-container bg-primary-container/10 border-primary-container/30",
  Uncommon: "text-status-success bg-status-success/10 border-status-success/30",
  Common: "text-on-surface-variant bg-on-surface-variant/10 border-on-surface-variant/30",
};

const demandLabel: Record<string, string> = {
  High: "Extreme",
  Medium: "Moderate",
  Low: "Low",
};

const demandScore: Record<string, number> = {
  High: 10,
  Medium: 6,
  Low: 3,
};

const demandPercent: Record<string, number> = {
  High: 100,
  Medium: 65,
  Low: 30,
};

const trendConfig: Record<string, { icon: string; color: string; text: string }> = {
  Rising: { icon: "trending_up", color: "text-status-success", text: "+12.5% this week" },
  Stable: { icon: "trending_flat", color: "text-on-surface-variant", text: "Stable this week" },
  Dropping: { icon: "trending_down", color: "text-status-error", text: "-5.2% this week" },
};

interface MoveCardProps {
  move: Move;
  index: number;
}

const moveIcons = ["file_open", "arrow_forward_ios", "explosion", "auto_awesome"];

function MoveCard({ move, index }: MoveCardProps) {
  const icon = moveIcons[index] || moveIcons[0];
  const bars = [
    { label: "Damage", value: Math.min(100, (move.damage / 10000) * 100), color: "bg-status-error" },
    { label: "Mastery", value: (move.mastery / 600) * 100, color: "bg-secondary-container" },
  ];

  return (
    <div className="group divine-ring rounded-2xl border border-white/10 bg-surface-container-low/80 p-5 transition-all duration-300 hover:bg-surface-container-low hover:shadow-[0_0_20px_rgba(0,242,254,0.08)]">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 shrink-0 rounded-xl bg-surface-alt flex items-center justify-center text-primary/60 group-hover:text-primary group-hover:scale-110 transition-all">
          <span className="material-symbols-outlined text-2xl">{icon}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-base font-semibold text-on-surface">{move.name}</h4>
            <span className="text-[10px] font-medium text-secondary-container/80 bg-secondary-container/10 px-2 py-0.5 rounded uppercase">{move.key}</span>
          </div>
          <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-2 mb-3">{move.description}</p>
          <div className="space-y-2">
            {bars.map((bar) => (
              <div key={bar.label} className="flex items-center gap-2">
                <span className="text-[10px] text-on-surface-variant/60 w-12 shrink-0">{bar.label}</span>
                <div className="flex-1 h-1 rounded-full bg-outline/20 overflow-hidden">
                  <div className={`h-full rounded-full ${bar.color} transition-all duration-700`} style={{ width: `${bar.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ItemDetailClient() {
  const params = useParams();
  const id = params.id as string;
  const carouselRef = useRef<HTMLDivElement>(null);

  const item = allItems.find((i) => i.id === id);
  if (!item) notFound();

  const fruitSlug = item.slug.startsWith("perm-") ? item.slug.replace("perm-", "") : item.slug;
  const fruit: Fruit | undefined = getFruitBySlug(fruitSlug);
  const isGamepass = item.category === "Gamepasses";

  const related = allItems.filter((i) => i.category === item.category && i.id !== item.id).slice(0, 6);

  const trend = trendConfig[item.trend] || trendConfig.Stable;
  const rarityClass = rarityColors[item.rarity] || rarityColors.Common;
  const dLabel = demandLabel[item.demand] || item.demand;
  const dScore = demandScore[item.demand] || 5;
  const dPct = demandPercent[item.demand] || 50;

  const scrollCarousel = (direction: number) => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 344 * direction, behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-background text-on-surface heavenly-bg">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-1/3 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full animate-halo-pulse" />
        <div className="absolute bottom-[-10%] right-1/3 w-[400px] h-[400px] bg-secondary/5 blur-[100px] rounded-full animate-halo-pulse" style={{ animationDelay: "-2.5s" }} />
      </div>
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <Reveal delay={0}>
          <nav className="flex items-center gap-2 text-sm text-on-surface-variant/70 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary-container transition-colors">Home</Link>
            <span className="material-symbols-outlined text-sm" aria-hidden="true">chevron_right</span>
            <Link href="/items" className="hover:text-primary-container transition-colors">Items</Link>
            <span className="material-symbols-outlined text-sm" aria-hidden="true">chevron_right</span>
            <span className="text-on-surface font-medium" aria-current="page">{item.name}</span>
          </nav>
        </Reveal>
        <Reveal delay={100}>
          <section className="relative divine-ring overflow-hidden rounded-[32px] border border-white/[0.06] bg-surface-container-low/80 backdrop-blur-sm shadow-2xl shadow-black/40 mb-8">
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary-container/10 blur-[110px] rounded-full animate-halo-pulse pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-accent-gold/10 blur-[100px] rounded-full animate-halo-pulse pointer-events-none" style={{ animationDelay: "-3s" }} />
            <div className="p-8 sm:p-12">
              <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
                <div className="w-full lg:w-[380px] shrink-0 group relative">
                  <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl relative bg-surface-alt">
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-alt via-transparent to-transparent opacity-60" />
                    <Image src={item.imageUrl} alt={`${item.name} in Blox Fruits`} fill priority sizes="(max-width: 1024px) 100vw, 380px" className="object-cover transform group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${rarityClass}`}>{item.rarity} {item.type}</span>
                      {isGamepass && <span className="bg-tertiary-container/20 text-tertiary-container border border-tertiary-container/30 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Gamepass</span>}
                    </div>
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none" />
                  </div>
                  {fruit && (
                    <div className="mt-6 grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-white/10 bg-surface-container-low p-3">
                        <p className="text-[10px] text-on-surface-variant/70 uppercase tracking-wider font-medium mb-1">Stock Chance</p>
                        <p className="text-sm font-semibold text-on-surface">{fruit.stockChance}%{fruit.stockChance < 30 && <span className="text-[10px] text-status-error ml-1">Rare</span>}</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-surface-container-low p-3">
                        <p className="text-[10px] text-on-surface-variant/70 uppercase tracking-wider font-medium mb-1">Spawn Chance</p>
                        <p className="text-sm font-semibold text-on-surface">{fruit.spawnChance}%</p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${rarityClass}`}>{item.rarity} Tier</span>
                    <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                      item.trend === "Rising" ? "border-status-success/30 bg-status-success/10 text-status-success" :
                      item.trend === "Dropping" ? "border-status-error/30 bg-status-error/10 text-status-error" :
                      "border-outline/30 bg-on-surface-variant/10 text-on-surface-variant"
                    }`}>{item.trend === "Rising" ? "Active Meta" : item.trend === "Dropping" ? "Declining" : "Stable"}</span>
                    {isGamepass && <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border border-tertiary-container/30 bg-tertiary-container/10 text-tertiary-container">Gamepass</span>}
                  </div>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-on-surface text-glow mb-3 tracking-tight">{item.name}</h1>
                  <p className="text-base text-on-surface-variant max-w-2xl mb-8 leading-relaxed">{item.description}</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div className="col-span-1 md:col-span-2 bg-gradient-to-br from-primary-container/15 via-surface-container-low to-surface-container-low p-6 rounded-2xl relative overflow-hidden border border-accent-gold/15 shadow-xl">
                      <div className="absolute top-0 right-0 p-4 opacity-[0.04]"><span className="material-symbols-outlined text-[80px]">payments</span></div>
                      <p className="text-[10px] text-on-surface-variant/70 uppercase tracking-[0.15em] font-medium mb-2">Estimated Market Value</p>
                      <div className="flex items-baseline gap-3">
                        <h2 className="text-3xl sm:text-4xl font-bold text-accent-gold text-glow-gold">{formatValue(item.valueBeli)}</h2>
                        <span className="text-xs text-accent-gold/60 uppercase font-medium">Credits</span>
                      </div>
                      <div className={`mt-3 flex items-center gap-2 ${trend.color}`}>
                        <span className="material-symbols-outlined text-[18px]">{trend.icon}</span>
                        <span className="text-sm font-medium">{trend.text}</span>
                      </div>
                    </div>
                    <div className="bg-surface-container-high p-6 rounded-2xl border border-white/5 shadow-xl flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-on-surface-variant/70 uppercase tracking-[0.15em] font-medium mb-3">Market Demand</p>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-2xl font-bold text-on-surface text-glow-cyan">{dScore}/10</span>
                          <span className="text-[11px] text-primary uppercase font-semibold">{dLabel}</span>
                        </div>
                        <div className="w-full h-2 bg-outline/20 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-primary/60 to-primary shadow-[0_0_15px_rgba(0,242,254,0.4)] transition-all duration-1000 rounded-full" style={{ width: `${dPct}%` }} />
                        </div>
                      </div>
                      <Link href="/trading" className="btn-shine relative overflow-hidden mt-5 w-full py-2.5 bg-primary/10 text-primary text-sm font-semibold rounded-lg border border-primary/20 hover:bg-primary hover:text-on-primary transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2">
                        <span className="material-symbols-outlined text-[18px]">search</span>Find Trade Ads
                      </Link>
                    </div>
                  </div>
                  {item.obtainment && (
                    <div className="rounded-2xl border border-white/10 bg-surface-container-low p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="material-symbols-outlined text-[18px] text-primary-container/60">psychology</span>
                        <p className="text-xs text-on-surface-variant/70 uppercase tracking-wider font-medium">How to Obtain</p>
                      </div>
                      <p className="text-sm text-on-surface-variant leading-relaxed">{item.obtainment}</p>
                    </div>
                  )}
                  <PriceHistoryChart name={item.name} value={item.valueBeli} trend={item.trend} />
                </div>
              </div>
            </div>
          </section>
        </Reveal>
        {fruit && fruit.moves && fruit.moves.length > 0 && (
          <Reveal delay={200}>
            <section className="divine-ring relative overflow-hidden rounded-[32px] border border-white/[0.06] bg-surface-container-low/60 backdrop-blur-sm p-8 sm:p-10 mb-8">
              <div className="absolute -top-24 -left-24 w-72 h-72 bg-secondary-container/10 blur-[90px] rounded-full animate-halo-pulse pointer-events-none" />
              <div className="flex items-center gap-3 mb-8">
                <div className="relative shrink-0">
                  <span className="absolute -inset-1 bg-primary-container/40 blur-md rounded-full animate-halo-pulse"></span>
                  <div className="relative w-2 h-8 bg-primary-container rounded-full"></div>
                </div>
                <div>
                  <p className="text-[10px] text-primary uppercase tracking-[0.2em] font-medium section-kicker">Capabilities</p>
                  <h3 className="text-xl font-bold text-on-surface text-glow">Moveset Mastery</h3>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fruit.moves.slice(0, 4).map((move, i) => (<MoveCard key={move.key} move={move} index={i} />))}
              </div>
            </section>
          </Reveal>
        )}
        {related.length > 0 && (
          <Reveal delay={300}>
            <section className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="relative shrink-0">
                    <span className="absolute -inset-1 bg-primary-container/40 blur-md rounded-full animate-halo-pulse"></span>
                    <div className="relative w-2 h-8 bg-primary-container rounded-full"></div>
                  </div>
                  <h3 className="text-xl font-bold text-on-surface text-glow">Related {item.category.replace("Physical Fruits", "Fruits")}</h3>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => scrollCarousel(-1)} className="p-2 rounded-full bg-surface-container hover:bg-surface-container-highest transition-colors border border-white/5 text-on-surface cursor-pointer hover:shadow-[0_0_15px_rgba(0,242,254,0.15)]" aria-label="Scroll left">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_left</span>
                  </button>
                  <button onClick={() => scrollCarousel(1)} className="p-2 rounded-full bg-surface-container hover:bg-surface-container-highest transition-colors border border-white/5 text-on-surface cursor-pointer hover:shadow-[0_0_15px_rgba(0,242,254,0.15)]" aria-label="Scroll right">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_right</span>
                  </button>
                </div>
              </div>
              <div ref={carouselRef} className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth no-scrollbar">
                {related.map((rel) => {
                  const relRarity = rarityColors[rel.rarity] || rarityColors.Common;
                  return (
                    <Link key={rel.id} href={`/item/${rel.id}`} className="min-w-[260px] lg:min-w-[300px] snap-start group">
                      <div className="divine-ring rounded-2xl border border-white/10 bg-surface-container-low/60 p-4 transition-all duration-300 hover:border-primary-container/20 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-container/10">
                        <div className="aspect-square rounded-xl bg-surface-alt mb-4 overflow-hidden relative">
                          <Image src={rel.imageUrl} alt={`${rel.name} trading value details`} fill sizes="(max-width: 1024px) 260px, 300px" className="object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                          <div className="absolute top-2 left-2"><span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${relRarity}`}>{rel.rarity}</span></div>
                        </div>
                        <h4 className="text-sm font-semibold text-on-surface mb-3">{rel.name}</h4>
                        <div className="flex items-center justify-between pt-3 border-t border-white/10">
                          <span className="text-[11px] text-on-surface-variant/70">Value</span>
                          <span className="text-sm font-semibold text-accent-gold">{rel.valueFormatted}</span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
              <div className="flex justify-center gap-2 mt-4">
                {related.map((_, i) => (<div key={i} className="w-1.5 h-1.5 rounded-full bg-outline/40" />))}
              </div>
            </section>
          </Reveal>
        )}
      </div>
      <Footer />
    </main>
  );
}
