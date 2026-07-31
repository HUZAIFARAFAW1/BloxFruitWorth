'use client';

import Link from "next/link";
import type { Fruit } from "@/types/fruit";
import { formatValue } from "@/lib/format";

interface ValueFruitCardProps {
  fruit: Fruit;
}

const trendConfig: Record<string, { icon: string; color: string }> = {
  Rising: { icon: "trending_up", color: "text-status-success" },
  Stable: { icon: "horizontal_rule", color: "text-on-surface-variant" },
  Falling: { icon: "trending_down", color: "text-status-error" },
};

export default function ValueFruitCard({ fruit }: ValueFruitCardProps) {
  const trend = trendConfig[fruit.valueStatus] || trendConfig.Stable;
  const change = fruit.valueStatus === "Rising" ? `+${(fruit.demand * 1.5).toFixed(1)}` : fruit.valueStatus === "Falling" ? `-${(fruit.demand * 1.2).toFixed(1)}` : "0.0";

  return (
    <Link
      href={`/fruits/${fruit.slug}`}
      className="group relative divine-ring bg-surface-glass backdrop-blur-md rounded-2xl p-2.5 sm:p-5 hover:bg-surface-container transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(0,242,254,0.18)] cursor-pointer block"
    >
      <div className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-10">
        <span className={`material-symbols-outlined text-[18px] sm:text-[20px] ${trend.color} drop-shadow-[0_0_8px_rgba(0,242,254,0.4)]`}>{trend.icon}</span>
      </div>

      <div className="relative h-24 sm:aspect-square rounded-lg sm:rounded-xl bg-surface-alt mb-2 sm:mb-6 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-surface-alt via-transparent to-transparent opacity-60" />
        <div className="absolute inset-6 rounded-full bg-primary-container/10 blur-2xl opacity-0 group-hover:opacity-100 group-hover:animate-halo-pulse transition-opacity" />
        <img
          src={fruit.image}
          alt={fruit.name}
          className="w-20 h-20 sm:w-32 sm:h-32 object-contain group-hover:scale-110 group-hover:drop-shadow-[0_0_25px_rgba(0,242,254,0.4)] transition-transform duration-500"
        />
        <div className="absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 flex items-center gap-1">
          <div className="px-1.5 py-0.5 sm:px-2 rounded bg-background/80 backdrop-blur text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-on-surface">
            {fruit.rarity}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:gap-4">
        <div className="flex flex-col">
          <h3 className="text-[13px] sm:text-[18px] font-semibold text-on-surface leading-snug sm:leading-tight truncate">
            {fruit.name}
            {fruit.altName && <span className="hidden sm:inline font-body-sm text-body-sm text-on-surface-variant ml-1.5">({fruit.altName})</span>}
          </h3>
          <div className="flex items-center gap-1.5 sm:gap-2 mt-0.5 sm:mt-1">
            <span className="text-xs sm:text-sm font-semibold text-accent-gold">{formatValue(fruit.tradingValue)}</span>
            <span className={`text-[10px] sm:text-[12px] font-medium ${trend.color}`}>{change}%</span>
          </div>
        </div>

        <div className="hidden sm:flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-[10px] font-medium text-on-surface-variant uppercase tracking-wider">
            <span>Demand</span>
            <span>{fruit.demand}/10</span>
          </div>
          <div className="flex gap-0.5 h-1.5 w-full">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className={`flex-1 rounded-full ${
                  i < fruit.demand
                    ? "bg-status-success shadow-[0_0_8px_rgba(0,230,118,0.4)]"
                    : "bg-surface-variant"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 rounded-2xl transition-all pointer-events-none" />
    </Link>
  );
}
