'use client';

interface ValueSortBarProps {
  totalCount: number;
  sort: string;
  onSortChange: (value: string) => void;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
}

const sortOptions = [
  { value: "highest-value", label: "Value: High to Low" },
  { value: "lowest-value", label: "Value: Low to High" },
  { value: "release", label: "Newest Added" },
  { value: "highest-demand", label: "Highest Demand" },
];

export default function ValueSortBar({
  totalCount,
  sort,
  onSortChange,
  viewMode,
  onViewModeChange,
}: ValueSortBarProps) {
  return (
    <div className="bg-surface-container-low rounded-2xl px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="text-sm text-on-surface-variant font-medium">
        Showing <span className="text-primary font-bold">{totalCount}</span> items
      </div>
      <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort by"
          className="bg-surface-alt text-on-surface text-sm rounded-lg px-4 py-3 focus:outline-none border-none cursor-pointer min-h-11 flex-1 sm:flex-none"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <div className="flex bg-surface-alt rounded-lg p-1" role="group" aria-label="View mode">
          <button
            onClick={() => onViewModeChange("grid")}
            aria-label="Grid view"
            aria-pressed={viewMode === "grid"}
            className={`p-2 rounded-md transition-colors min-w-10 min-h-10 flex items-center justify-center ${viewMode === "grid" ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface"}`}
          >
            <span className="material-symbols-outlined block text-lg" aria-hidden="true">grid_view</span>
          </button>
          <button
            onClick={() => onViewModeChange("list")}
            aria-label="List view"
            aria-pressed={viewMode === "list"}
            className={`p-2 rounded-md transition-colors min-w-10 min-h-10 flex items-center justify-center ${viewMode === "list" ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface"}`}
          >
            <span className="material-symbols-outlined block text-lg" aria-hidden="true">view_list</span>
          </button>
        </div>
      </div>
    </div>
  );
}
