import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Giveaways — Blox Fruits Community Events | BloxFruitsWorth",
  description: "Join Blox Fruits giveaways and win free fruits, gamepasses, and more. Community-hosted events with real prizes. Coming soon!",
  robots: { index: false, follow: false },
  alternates: { canonical: "/giveaways" },
};

export default function GiveawaysPage() {
  return (
    <main className="min-h-screen bg-background text-on-surface flex flex-col">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center px-6 gap-6">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full w-48 h-48 -top-12 left-1/2 -translate-x-1/2" />
          <span className="material-symbols-outlined text-7xl text-primary/40 relative" style={{ fontVariationSettings: "'FILL' 1' wght' 300" }}>
            card_giftcard
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-on-surface text-center">Coming Soon</h1>
        <p className="text-on-surface-variant text-center max-w-md">
          The Community Giveaways feature is under development. Check back soon to enter and host giveaways.
        </p>
      </div>
      <Footer />
    </main>
  );
}
