import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rate & Review — Blox Fruits Community Ratings | BloxFruitsWorth",
  description: "Rate and review Blox Fruits items. Share your opinion on fruits, swords, guns, and gamepasses. Community-driven ratings for every item.",
  alternates: { canonical: "/rate" },
  openGraph: {
    title: "Community Ratings — BloxFruitsWorth",
    description: "Rate and review Blox Fruits items. See what the community thinks.",
  },
};

export default function RateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
