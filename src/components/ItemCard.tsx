'use client';

import { useState } from "react";
import Link from "next/link";
import { formatValue } from "@/lib/format";

interface TradeItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  rarity: string;
  valueBeli: number;
  valueFormatted: string;
  demand: string;
  trend: string;
  imageUrl: string;
  description?: string;
}

interface ItemCardProps {
  item: TradeItem;
  onAddToTrade?: () => void;
}

const rarityConfig: Record<string, { color: string; bg: string; border: string }> = {
  Mythical: { color: "text-rose-300", bg: "bg-rose-500/10", border: "border-rose-500/30" },
  Legendary: { color: "text-fuchsia-300", bg: "bg-fuchsia-500/10", border: "border-fuchsia-500/30" },
  Rare: { color: "text-sky-300", bg: "bg-sky-500/10", border: "border-sky-500/30" },
  Uncommon: { color: "text-emerald-300", bg: "bg-emerald-500/10", border: "border-emerald-500/30" },
  Common: { color: "text-slate-300", bg: "bg-slate-500/10", border: "border-slate-500/30" },
};

const demandColors: Record<string, string> = {
  High: "text-emerald-400",
  Medium: "text-yellow-400",
  Low: "text-red-400",
};

const trendIcons: Record<string, string> = {
  Rising: "↑",
  Stable: "→",
  Dropping: "↓",
};

const trendColors: Record<string, string> = {
  Rising: "text-emerald-400",
  Stable: "text-gray-500",
  Dropping: "text-red-400",
};

export default function ItemCard({ item, onAddToTrade }: ItemCardProps) {
  const config = rarityConfig[item.rarity] || rarityConfig.Common;
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`group relative overflow-hidden rounded-xl border ${config.border} ${config.bg} bg-opacity-50 p-2.5 sm:p-4 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/5`}>
      <div className="mb-2 sm:mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">{item.category}</p>
          <h3 className="mt-0 sm:mt-0.5 text-xs sm:text-base font-semibold text-white truncate">{item.name}</h3>
        </div>
        <span className={`shrink-0 rounded px-1.5 py-0.5 sm:px-2 text-[9px] sm:text-[10px] font-semibold uppercase ${config.color} ${config.bg} ${config.border}`}>
          {item.rarity}
        </span>
      </div>
      <div className="relative mb-2 sm:mb-3 flex items-center justify-center rounded-lg bg-black/20 p-1.5 sm:p-4">
        {item.imageUrl && !imgError ? (
          <img src={item.imageUrl} alt={item.name} className="h-14 w-14 sm:h-20 sm:w-20 object-contain transition duration-300 group-hover:scale-110" loading="lazy" onError={() => setImgError(true)} />
        ) : (
          <div className="flex h-14 w-14 sm:h-20 sm:w-20 items-center justify-center text-2xl sm:text-3xl font-bold text-gray-600">
            {item.name.charAt(0)}
          </div>
        )}
        {item.category === "Perm Fruits" && (
          <span className="absolute top-1 right-1 rounded bg-fuchsia-600/80 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            Perm
          </span>
        )}
        {item.category === "Gamepasses" && (
          <span className="absolute top-1 right-1 rounded bg-cyan-600/80 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            GP
          </span>
        )}
        {item.category === "Swords" && (
          <span className="absolute top-1 right-1 rounded bg-amber-600/80 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            Sword
          </span>
        )}
        {item.category === "Guns" && (
          <span className="absolute top-1 right-1 rounded bg-red-600/80 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            Gun
          </span>
        )}
        {item.category === "Accessories" && (
          <span className="absolute top-1 right-1 rounded bg-purple-600/80 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
            Acc
          </span>
        )}
      </div>
      <div className="space-y-1.5 sm:space-y-2 text-[11px] sm:text-xs">
        <div className="flex items-center justify-between">
          <span className="text-on-surface-variant">Value</span>
          <span className="font-semibold text-accent-gold">{formatValue(item.valueBeli)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-on-surface-variant">Demand</span>
          <span className={`font-medium ${demandColors[item.demand] || "text-gray-400"}`}>{item.demand}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-on-surface-variant">Trend</span>
          <span className={`font-medium ${trendColors[item.trend] || "text-gray-500"}`}>
            {trendIcons[item.trend] || "→"} {item.trend}
          </span>
        </div>
      </div>
      <div className="mt-2.5 sm:mt-3 flex flex-col sm:flex-row gap-1.5 sm:gap-2">
        <Link
          href={`/item/${item.id}`}
          className="flex-1 rounded-lg bg-white/5 px-3 py-1.5 sm:py-2 text-center text-[11px] sm:text-xs font-medium text-gray-300 transition hover:bg-white/10 hover:text-white min-h-9"
        >
          View Details
        </Link>
        {onAddToTrade && (
          <button
            onClick={onAddToTrade}
            className="flex-1 rounded-lg bg-cyan-500/10 px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs font-medium text-cyan-300 transition hover:bg-cyan-500/20 hover:text-cyan-200 min-h-9"
          >
            Add to Trade
          </button>
        )}
      </div>
    </div>
  );
}
