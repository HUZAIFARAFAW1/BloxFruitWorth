import Link from "next/link";
import { rarityStyles } from "@/data/fruits";
import { formatValue } from "@/lib/format";
import FruitImage from "@/components/FruitImage";
import type { Fruit } from "@/types/fruit";

interface FruitCardProps {
  fruit: Fruit;
}

const demandColors = ["", "bg-red-500", "bg-red-500", "bg-red-400", "bg-orange-400", "bg-orange-300", "bg-yellow-400", "bg-lime-400", "bg-green-400", "bg-emerald-400", "bg-emerald-300"];

export default function FruitCard({ fruit }: FruitCardProps) {
  const theme = rarityStyles[fruit.rarity];

  return (
    <Link href={`/fruits/${fruit.slug}`} className="group block rounded-xl border border-white/[0.06] bg-[#0e0e14] p-4 transition-all duration-200 hover:scale-105 hover:border-primary/50 hover:bg-[#13131b]">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">{fruit.type}</p>
          <h3 className="mt-0.5 text-base font-semibold text-white truncate">
            {fruit.name}
            {fruit.altName && <span className="font-body-sm text-body-sm text-gray-500 ml-1.5">({fruit.altName})</span>}
          </h3>
        </div>
        <span className={`shrink-0 rounded px-2 py-0.5 text-[10px] font-semibold uppercase ${theme.badge}`}>
          {fruit.rarity}
        </span>
      </div>
      <div className="mb-3 flex items-center justify-center rounded-lg bg-white/[0.02] p-4">
        <FruitImage fruit={fruit} className="h-20 w-20 transition duration-200 group-hover:scale-110" />
      </div>
      <div className="space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-gray-500">Value</span>
          <span className="font-semibold text-gray-200">{formatValue(fruit.tradingValue)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-500">Demand</span>
          <div className="flex items-center gap-2">
            <div className="h-1 w-12 overflow-hidden rounded-full bg-white/[0.06]">
              <div className={`h-full rounded-full ${demandColors[fruit.demand] || "bg-gray-500"}`} style={{ width: `${(fruit.demand / 10) * 100}%` }} />
            </div>
            <span className="text-orange-300 font-medium">{fruit.demand}/10</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-500">Tier</span>
          <span className="text-gray-300">{fruit.currentTier}</span>
        </div>
        <div className="flex items-center justify-between pt-1.5 border-t border-white/[0.06]">
          <span className={`text-[10px] font-medium uppercase tracking-[0.1em] ${
            fruit.valueStatus === "Rising" ? "text-emerald-500" :
            fruit.valueStatus === "Falling" ? "text-red-400" : "text-gray-600"
          }`}>
            {fruit.valueStatus === "Rising" ? "↑ Rising" : fruit.valueStatus === "Falling" ? "↓ Falling" : "→ Stable"}
          </span>
          <span className="text-[10px] text-gray-600">{fruit.releaseUpdate}</span>
        </div>
      </div>
    </Link>
  );
}
