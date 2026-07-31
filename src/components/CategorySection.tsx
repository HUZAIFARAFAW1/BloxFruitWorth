import Link from "next/link";
import ItemCard from "@/components/ItemCard";

interface TradeItem {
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

interface CategorySectionProps {
  title: string;
  subtitle: string;
  items: TradeItem[];
  accentClass: string;
}

export default function CategorySection({ title, subtitle, items, accentClass }: CategorySectionProps) {
  return (
    <section className="px-6 pb-16 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className={`text-xs font-semibold uppercase tracking-[0.25em] ${accentClass}`}>{title}</p>
            <h2 className="mt-1 text-xl font-bold text-white">{subtitle}</h2>
          </div>
          <Link
            href="/items"
            className="text-xs font-medium text-gray-500 transition hover:text-gray-300"
          >
            Browse all &rarr;
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.slice(0, 8).map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
