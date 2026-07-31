import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Items — Blox Fruits Values & Prices | BloxFruitsWorth",
  description: "Browse every Blox Fruits item: fruits, perm fruits, gamepasses, swords, guns, and accessories. Real-time values, demand trends, and market data.",
  alternates: { canonical: "/items" },
  openGraph: {
    title: "All Items — Blox Fruits Value Index | BloxFruitsWorth",
    description: "Complete database of Blox Fruits item values, demand, and market trends.",
  },
};

export default function ItemsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
