import type { MetadataRoute } from "next";
import itemsData from "@/lib/items";
import { fruits } from "@/data/fruits";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bloxfruitsworth.example";

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily" as const, priority: 1.0 },
    { url: `${baseUrl}/values`, lastModified: new Date(), changeFrequency: "hourly" as const, priority: 0.9 },
    { url: `${baseUrl}/items`, lastModified: new Date(), changeFrequency: "daily" as const, priority: 0.9 },
    { url: `${baseUrl}/calculator`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/trading`, lastModified: new Date(), changeFrequency: "hourly" as const, priority: 0.7 },
    { url: `${baseUrl}/rate`, lastModified: new Date(), changeFrequency: "daily" as const, priority: 0.6 },
    { url: `${baseUrl}/giveaways`, lastModified: new Date(), changeFrequency: "daily" as const, priority: 0.5 },
    { url: `${baseUrl}/donators`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.4 },
  ];

  const fruitPages: MetadataRoute.Sitemap = fruits.map((fruit) => ({
    url: `${baseUrl}/fruits/${fruit.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const itemPages: MetadataRoute.Sitemap = itemsData.items.map((item) => ({
    url: `${baseUrl}/item/${item.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...fruitPages, ...itemPages];
}
