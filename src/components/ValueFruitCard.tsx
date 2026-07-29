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
      className="group relative bg-surface-container-low rounded-2xl p-5 hover:bg-surface-container transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(0,242,254,0.1)] cursor-pointer block"
    >
      <div className="absolute top-4 right-4 z-10">
        <span className={`material-symbols-outlined text-[20px] ${trend.color}`}>{trend.icon}</span>
      </div>

      <div className="relative w-full aspect-square rounded-xl bg-surface-alt mb-6 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-surface-alt via-transparent to-transparent opacity-60" />
        <img
          src={fruit.image}
          alt={fruit.name}
          className="w-32 h-32 object-contain group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute bottom-2 left-2 flex items-center gap-1">
          <div className="px-2 py-0.5 rounded bg-background/80 backdrop-blur text-[10px] font-semibold uppercase tracking-wider text-on-surface">
            {fruit.rarity}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col">
          <h3 className="text-[18px] font-semibold text-on-surface leading-tight">
            {fruit.name}
            {fruit.altName && <span className="font-body-sm text-body-sm text-on-surface-variant ml-1.5">({fruit.altName})</span>}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm font-semibold text-accent-gold">{formatValue(fruit.tradingValue)}</span>
            <span className={`text-[12px] font-medium ${trend.color}`}>{change}%</span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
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
