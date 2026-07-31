'use client';

import { useEffect, useMemo, useState } from "react";
import { fruits } from "@/data/fruits";
import ValueFilterSidebar, { ValueFilterControls } from "@/components/ValueFilterSidebar";
import ValueSortBar from "@/components/ValueSortBar";
import ValueFruitCard from "@/components/ValueFruitCard";

interface FruitCatalogProps {
  initialRarity?: string;
  initialSort?: string;
}

function parseReleaseValue(value: string) {
  const match = value.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}

const fruitTierGrades: Record<string, string[]> = {
  S: ["dragon", "kitsune", "tiger", "dough", "control", "yeti", "gas", "venom", "shadow", "portal", "gravity"],
  A: ["creation", "blizzard", "mammoth", "spirit", "t-rex", "buddha", "pain", "lightning"],
  B: ["phoenix", "love", "sound", "spider", "magma", "quake"],
  C: ["eagle", "ice", "diamond", "sand", "dark"],
  D: ["rocket", "spin", "blade", "spring", "bomb", "smoke", "spike", "flame"],
};

export default function FruitCatalog({ initialRarity, initialSort }: FruitCatalogProps) {
  const [query, setQuery] = useState("");
  const [selectedRarities, setSelectedRarities] = useState<string[]>(
    initialRarity && initialRarity !== "All" ? [initialRarity] : []
  );
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [activeTier, setActiveTier] = useState("");
  const [sort, setSort] = useState(initialSort || "highest-value");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    if (filtersOpen) {
      document.body.style.overflow = "hidden";
      const handler = (e: KeyboardEvent) => {
        if (e.key === "Escape") setFiltersOpen(false);
      };
      window.addEventListener("keydown", handler);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handler);
      };
    }
    document.body.style.overflow = "";
  }, [filtersOpen]);

  const toggleArray = (arr: string[], value: string) =>
    arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value];

  const filteredFruits = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const next = fruits.filter((fruit) => {
      const matchesQuery = !normalized || fruit.name.toLowerCase().includes(normalized) || fruit.slug.toLowerCase().includes(normalized);
      const matchesRarity = selectedRarities.length === 0 || selectedRarities.includes(fruit.rarity);
      const matchesType = selectedTypes.length === 0 || selectedTypes.includes(fruit.type);
      const allowedSlugs = activeTier ? (fruitTierGrades[activeTier] || []) : [];
      const matchesTier = !activeTier || allowedSlugs.includes(fruit.slug);
      return matchesQuery && matchesRarity && matchesType && matchesTier;
    });

    return [...next].sort((a, b) => {
      switch (sort) {
        case "highest-demand": return b.demand - a.demand || b.tradingValue - a.tradingValue;
        case "lowest-value": return a.tradingValue - b.tradingValue;
        case "release": return parseReleaseValue(a.releaseUpdate) - parseReleaseValue(b.releaseUpdate) || b.tradingValue - a.tradingValue;
        case "highest-value":
        default: return b.tradingValue - a.tradingValue;
      }
    });
  }, [query, selectedRarities, selectedTypes, activeTier, sort]);

  const filterCount = selectedRarities.length + selectedTypes.length + (activeTier ? 1 : 0);

  const handleClearAll = () => {
    setSelectedRarities([]);
    setSelectedTypes([]);
    setActiveTier("");
    setQuery("");
    setSort("highest-value");
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 flex flex-col lg:flex-row gap-6 lg:gap-8">
      <div className="hidden lg:block shrink-0">
        <ValueFilterSidebar
          query={query}
          onQueryChange={setQuery}
          selectedRarities={selectedRarities}
          onRarityToggle={(r) => setSelectedRarities(toggleArray(selectedRarities, r))}
          selectedTypes={selectedTypes}
          onTypeToggle={(t) => setSelectedTypes(toggleArray(selectedTypes, t))}
          activeTier={activeTier}
          onTierChange={(t) => setActiveTier(t)}
          onClearAll={handleClearAll}
        />
      </div>

      <div className="flex-1 flex flex-col gap-6 lg:gap-8">
        <div className="lg:hidden sticky top-16 z-30 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 bg-background/85 backdrop-blur-xl border-b border-white/5">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setFiltersOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={filtersOpen}
              className="flex-1 flex items-center gap-2 px-4 py-3 rounded-xl bg-surface-container-low border border-white/10 text-sm font-medium text-on-surface transition-colors min-h-11"
            >
              <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">filter_list</span>
              Filters
              {filterCount > 0 && (
                <span className="ml-auto flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-primary-container/20 text-primary-container text-[11px] font-bold">
                  {filterCount}
                </span>
              )}
            </button>
            {filterCount > 0 && (
              <button
                onClick={handleClearAll}
                className="px-3 py-2 rounded-xl text-xs font-medium text-on-surface-variant hover:text-primary transition-colors underline underline-offset-4 min-h-11"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <ValueSortBar
          totalCount={filteredFruits.length}
          sort={sort}
          onSortChange={setSort}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        <div className={`${viewMode === "grid" ? "grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-6" : "flex flex-col gap-4"}`}>
          {filteredFruits.length ? (
            filteredFruits.map((fruit) => <ValueFruitCard key={fruit.slug} fruit={fruit} />)
          ) : (
            <div className="col-span-full rounded-3xl border border-dashed border-gray-800 bg-[#0f1118]/70 p-12 text-center">
              <p className="text-lg font-semibold text-gray-300">No fruits match those filters</p>
              <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div
            className="absolute inset-0 bg-background/80 backdrop-blur-md animate-fade-in"
            onClick={() => setFiltersOpen(false)}
            aria-label="Close filters"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter fruits"
            className="absolute bottom-0 inset-x-0 max-h-[85dvh] overflow-y-auto bg-surface-container-high rounded-t-3xl border-t border-white/10 p-6 pb-[max(env(safe-area-inset-bottom),1.5rem)] animate-sheet-up"
          >
            <div className="mx-auto w-10 h-1 rounded-full bg-white/10 mb-5" />
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" aria-hidden="true">filter_list</span>
                Filters
              </h2>
              <button
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
                className="p-2 rounded-full hover:bg-white/5 transition-colors min-w-11 min-h-11 flex items-center justify-center"
              >
                <span className="material-symbols-outlined" aria-hidden="true">close</span>
              </button>
            </div>
            <ValueFilterControls
              query={query}
              onQueryChange={setQuery}
              selectedRarities={selectedRarities}
              onRarityToggle={(r) => setSelectedRarities(toggleArray(selectedRarities, r))}
              selectedTypes={selectedTypes}
              onTypeToggle={(t) => setSelectedTypes(toggleArray(selectedTypes, t))}
              activeTier={activeTier}
              onTierChange={(t) => setActiveTier(t)}
            />
            <button
              onClick={() => setFiltersOpen(false)}
              className="mt-8 w-full py-3.5 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold transition-all hover:opacity-90 min-h-11"
            >
              Show {filteredFruits.length} fruit{filteredFruits.length === 1 ? "" : "s"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
