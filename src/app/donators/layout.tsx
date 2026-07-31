import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donators — Support BloxFruitsWorth | Blox Fruits Value Hub",
  description: "Support BloxFruitsWorth and get featured as a donator. Help us maintain the most accurate Blox Fruits trading value database.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/donators" },
  openGraph: {
    title: "Donators — Support BloxFruitsWorth",
    description: "Support BloxFruitsWorth and help maintain the most accurate Blox Fruits values.",
  },
};

export default function DonatorsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
