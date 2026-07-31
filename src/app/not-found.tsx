import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Starfield from "@/components/Starfield";

export const metadata: Metadata = {
  title: "404 - Page Not Found | BloxFruitsWorth",
  description: "This page doesn't exist. Browse Blox Fruits trading values or return home.",
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background text-on-surface heavenly-bg overflow-hidden">
      <Starfield />
      <Navbar />
      <div className="relative flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/10 blur-[110px] rounded-full pointer-events-none animate-halo-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-gold/10 blur-[100px] rounded-full pointer-events-none animate-halo-pulse" style={{ animationDelay: "-3s" }} />
        <div className="relative">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary section-kicker">404</p>
          <h1 className="mt-4 text-5xl font-extrabold sm:text-6xl text-on-surface text-glow">
            <span className="bg-gradient-to-r from-primary-container via-primary to-accent-gold bg-clip-text text-transparent">Page not found</span>
          </h1>
          <p className="mt-4 max-w-lg text-on-surface-variant">
            This fruit doesn&apos;t exist in our database, or the page may have been moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="btn-shine relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary-container via-primary to-accent-gold px-6 py-3 font-semibold text-background transition hover:shadow-[0_0_35px_rgba(0,242,254,0.4)] hover:scale-[1.03]"
            >
              Go home
            </Link>
            <Link
              href="/values"
              className="rounded-2xl border border-white/10 bg-surface-container-low/60 backdrop-blur-sm px-6 py-3 font-semibold text-on-surface transition hover:border-primary-container/40 hover:text-primary-container hover:shadow-[0_0_25px_rgba(0,242,254,0.15)]"
            >
              Browse values
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
