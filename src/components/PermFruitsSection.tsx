import { formatValue } from "@/lib/format";

interface PermItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  rarity: string;
  type: string;
  valueBeli: number;
  valueFormatted: string;
  demand: string;
  trend: string;
  imageUrl: string;
  description: string;
}

interface PermFruitsSectionProps {
  perms: PermItem[];
}

export default function PermFruitsSection({ perms }: PermFruitsSectionProps) {
  const displayPerms = perms.slice(0, 4);

  return (
    <section className="w-full px-6 lg:px-8 py-16">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-headline-lg text-on-surface">Permanent Fruits</h2>
          <p className="text-on-surface-variant text-body-md mt-2">The highest tier of trading assets.</p>
        </div>
        <div className="flex gap-2">
          <button aria-label="Previous items" className="p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors cursor-pointer min-w-11 min-h-11 flex items-center justify-center">
            <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">chevron_left</span>
          </button>
          <button aria-label="Next items" className="p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors cursor-pointer min-w-11 min-h-11 flex items-center justify-center">
            <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">chevron_right</span>
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {displayPerms.map((item) => (
          <div
            key={item.id}
            className="bg-surface-glass border border-white/5 rounded-2xl p-6 group hover:-translate-y-2 transition-all duration-300"
          >
            <div className="flex justify-between items-center mb-6">
              <span className="px-2 py-0.5 bg-accent-gold/10 text-accent-gold text-[10px] font-bold rounded uppercase">Perm</span>
              <span className="text-label-sm text-on-surface-variant">
                {item.demand} Demand
              </span>
            </div>
            <img
              className="w-24 h-24 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 object-contain"
              src={item.imageUrl}
              alt={item.name}
              loading="lazy"
            />
            <h4 className="text-center text-[18px] font-semibold mb-2">{item.name.replace("Permanent ", "Perm ")}</h4>
            <p className="text-center text-label-md text-accent-gold mb-6">Value: {formatValue(item.valueBeli)}</p>
            <button className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl text-label-sm transition-colors border border-white/5 cursor-pointer min-h-11">
              View Details
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
