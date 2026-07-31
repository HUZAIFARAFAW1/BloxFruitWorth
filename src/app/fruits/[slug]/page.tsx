import { redirect } from "next/navigation";
import { getFruitBySlug, fruits as allFruits } from "@/data/fruits";
import { formatValue } from "@/lib/format";
import FruitDetailContent from "@/components/FruitDetailContent";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bloxfruitsworth.example";

const legacySlugs: Record<string, string> = {
  leopard: "tiger",
  rumble: "lightning",
  falcon: "eagle",
};

export async function generateStaticParams() {
  return allFruits.map((f) => ({ slug: f.slug }));
}

interface FruitDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: FruitDetailsPageProps) {
  const { slug } = await params;
  const resolved = legacySlugs[slug] || slug;
  const fruit = getFruitBySlug(resolved);
  if (!fruit) return { title: "Fruit not found - BloxFruitsWorth" };
  return {
    title: `${fruit.name} - ${fruit.rarity} Fruit | BloxFruitsWorth Trading Values`,
    description: `${fruit.name} fruit trading value: ${formatValue(fruit.tradingValue)}. Demand: ${fruit.demand}/10. ${fruit.rarity} ${fruit.type} fruit. Check the latest Blox Fruits market price, moveset, and PvP rating.`,
    alternates: { canonical: `/fruits/${resolved}` },
  };
}

export default async function FruitDetailsPage({ params }: FruitDetailsPageProps) {
  const { slug } = await params;

  const resolvedSlug = legacySlugs[slug] || slug;
  if (legacySlugs[slug]) {
    redirect(`/fruits/${resolvedSlug}`);
  }

  const fruit = getFruitBySlug(resolvedSlug);

  return (
    <>
      {fruit && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
                  { "@type": "ListItem", position: 2, name: "Values", item: `${siteUrl}/values` },
                  { "@type": "ListItem", position: 3, name: fruit.name },
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "Product",
                name: `${fruit.name} Fruit`,
                description: fruit.description,
                image: fruit.image,
                category: `Blox Fruits ${fruit.rarity} ${fruit.type} Fruit`,
                offers: [
                  {
                    "@type": "Offer",
                    name: `Physical ${fruit.name}`,
                    price: fruit.physicalValue,
                    priceCurrency: "USD",
                    availability: "https://schema.org/InStock",
                    seller: { "@type": "Organization", name: "BloxFruitsWorth" },
                  },
                  {
                    "@type": "Offer",
                    name: `Permanent ${fruit.name}`,
                    price: fruit.permanentValue,
                    priceCurrency: "USD",
                    availability: "https://schema.org/LimitedAvailability",
                    seller: { "@type": "Organization", name: "BloxFruitsWorth" },
                  },
                ],
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: fruit.demand,
                  bestRating: "10",
                  worstRating: "1",
                  ratingCount: fruit.popularity * 100,
                },
              },
            ]),
          }}
        />
      )}
      <FruitDetailContent slug={resolvedSlug} />
    </>
  );
}
