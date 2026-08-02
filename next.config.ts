import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [96, 128, 256, 384, 512, 768, 1024],
    imageSizes: [64, 96, 128, 256],
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.wikia.nocookie.net",
        pathname: "/roblox-blox-piece/images/**",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
        pathname: "/aida-public/**",
      },
      {
        protocol: "https",
        hostname: "thumbnails.roblox.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "tr.rbxcdn.com",
        pathname: "/**",
      },
    ],
  },

  async headers() {
    const chatOrigin = process.env.NEXT_PUBLIC_CHAT_SERVER_URL
      ? (() => {
          try {
            return new URL(process.env.NEXT_PUBLIC_CHAT_SERVER_URL).origin;
          } catch {
            return "";
          }
        })()
      : "";
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Microphone is enabled for the current origin only (voice calls).
          // Camera stays blocked - voice-only calls.
          { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=(), interest-cohort=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://pagead2.googlesyndication.com https://va.vercel-scripts.com https://va.vercel-insights.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "img-src 'self' data: https://static.wikia.nocookie.net https://lh3.googleusercontent.com https://pagead2.googlesyndication.com https://thumbnails.roblox.com https://tr.rbxcdn.com",
              "font-src 'self' https://fonts.gstatic.com",
              `connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://vitals.vercel-insights.com https://apis.roblox.com https://discord.com${chatOrigin ? ` ${chatOrigin}` : ""}`,
              "frame-src 'self' https://pagead2.googlesyndication.com https://authorize.roblox.com",
              "media-src 'self' blob:",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
