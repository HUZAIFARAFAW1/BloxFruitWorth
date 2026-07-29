import rawItems from "@/data/items.json";
import { fruits, FRUIT_IMAGE_URLS } from "@/data/fruits";
import { formatValue } from "@/lib/format";

export interface TradeItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  rarity: string;
  type: string;
  valueBeli: number;
  robuxValue: number;
  valueFormatted: string;
  demand: string;
  trend: string;
  imageUrl: string;
  description: string;
  obtainment?: string;
}

const fruitMap = new Map(fruits.map((f) => [f.slug, f]));

function demandToLabel(d: number): string {
  if (d >= 7) return "High";
  if (d >= 4) return "Medium";
  return "Low";
}

const unified: TradeItem[] = (rawItems.items as { id?: string; slug: string; name: string; category: string; description?: string; obtainment?: string; imageUrl?: string; valueBeli?: number; robuxValue?: number }[]).map((item) => {
  if (item.id?.startsWith("phys-")) {
    const fruit = fruitMap.get(item.slug);
    if (fruit) {
      return {
        id: item.id,
        slug: item.slug,
        name: item.name,
        category: item.category,
        rarity: fruit.rarity,
        type: fruit.type,
        valueBeli: fruit.tradingValue,
        robuxValue: fruit.robuxPrice,
        valueFormatted: formatValue(fruit.tradingValue),
        demand: demandToLabel(fruit.demand),
        trend: fruit.trend,
        imageUrl: fruit.image || FRUIT_IMAGE_URLS[fruit.slug] || item.imageUrl,
        description: item.description,
        obtainment: item.obtainment,
      };
    }
  }
  return item;
}) as TradeItem[];

export { unified as items };
export default { items: unified };