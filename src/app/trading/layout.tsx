import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trade Ads — Blox Fruits Trading Marketplace | BloxFruitsWorth",
  description: "Post and browse Blox Fruits trade ads. Find fair trades for fruits, perm fruits, gamepasses, and more. Connect with traders in real-time.",
  alternates: { canonical: "/trading" },
  openGraph: {
    title: "Blox Fruits Trade Marketplace | BloxFruitsWorth",
    description: "Post trade ads and find the best deals for Blox Fruits items.",
  },
};

export default function TradingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
