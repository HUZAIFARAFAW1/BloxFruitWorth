import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profile | BloxFruitsWorth",
  description: "View your BloxFruitsWorth profile, trade ads, and ratings.",
  alternates: { canonical: "/profile" },
  openGraph: {
    title: "Profile | BloxFruitsWorth",
    description: "View your BloxFruitsWorth profile, trade ads, and ratings.",
    siteName: "BloxFruitsWorth",
    type: "website",
  },
};

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return children;
}
