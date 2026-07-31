import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WFLCalculatorComponent from "@/components/WFLCalculatorComponent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WFL Trade Calculator | BloxFruitsWorth",
  description: "Compare trading values and find out if a trade is a Win, Fair, or Lose using our Blox Fruits trade calculator.",
  alternates: { canonical: "/calculator" },
  openGraph: {
    title: "Blox Fruits WFL Calculator | BloxFruitsWorth",
    description: "Compare trading values instantly. Win, Fair, or Lose calculator for Blox Fruits trades.",
  },
};

export default function CalculatorPage() {
  return (
    <main className="min-h-screen bg-background text-on-surface">
      <Navbar />
      <section className="relative px-4 lg:px-8 py-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Advanced Trading Tools
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-on-surface">
              WFL Calculator
            </h1>
            <p className="text-lg leading-relaxed text-on-surface-variant max-w-2xl">
              Determine the ultimate outcome of your trades with our real-time
              value analysis engine. We calculate value, demand, and stability
              instantly.
            </p>
          </div>
        </div>
      </section>
      <WFLCalculatorComponent />
      <Footer />
    </main>
  );
}
