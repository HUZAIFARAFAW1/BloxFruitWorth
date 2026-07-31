import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "404 - Page Not Found | BloxFruitsWorth",
  description: "This page doesn't exist. Browse Blox Fruits trading values or return home.",
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#05070d] text-white">
      <Navbar />
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">404</p>
        <h1 className="mt-4 text-5xl font-extrabold sm:text-6xl">Page not found</h1>
        <p className="mt-4 max-w-lg text-gray-400">
          This fruit doesn&apos;t exist in our database, or the page may have been moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-2xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-500"
          >
            Go home
          </Link>
          <Link
            href="/values"
            className="rounded-2xl border border-gray-700 bg-white/5 px-6 py-3 font-semibold text-gray-200 transition hover:border-purple-500/40 hover:text-white"
          >
            Browse values
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  );
}
