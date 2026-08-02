import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import ErrorBoundary from "@/components/ErrorBoundary";
import { AuthProvider } from "@/context/AuthContext";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import MobileNav from "@/components/MobileNav";
import Script from "next/script";
import "./globals.css";

const GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE = "GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bloxworth-three.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#131316",
};

export const metadata: Metadata = {
  title: "BloxFruitsWorth | Premium Blox Fruits Trading Values & Market Hub",
  description: "Track Blox Fruits trading values, demand trends, and market insights. The most comprehensive fruit value database for serious traders.",
  keywords: ["Blox Fruits", "trading values", "fruit values", "Blox Fruits market", "Blox Fruits trading", "fruit prices"],
  metadataBase: new URL(siteUrl),
  icons: { icon: "/tab-icon.png", apple: "/apple-touch-icon.png", shortcut: "/tab-icon.png" },
  manifest: "/manifest.json",
  openGraph: {
    title: "BloxFruitsWorth | Premium Blox Fruits Trading Values",
    description: "Track Blox Fruits trading values, demand trends, and market insights.",
    type: "website",
    siteName: "BloxFruitsWorth",
    locale: "en_US",
    url: siteUrl,
    images: [{ url: `${siteUrl}/opengraph-image`, width: 1200, height: 630, alt: "BloxFruitsWorth" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BloxFruitsWorth | Premium Blox Fruits Trading Values",
    description: "Track Blox Fruits trading values, demand trends, and market insights.",
    images: [`${siteUrl}/opengraph-image`],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "BloxFruitsWorth",
              url: siteUrl,
              description: "Premium Blox Fruits trading values, demand trends, and market insights database.",
              inLanguage: "en-US",
              publisher: {
                "@type": "Organization",
                name: "BloxFruitsWorth",
                url: siteUrl,
              },
              potentialAction: {
                "@type": "SearchAction",
                target: `${siteUrl}/items?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-full bg-[#131316] text-[#e5e1e6]" suppressHydrationWarning>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-primary focus:text-on-primary focus:rounded-lg focus:outline-2 focus:outline-primary-container">
          Skip to content
        </a>
        {gtmId && (
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gtmId}`}
            strategy="afterInteractive"
          />
        )}
        {gtmId && (
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gtmId}');`}
          </Script>
        )}
        <ErrorBoundary><AuthProvider>{children}</AuthProvider></ErrorBoundary>
        <MobileNav />
        <Suspense>
          <GoogleAnalytics />
        </Suspense>
        <Analytics />
        <SpeedInsights />
        {adsenseId && (
          <Script
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            strategy="afterInteractive"
            crossOrigin="anonymous"
          />
        )}
      </body>
    </html>
  );
}
