'use client';

import { useState } from "react";
import type { FruitType, Rarity, ValueStatus } from "@/types/fruit";

interface FilterSidebarProps {
  rarity: string;
  type: string;
  tier: string;
  status: string;
  demand: string;
  onRarityChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onTierChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onDemandChange: (value: string) => void;
  onReset: () => void;
}

const rarityOptions: Array<Rarity | "All"> = ["All", "Common", "Uncommon", "Rare", "Legendary", "Mythical"];
const typeOptions: Array<FruitType | "All"> = ["All", "Natural", "Elemental", "Beast"];
const tierOptions = ["All", "Starter", "Early Mid", "Midgame", "High Tier", "Endgame"];
const statusOptions: Array<ValueStatus | "All"> = ["All", "Rising", "Stable", "Falling"];
const demandOptions = ["All", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

export default function FilterSidebar(props: FilterSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const hasActiveFilters = props.rarity !== "All" || props.type !== "All" || props.tier !== "All" || props.status !== "All" || props.demand !== "All";

  const controls = [
    { label: "Rarity", value: props.rarity, onChange: props.onRarityChange, options: rarityOptions },
    { label: "Type", value: props.type, onChange: props.onTypeChange, options: typeOptions },
    { label: "Tier", value: props.tier, onChange: props.onTierChange, options: tierOptions },
    { label: "Status", value: props.status, onChange: props.onStatusChange, options: statusOptions },
    { label: "Demand", value: props.demand, onChange: props.onDemandChange, options: demandOptions },
  ];

  return (
    <aside className="rounded-xl border border-white/[0.06] bg-surface-container p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-on-surface-variant">Filters</p>
          {hasActiveFilters && (
            <span className="rounded-full bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-medium text-on-surface-variant">
              {[props.rarity, props.type, props.tier, props.status, props.demand].filter(v => v !== "All").length}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button onClick={props.onReset} className="text-[11px] font-medium text-on-surface-variant transition hover:text-gray-300">
              Reset
            </button>
          )}
          <button onClick={() => setCollapsed(!collapsed)} aria-label="Toggle filters" aria-expanded={!collapsed} className="text-gray-500 transition hover:text-gray-300 p-2 min-w-10 min-h-10 flex items-center justify-center">
            <svg className={`h-3.5 w-3.5 transition ${collapsed ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
      {!collapsed && (
        <div className="grid grid-cols-2 gap-3">
          {controls.map((ctrl) => (
            <div key={ctrl.label} className="space-y-1">
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-on-surface-variant">{ctrl.label}</span>
              <select
                value={ctrl.value}
                onChange={(e) => ctrl.onChange(e.target.value)}
                aria-label={ctrl.label}
                className="w-full rounded-lg border border-white/[0.06] bg-surface-container-high px-3 py-3 text-sm text-on-surface outline-none transition focus:border-white/[0.12]"
              >
                {ctrl.options.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}
