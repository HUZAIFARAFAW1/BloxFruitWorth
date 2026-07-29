'use client';

import { useMemo, useState } from "react";
import { fruits } from "@/data/fruits";
import ValueFilterSidebar from "@/components/ValueFilterSidebar";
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

  const handleClearAll = () => {
    setSelectedRarities([]);
    setSelectedTypes([]);
    setActiveTier("");
    setQuery("");
    setSort("highest-value");
  };

  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-8">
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

      <div className="flex-1 flex flex-col gap-8">
        <ValueSortBar
          totalCount={filteredFruits.length}
          sort={sort}
          onSortChange={setSort}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        <div className={`${viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6" : "flex flex-col gap-4"}`}>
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
    </section>
  );
}
