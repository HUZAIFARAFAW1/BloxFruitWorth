'use client';

interface ValueFilterControlsProps {
  query: string;
  onQueryChange: (value: string) => void;
  selectedRarities: string[];
  onRarityToggle: (rarity: string) => void;
  selectedTypes: string[];
  onTypeToggle: (type: string) => void;
  activeTier: string;
  onTierChange: (tier: string) => void;
}

interface ValueFilterSidebarProps extends ValueFilterControlsProps {
  onClearAll: () => void;
}

const rarities = ["Mythical", "Legendary", "Rare", "Uncommon", "Common"];
const types = ["Natural", "Elemental", "Beast"];
const tiers = ["S", "A", "B", "C", "D"];

export function ValueFilterControls({
  query,
  onQueryChange,
  selectedRarities,
  onRarityToggle,
  selectedTypes,
  onTypeToggle,
  activeTier,
  onTierChange,
}: ValueFilterControlsProps) {
  return (
    <>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-lg" aria-hidden="true">search</span>
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className="w-full bg-surface-alt rounded-xl py-3 pl-12 pr-4 text-on-surface text-sm focus:outline-none focus:bg-surface-container transition-all"
          placeholder="Search fruits..."
          aria-label="Search fruits"
          type="text"
        />
      </div>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Rarity</span>
          <div className="grid grid-cols-1 gap-2">
            {rarities.map((rarity) => (
              <label key={rarity} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedRarities.includes(rarity)}
                  onChange={() => onRarityToggle(rarity)}
                  className="w-5 h-5 rounded bg-surface-container-high border-none checked:bg-primary transition-all accent-primary"
                />
                <span className="text-sm text-on-surface group-hover:text-primary transition-colors">{rarity}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Type</span>
          <div className="grid grid-cols-1 gap-2">
            {types.map((type) => (
              <label key={type} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(type)}
                  onChange={() => onTypeToggle(type)}
                  className="w-5 h-5 rounded bg-surface-container-high border-none checked:bg-primary transition-all accent-primary"
                />
                <span className="text-sm text-on-surface group-hover:text-primary transition-colors">{type}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Tier</span>
          <div className="flex flex-wrap gap-2">
            {tiers.map((tier) => (
              <button
                key={tier}
                onClick={() => onTierChange(activeTier === tier ? "" : tier)}
                aria-label={`Filter by tier ${tier}`}
                aria-pressed={activeTier === tier}
                className={`w-11 h-11 rounded-lg font-semibold text-sm transition-all ${
                  activeTier === tier
                    ? "bg-accent-gold text-on-tertiary"
                    : tier === "S"
                    ? "bg-surface-container-high text-accent-gold hover:bg-surface-variant"
                    : "bg-surface-container-high text-on-surface hover:bg-surface-variant"
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default function ValueFilterSidebar({
  query,
  onQueryChange,
  selectedRarities,
  onRarityToggle,
  selectedTypes,
  onTypeToggle,
  activeTier,
  onTierChange,
  onClearAll,
}: ValueFilterSidebarProps) {
  const hasFilters = selectedRarities.length > 0 || selectedTypes.length > 0 || activeTier !== "";

  return (
    <aside className="w-full lg:w-[280px] shrink-0 flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-on-surface flex items-center gap-2">
          <span className="material-symbols-outlined text-primary drop-shadow-[0_0_10px_rgba(0,242,254,0.6)]">filter_list</span>
          Filters
        </h2>
        {hasFilters && (
          <button onClick={onClearAll} className="text-xs text-on-surface-variant hover:text-primary underline underline-offset-4 transition-colors">
            Clear All
          </button>
        )}
      </div>
      <div className="glass-card rounded-2xl p-5 flex flex-col gap-6">
        <ValueFilterControls
          query={query}
          onQueryChange={onQueryChange}
          selectedRarities={selectedRarities}
          onRarityToggle={onRarityToggle}
          selectedTypes={selectedTypes}
          onTypeToggle={onTypeToggle}
          activeTier={activeTier}
          onTierChange={onTierChange}
        />
      </div>
    </aside>
  );
}
