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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bloxfruitsworth.example";

export async function generateMetadata({ params }: ItemPageProps): Promise<Metadata> {
  const { id } = await params;
  const item = itemsData.items.find((i) => i.id === id);
  if (!item) {
    return { title: "Item Not Found — BloxFruitsWorth" };
  }
  const title = `${item.name} Value & Trading Guide — BloxFruitsWorth`;
  const description = `Looking for ${item.name} value in Blox Fruits? Current trading value is ${formatValue(item.valueBeli)} with ${item.demand} demand. Check the latest market price, trends, and trading guide.`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `${siteUrl}/item/${item.id}`,
      images: [{ url: item.imageUrl, width: 1200, height: 630, alt: item.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: { canonical: `/item/${item.id}` },
  };
}

export default async function ItemDetailPage({ params }: ItemPageProps) {
  const { id } = await params;
  const item = itemsData.items.find((i) => i.id === id);

  const jsonLd = item
    ? [
        {
          "@context": "https://schema.org",
          "@type": "Product",
          name: item.name,
          description: item.description,
          image: item.imageUrl,
          brand: { "@type": "Brand", name: "BloxFruitsWorth" },
          category: `${item.rarity} ${item.type}`,
          offers: {
            "@type": "Offer",
            price: item.valueBeli,
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: `${siteUrl}/item/${item.id}`,
            description: `${item.name} trading value: ${formatValue(item.valueBeli)} (${item.demand} demand)`,
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: "Items", item: `${siteUrl}/items` },
            { "@type": "ListItem", position: 3, name: item.name, item: `${siteUrl}/item/${item.id}` },
          ],
        },
      ]
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ItemDetailClient />
    </>
  );
}
