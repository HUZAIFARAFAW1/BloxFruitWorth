import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrendingSection from "@/components/TrendingSection";
import MarketGrid from "@/components/MarketGrid";
import WflCta from "@/components/WflCta";
import FaqAccordion from "@/components/FaqAccordion";
import DiscordWidget from "@/components/DiscordWidget";
import LiveChatHub from "@/components/LiveChatHub";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: "BloxFruitsWorth — Blox Fruits Trading Values & Market Hub",
  description: "Track live Blox Fruits trading values, demand trends, and market insights. The most comprehensive fruit value database for serious traders. Compare prices, find trades, and win every deal.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "BloxFruitsWorth — Premium Blox Fruits Trading Values",
    description: "Track live Blox Fruits trading values, demand trends, and market insights.",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-on-surface overflow-x-hidden heavenly-bg">
      <Navbar />
      <Hero />
      <TrendingSection />
      <MarketGrid />
      <WflCta />
      <FaqAccordion />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <DiscordWidget />
      </div>
      <LiveChatHub />
      <Footer />
    </main>
  );
}
