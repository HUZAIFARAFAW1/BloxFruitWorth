import type { Metadata } from "next";
import { formatValue } from "@/lib/format";
import itemsData from "@/lib/items";
import ItemDetailClient from "./page.client";

export async function generateStaticParams() {
  return itemsData.items.map((item) => ({ id: item.id }));
}

interface ItemPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ItemPageProps): Promise<Metadata> {
  const { id } = await params;
  const item = itemsData.items.find((i) => i.id === id);
  if (!item) {
    return { title: "Item Not Found — BloxFruitsWorth" };
  }
  return {
    title: `${item.name} — ${item.rarity} ${item.type} Value & Price | BloxFruitsWorth`,
    description: `${item.name} trading value: ${formatValue(item.valueBeli)}. ${item.rarity} ${item.type} item. Demand: ${item.demand}. Check the latest Blox Fruits market price and trends.`,
    openGraph: {
      title: `${item.name} — ${formatValue(item.valueBeli)} | BloxFruitsWorth`,
      description: `${item.name} Blox Fruits item value: ${formatValue(item.valueBeli)}. ${item.rarity} ${item.type}.`,
      images: [{ url: item.imageUrl, width: 1200, height: 630, alt: item.name }],
    },
  };
}

export default function ItemDetailPage() {
  return <ItemDetailClient />;
}
