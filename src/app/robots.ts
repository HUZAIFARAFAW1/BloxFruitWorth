import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bloxfruitsworth.example";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/login", "/register", "/giveaways", "/donators"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
