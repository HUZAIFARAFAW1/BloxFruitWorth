'use client';

import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import FruitImage from "@/components/FruitImage";
import { getFruitBySlug, rarityStyles, getRelatedFruits } from "@/data/fruits";
import { formatValue } from "@/lib/format";
import type { Move } from "@/types/fruit";

interface Props {
  slug: string;
}

const moveIcons = ["file_open", "arrow_forward_ios", "explosion", "auto_awesome"];

function MoveCard({ move, index }: { move: Move; index: number }) {
  const icon = moveIcons[index] || "auto_awesome";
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

export default function FruitDetailContent({ slug }: Props) {
  const fruit = getFruitBySlug(slug);
  if (!fruit) notFound();

  const theme = rarityStyles[fruit.rarity];
  const related = getRelatedFruits(fruit);

  return (
    <main className="min-h-screen bg-background text-on-surface heavenly-bg">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-1/3 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full animate-halo-pulse" />
        <div className="absolute bottom-[-10%] right-1/3 w-[400px] h-[400px] bg-secondary/5 blur-[100px] rounded-full animate-halo-pulse" style={{ animationDelay: "-2.5s" }} />
      </div>
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8">
        <Reveal delay={0}>
          <nav className="flex items-center gap-2 text-sm text-on-surface-variant/70 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary-container transition-colors">Home</Link>
            <span className="material-symbols-outlined text-sm" aria-hidden="true">chevron_right</span>
            <Link href="/values" className="hover:text-primary-container transition-colors">Values</Link>
            <span className="material-symbols-outlined text-sm" aria-hidden="true">chevron_right</span>
            <span className="text-on-surface font-medium" aria-current="page">{fruit.name}</span>
          </nav>
        </Reveal>

        <Reveal delay={100}>
          <section className="relative divine-ring overflow-hidden rounded-2xl sm:rounded-[32px] border border-white/[0.06] bg-surface-container-low/80 backdrop-blur-sm shadow-2xl shadow-black/40 mb-8">
            <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary-container/10 blur-[110px] rounded-full animate-halo-pulse pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-accent-gold/10 blur-[100px] rounded-full animate-halo-pulse pointer-events-none" style={{ animationDelay: "-3s" }} />
            <div className="p-5 sm:p-12">
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
                <div className="w-full lg:w-[380px] shrink-0 relative">
                  <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl relative bg-surface-alt flex items-center justify-center">
                    <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient}`} />
                    <FruitImage fruit={fruit} className="w-40 sm:w-48 lg:w-56 h-40 sm:h-48 lg:h-56 object-contain relative z-10 drop-shadow-2xl" />
                    <div className={`absolute inset-0 opacity-20 bg-gradient-to-tr ${theme.glow}`} />
                  </div>
                  <div className="mt-5 sm:mt-6 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/10 bg-surface-container-low p-3">
                      <p className="text-[10px] text-on-surface-variant/70 uppercase tracking-wider font-medium mb-1">Stock Chance</p>
                      <p className="text-sm font-semibold text-on-surface">{fruit.stockChance}%{fruit.stockChance < 30 && <span className="text-[10px] text-status-error ml-1">Rare</span>}</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-surface-container-low p-3">
                      <p className="text-[10px] text-on-surface-variant/70 uppercase tracking-wider font-medium mb-1">Spawn Chance</p>
                      <p className="text-sm font-semibold text-on-surface">{fruit.spawnChance}%</p>
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${theme.badge}`}>{fruit.rarity} {fruit.type}</span>
                    <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                      fruit.trend === "Rising" ? "border-status-success/30 bg-status-success/10 text-status-success" :
                      fruit.trend === "Falling" ? "border-status-error/30 bg-status-error/10 text-status-error" :
                      "border-outline/30 bg-on-surface-variant/10 text-on-surface-variant"
                    }`}>{fruit.trend}</span>
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border border-primary/30 bg-primary/10 text-primary">{fruit.currentTier}</span>
                  </div>
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-on-surface text-glow mb-3 tracking-tight">{fruit.name}</h1>
                  {fruit.altName && <p className="text-sm text-on-surface-variant/70 mb-2">Also known as: {fruit.altName}</p>}
                  <p className="text-base text-on-surface-variant max-w-2xl mb-8 leading-relaxed">{fruit.description}</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div className="col-span-1 md:col-span-2 bg-gradient-to-br from-primary-container/15 via-surface-container-low to-surface-container-low p-6 rounded-2xl relative overflow-hidden border border-accent-gold/15 shadow-xl">
                      <div className="absolute top-0 right-0 p-4 opacity-[0.04]"><span className="material-symbols-outlined text-[80px]">payments</span></div>
                      <p className="text-[10px] text-on-surface-variant/70 uppercase tracking-[0.15em] font-medium mb-2">Trading Value</p>
                      <div className="flex items-baseline gap-3">
                        <h2 className="text-3xl sm:text-4xl font-bold text-accent-gold text-glow-gold">{formatValue(fruit.tradingValue)}</h2>
                        <span className="text-xs text-accent-gold/60 uppercase font-medium">Credits</span>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                        <div>
                          <p className="text-[10px] text-on-surface-variant/70 uppercase tracking-wider">Physical</p>
                          <p className="text-sm font-semibold text-on-surface">{formatValue(fruit.physicalValue)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-on-surface-variant/70 uppercase tracking-wider">Permanent</p>
                          <p className="text-sm font-semibold text-on-surface">{formatValue(fruit.permanentValue)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-on-surface-variant/70 uppercase tracking-wider">Beli Price</p>
                          <p className="text-sm font-semibold text-on-surface">{formatValue(fruit.beliPrice)}</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-surface-container-high p-6 rounded-2xl border border-white/5 shadow-xl flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-on-surface-variant/70 uppercase tracking-[0.15em] font-medium mb-3">Market Demand</p>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-2xl font-bold text-on-surface text-glow-cyan">{fruit.demand}/10</span>
                          <span className={`text-[11px] uppercase font-semibold ${
                            fruit.demand >= 8 ? "text-status-success" : fruit.demand >= 4 ? "text-primary" : "text-status-error"
                          }`}>{fruit.demand >= 8 ? "High" : fruit.demand >= 4 ? "Medium" : "Low"}</span>
                        </div>
                        <div className="w-full h-2 bg-outline/20 rounded-full overflow-hidden">
                          <div className={`h-full bg-gradient-to-r rounded-full transition-all duration-1000 ${theme.chart}`} style={{ width: `${fruit.demand * 10}%` }} />
                        </div>
                      </div>
                      <Link href="/trading" className="btn-shine relative overflow-hidden mt-5 w-full py-2.5 bg-primary/10 text-primary text-sm font-semibold rounded-lg border border-primary/20 hover:bg-primary hover:text-on-primary transition-all text-center block">
                        Find Trade Ads
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {fruit.moves && fruit.moves.length > 0 && (
          <Reveal delay={200}>
            <section className="divine-ring relative overflow-hidden rounded-2xl sm:rounded-[32px] border border-white/[0.06] bg-surface-container-low/60 backdrop-blur-sm p-6 sm:p-10 mb-8">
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

        <Reveal delay={300}>
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="divine-ring rounded-2xl border border-white/10 bg-surface-container-low/80 p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg text-status-success">+</span>
                <h3 className="text-base font-semibold text-on-surface">Pros</h3>
              </div>
              <ul className="space-y-2">
                {fruit.pros.map((pro, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-on-surface-variant">
                    <span className="text-status-success mt-0.5 text-xs">+</span>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
            <div className="divine-ring rounded-2xl border border-white/10 bg-surface-container-low/80 p-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg text-status-error">-</span>
                <h3 className="text-base font-semibold text-on-surface">Cons</h3>
              </div>
              <ul className="space-y-2">
                {fruit.cons.map((con, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-on-surface-variant">
                    <span className="text-status-error mt-0.5 text-xs">-</span>
                    {con}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Reveal>

        <Reveal delay={350}>
          <section className="divine-ring relative overflow-hidden rounded-2xl sm:rounded-[32px] border border-white/[0.06] bg-surface-container-low/60 backdrop-blur-sm p-6 sm:p-10 mb-8">
            <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-accent-gold/10 blur-[90px] rounded-full animate-halo-pulse pointer-events-none" />
            <div className="flex items-center gap-3 mb-8">
              <div className="relative shrink-0">
                <span className="absolute -inset-1 bg-primary-container/40 blur-md rounded-full animate-halo-pulse"></span>
                <div className="relative w-2 h-8 bg-primary-container rounded-full"></div>
              </div>
              <div>
                <p className="text-[10px] text-primary uppercase tracking-[0.2em] font-medium section-kicker">Performance</p>
                <h2 className="text-xl font-bold text-on-surface text-glow">Battle Ratings</h2>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: "PvP Rating", value: fruit.pvpRating },
                { label: "Grinding Rating", value: fruit.grindingRating },
                { label: "Sea Event Rating", value: fruit.seaEventRating },
                { label: "Combo Rating", value: fruit.comboRating },
                { label: "Popularity", value: fruit.popularity },
              ].map((stat) => (
                <div key={stat.label} className="rounded-xl border border-white/10 bg-surface-container-low p-4 text-center transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,242,254,0.08)]">
                  <p className="text-2xl font-bold text-on-surface text-glow-cyan mb-1">{stat.value}/10</p>
                  <p className="text-[10px] text-on-surface-variant/70 uppercase tracking-wider font-medium">{stat.label}</p>
                </div>
              ))}
              <div className="rounded-xl border border-white/10 bg-surface-container-low p-4 text-center flex flex-col items-center justify-center">
                <p className="text-sm font-bold text-on-surface mb-1">{fruit.releaseUpdate}</p>
                <p className="text-[10px] text-on-surface-variant/70 uppercase tracking-wider font-medium">Release Update</p>
              </div>
            </div>
          </section>
        </Reveal>

        {(fruit.passive || fruit.awakening) && (
          <Reveal delay={400}>
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {fruit.passive && (
                <div className="divine-ring rounded-2xl border border-white/10 bg-surface-container-low/80 p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="material-symbols-outlined text-primary" aria-hidden="true">bolt</span>
                    <h2 className="text-base font-semibold text-on-surface">Passive Ability</h2>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{fruit.passive}</p>
                </div>
              )}
              {fruit.awakening && (
                <div className="divine-ring rounded-2xl border border-white/10 bg-surface-container-low/80 p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="material-symbols-outlined text-accent-gold" aria-hidden="true">auto_awesome</span>
                    <h2 className="text-base font-semibold text-on-surface">Awakening</h2>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{fruit.awakening}</p>
                </div>
              )}
            </section>
          </Reveal>
        )}

        {(fruit.bestRace || fruit.bestFightingStyles?.length > 0 || fruit.bestSwords?.length > 0 || fruit.bestGuns?.length > 0 || fruit.bestAccessories?.length > 0 || fruit.recommendedCombos?.length > 0) && (
          <Reveal delay={450}>
            <section className="divine-ring relative overflow-hidden rounded-2xl sm:rounded-[32px] border border-white/[0.06] bg-surface-container-low/60 backdrop-blur-sm p-6 sm:p-10 mb-8">
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-secondary-container/10 blur-[90px] rounded-full animate-halo-pulse pointer-events-none" />
              <div className="flex items-center gap-3 mb-8">
                <div className="relative shrink-0">
                  <span className="absolute -inset-1 bg-primary-container/40 blur-md rounded-full animate-halo-pulse"></span>
                  <div className="relative w-2 h-8 bg-primary-container rounded-full"></div>
                </div>
                <div>
                  <p className="text-[10px] text-primary uppercase tracking-[0.2em] font-medium section-kicker">Loadout Guide</p>
                  <h2 className="text-xl font-bold text-on-surface text-glow">Best Build for {fruit.name}</h2>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {fruit.bestRace && (
                  <div>
                    <h3 className="text-[11px] text-on-surface-variant/70 uppercase tracking-wider font-medium mb-3">Best Race</h3>
                    <span className="inline-block px-3 py-1.5 rounded-lg border border-white/10 bg-surface-container-high text-sm text-on-surface">{fruit.bestRace}</span>
                  </div>
                )}
                {fruit.bestFightingStyles && fruit.bestFightingStyles.length > 0 && (
                  <div>
                    <h3 className="text-[11px] text-on-surface-variant/70 uppercase tracking-wider font-medium mb-3">Best Fighting Styles</h3>
                    <div className="flex flex-wrap gap-2">
                      {fruit.bestFightingStyles.map((s) => (
                        <span key={s} className="px-3 py-1.5 rounded-lg border border-white/10 bg-surface-container-high text-sm text-on-surface">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
                {fruit.bestSwords && fruit.bestSwords.length > 0 && (
                  <div>
                    <h3 className="text-[11px] text-on-surface-variant/70 uppercase tracking-wider font-medium mb-3">Best Swords</h3>
                    <div className="flex flex-wrap gap-2">
                      {fruit.bestSwords.map((s) => (
                        <span key={s} className="px-3 py-1.5 rounded-lg border border-white/10 bg-surface-container-high text-sm text-on-surface">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
                {fruit.bestGuns && fruit.bestGuns.length > 0 && (
                  <div>
                    <h3 className="text-[11px] text-on-surface-variant/70 uppercase tracking-wider font-medium mb-3">Best Guns</h3>
                    <div className="flex flex-wrap gap-2">
                      {fruit.bestGuns.map((s) => (
                        <span key={s} className="px-3 py-1.5 rounded-lg border border-white/10 bg-surface-container-high text-sm text-on-surface">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
                {fruit.bestAccessories && fruit.bestAccessories.length > 0 && (
                  <div>
                    <h3 className="text-[11px] text-on-surface-variant/70 uppercase tracking-wider font-medium mb-3">Best Accessories</h3>
                    <div className="flex flex-wrap gap-2">
                      {fruit.bestAccessories.map((s) => (
                        <span key={s} className="px-3 py-1.5 rounded-lg border border-white/10 bg-surface-container-high text-sm text-on-surface">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
                {fruit.recommendedCombos && fruit.recommendedCombos.length > 0 && (
                  <div className="md:col-span-2">
                    <h3 className="text-[11px] text-on-surface-variant/70 uppercase tracking-wider font-medium mb-3">Recommended Combos</h3>
                    <div className="flex flex-wrap gap-2">
                      {fruit.recommendedCombos.map((s) => (
                        <span key={s} className="px-3 py-1.5 rounded-lg border border-white/10 bg-surface-container-high text-sm text-on-surface">{s}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          </Reveal>
        )}

        {fruit.trivia && (
          <Reveal delay={500}>
            <section className="divine-ring relative overflow-hidden rounded-2xl sm:rounded-[32px] border border-white/[0.06] bg-surface-container-low/60 backdrop-blur-sm p-6 sm:p-10 mb-8">
              <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-accent-gold/10 blur-[90px] rounded-full animate-halo-pulse pointer-events-none" />
              <div className="flex items-center gap-3 mb-4">
                <div className="relative shrink-0">
                  <span className="absolute -inset-1 bg-primary-container/40 blur-md rounded-full animate-halo-pulse"></span>
                  <div className="relative w-2 h-8 bg-primary-container rounded-full"></div>
                </div>
                <div>
                  <p className="text-[10px] text-primary uppercase tracking-[0.2em] font-medium section-kicker">Lore & Facts</p>
                  <h2 className="text-xl font-bold text-on-surface text-glow">Trivia</h2>
                </div>
              </div>
              <p className="text-sm text-on-surface-variant leading-relaxed">{fruit.trivia}</p>
            </section>
          </Reveal>
        )}

        {related.length > 0 && (
          <Reveal delay={400}>
            <section className="mb-12">
              <h3 className="text-xl font-bold text-on-surface text-glow mb-6">Related {fruit.rarity} Fruits</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {related.map((r) => {
                  const rTheme = rarityStyles[r.rarity];
                  return (
                    <Link key={r.slug} href={`/fruits/${r.slug}`} className="group block">
                      <div className="divine-ring rounded-2xl border border-white/10 bg-surface-container-low/80 p-4 transition-all duration-300 hover:border-primary-container/20 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(0,242,254,0.1)]">
                        <div className="aspect-square rounded-xl bg-surface-alt mb-3 flex items-center justify-center p-3">
                          <FruitImage fruit={r} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <h4 className="text-sm font-semibold text-on-surface mb-1">{r.name}</h4>
                        <p className={`text-[10px] font-semibold uppercase ${rTheme.badge}`}>{r.rarity}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          </Reveal>
        )}
      </div>

      <Footer />
    </main>
  );
}
