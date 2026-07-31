# BloxWorth — Monetization & Deployment Guide

## Google AdSense Integration

### Setup

1. Create an AdSense account at https://adsense.google.com
2. Add your site and get your Publisher ID (`ca-pub-XXXXXXXXX`)
3. Set the ID in `.env.local`:

```
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXXXXXX
```

The AdSense script loads automatically on all pages when `NEXT_PUBLIC_ADSENSE_ID` is set.

### Ad Placement Tips

- Place ads between content sections, not inside them
- Use responsive ad units for mobile compatibility
- Avoid placing ads near interactive elements (buttons, filters)
- Recommended: Leaderboard (728x90) below hero, Rectangle (300x250) in sidebars

## Vercel Deployment

### Steps

1. Push your repository to GitHub/GitLab/Bitbucket
2. Go to https://vercel.com and import your repository
3. Set environment variables:
   - `NEXT_PUBLIC_SITE_URL` = your production URL
   - `NEXT_PUBLIC_ADSENSE_ID` = your AdSense ID (optional)
4. Deploy — Vercel auto-detects Next.js

### Custom Domain

1. Add your domain in Vercel Dashboard > Project > Domains
2. Update DNS records as instructed by Vercel
3. Update `NEXT_PUBLIC_SITE_URL` to match your domain

## Editing Values (Optional CMS)

### Google Sheets Integration

For community-managed value updates:

1. Create a Google Sheet with columns: `slug`, `valueBeli`, `demand`, `trend`
2. Publish to web (File > Share > Publish to web > CSV)
3. Fetch the CSV URL in a data refresh script

### Local Updates

Edit `src/data/items.json` directly. The site rebuilds automatically on save.

### JSON-LD Structured Data

All item pages include Product schema. The catalog page includes ItemList schema.
This helps search engines display rich results for your pages.

## Performance Checklist

- [ ] Images optimized (Next.js Image component handles this)
- [ ] Static generation for item pages (SSG with `generateStaticParams`)
- [ ] Lazy load below-fold content
- [ ] Minimal JavaScript bundles (use client components only where needed)
- [ ] Proper meta tags and Open Graph for social sharing

## Monitoring

- Use Vercel Analytics for traffic insights
- Use Google Search Console for SEO performance
- Monitor AdSense dashboard for revenue reports

---

*BloxWorth is a fan project. Not affiliated with Roblox or Gamer Robot Inc.*
