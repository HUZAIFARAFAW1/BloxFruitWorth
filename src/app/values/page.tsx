import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FruitCatalog from "@/components/FruitCatalog";
import ValueListHeader from "@/components/ValueListHeader";
import ValueCTA from "@/components/ValueCTA";
import BackgroundFX from "@/components/BackgroundFX";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Blox Fruits Value List — Trading Prices & Tier List | BloxFruitsWorth",
  description: "Complete Blox Fruits value list with real-time trading prices. Compare fruit values, check demand, and find the best deals. Updated daily with market trends.",
  alternates: { canonical: "/values" },
  openGraph: {
    title: "Blox Fruits Value List — Trading Prices & Tier List | BloxFruitsWorth",
    description: "Complete Blox Fruits value list with real-time trading prices.",
  },
};

interface ValuesPageProps {
  searchParams: Promise<{ rarity?: string; type?: string; tier?: string; sort?: string }>;
}

export default async function ValuesPage({ searchParams }: ValuesPageProps) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-background text-on-surface overflow-x-hidden heavenly-bg relative">
      <BackgroundFX />
      <div className="relative z-10">
        <Navbar />
        <ValueListHeader />
        <FruitCatalog initialRarity={params.rarity} initialSort={params.sort} />
        <ValueCTA />
        <Footer />
      </div>
    </main>
  );
}
