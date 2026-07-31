import { formatValue } from "@/lib/format";

interface GamepassItem {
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

interface GamepassesSectionProps {
  gamepasses: GamepassItem[];
}

const gamepassOrder = ["Dark Blade", "Fruit Notifier", "Fast Boats", "2x Mastery", "2x Money"];

export default function GamepassesSection({ gamepasses }: GamepassesSectionProps) {
  const ordered = gamepassOrder
    .map((name) => gamepasses.find((g) => g.name === name) || gamepasses.find((g) => g.name.includes(name)))
    .filter(Boolean) as GamepassItem[];

  const displayItems = ordered.length >= 5 ? ordered : gamepasses.slice(0, 5);

  return (
    <section className="w-full px-6 lg:px-8 py-16 bg-surface-container-low">
      <div className="mb-10 text-center">
        <h2 className="font-headline-lg text-headline-lg text-on-surface">Gamepasses &amp; Currency</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {displayItems.map((item) => (
          <div
            key={item.id}
            className="bg-surface-glass p-4 rounded-2xl border border-white/5 text-center group hover:-translate-y-1 transition-all duration-300"
          >
            <img
              className="w-16 h-16 mx-auto mb-3 object-contain group-hover:scale-110 transition-transform duration-300"
              src={item.imageUrl}
              alt={item.name}
            />
            <p className="font-label-md text-on-surface">{item.name}</p>
            <p className="text-accent-gold font-label-sm">{formatValue(item.valueBeli)} Value</p>
          </div>
        ))}
      </div>
    </section>
  );
}
