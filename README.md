# DHA Watch

DHA Pakistan, explained for overseas buyers — maps, sector prices in PKR + approximate
USD, sample plots, and plain-English guides. By Zaak (Teach with Zaak, @tech_with_zaak).

Independent information portal. Not affiliated with DHA or any Defence Housing Authority.
Branding, copy and presentation are original; map data © OpenStreetMap contributors,
satellite imagery by Esri.

## What's inside

- **Home** — hero, trust strip, DHA city grid, how it works, Gujranwala map + price
  table, sample plots, For Agencies (featured listings + WhatsApp AI agent offer),
  guides preview, consultation form.
- **Cities** (`/cities`, `/cities/[slug]`) — DHA Gujranwala in full (interactive Leaflet
  map, all 16 sectors/zones with per-sector OSM maps and PKR + USD price tables);
  Lahore, Islamabad, Karachi, Multan, Bahawalpur, Peshawar, Quetta and DHA City Karachi
  as honest information pages with location maps and "ask for live rates" (no invented
  prices).
- **Plots** (`/plots`) — clearly labelled sample plots table (Sector | Size | Price PKR |
  USD approx | Enquire → Instagram).
- **Guides** (`/guides`, `/guides/[slug]`) — File vs Plot; Buying from abroad / transfer;
  Power of Attorney; Possession & development charges. General information, not legal advice.
- **Chatbot** — rule-based, no API key. Answers Gujranwala sector prices, budgets, city
  info and guides; hands over to Instagram DM.
- **Lead form** — posts to `/api/lead`, which forwards server-side to the EstateCRM
  dashboard (`real-estate-dashboard-general.vercel.app/api/leads`). Graceful Instagram
  fallback if that fails. Nothing is stored on DHA Watch itself.

## Data notes

- Gujranwala sector ranges are Zaak's shared pricing data. The site reads the shared
  Google Sheet CSV hourly (`NEXT_PUBLIC_DHA_PRICES_CSV_URL` overrides the default) and
  falls back to code data in `src/data/site.ts` on any failure.
- USD figures use one editable constant: `PKR_PER_USD = 280` in `src/data/site.ts`.
  Labelled approximate everywhere.
- Sample plots are samples. Replace with real inventory in `src/data/site.ts`
  (`samplePlots`) when agencies supply listings.
- Logo is a text wordmark — no binary assets, so a clone builds clean.

## Run

```bash
npm install
npm run dev    # local
npm run build  # production build
```

Stack: Next.js 14 App Router + TypeScript + Tailwind + Leaflet. Mobile-first.
