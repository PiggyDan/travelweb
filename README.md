# Steppeum Tour — Website

Next.js (App Router) + React + TypeScript (strict) + Tailwind CSS v4 + Framer Motion.
Site content comes from local mock data through a service layer. Trip plans, the website chat and the staff
admin area (`/admin`) run on the FastAPI backend in [`backend/`](backend/README.md); start it alongside
`npm run dev` (the site proxies `/api/*` to it, `BACKEND_URL` defaults to `http://127.0.0.1:8000`).

```bash
npm install
npm run dev        # http://localhost:3000  → redirects to /en
npm run lint
npm run typecheck
npm run build && npm start
```

## Architecture

```
mock data (src/data)  →  services (src/services)  →  pages (src/app/[locale])  →  components (props only)
```

- **Components never import `src/data`.** Pages call async services; services are the single seam to replace with REST calls.
- **Locales:** every URL is prefixed (`/en`, `/mn`, `/ja`, `/ko`, `/zh`, `/ru`). UI strings live in
  `src/i18n/dictionaries/*.ts`; `en.ts` is the source and every other file is typed against it, so a missing key
  fails the build. Server components call `getDictionary()` (`src/i18n/server.ts`, via `next/root-params`), client
  components `useT()`. `src/proxy.ts` sends un-prefixed URLs to the visitor's saved language (`NEXT_LOCALE` cookie)
  or the best `Accept-Language` match. Long-form content in `src/data` (itineraries, destination essays, journal)
  is English-only for now; pages that show it say so in other languages.
- **Currencies:** prices are authored and charged in USD. USD, EUR, GBP, JPY, KRW, CNY and MNT are display options;
  conversions use real reference rates from `/api/fx` (ExchangeRate-API open endpoint, cached 6 h, attribution shown),
  are rounded and marked "≈". If rates can't be fetched the site shows USD. Set `FX_RATES_URL=off` to disable.
- **Images:** self-hosted in `public/images`, registered once in `src/data/images.ts` with alt text and attribution.
  They are openly licensed Wikimedia Commons photos — CC BY / CC BY-SA credits are shown on `/en/gallery#credits`.
- **SEO:** `lib/metadata.ts` (title template, canonical, hreflang, OG/Twitter), `lib/structured-data.ts` (JSON-LD),
  `app/sitemap.ts`, `app/robots.ts`.

## World explorer (`/en/explore`)

A full-screen world map (MapLibre GL JS) with place search and a multi-stop route planner. The route is kept in the
URL (`?stops=…&modes=…`), so any route can be shared without an account. Mongolia is highlighted and our destinations
are pinned on the map.

```
src/app/[locale]/explore/page.tsx      page (server) → components/explorer/explorer-loader.tsx (client-only)
src/components/explorer/               map-view (MapLibre), place-search, route-panel, detail-panels, world-explorer
src/app/api/geo/search/route.ts        GET place search  → services/geo/geocoder.ts
src/app/api/geo/route/route.ts         GET one road leg  → services/geo/router.ts
src/lib/explorer/                      geometry, URL encoding, formatting, EN/MN strings (messages.ts)
public/geo/                            country facts + shapes, built by scripts/build-world-data.mjs
```

`/api/geo/*` are Next.js route handlers; they take precedence over the `/api/*` rewrite to the FastAPI backend, so the
explorer works without the backend. API keys stay server-side.

| Service | Used for | Key | Cost / limits |
| --- | --- | --- | --- |
| [OpenFreeMap](https://openfreemap.org) | Basemap tiles (light `positron`, dark `dark`) | none | Free, commercial use allowed, no request limits, **no SLA** |
| [Photon](https://photon.komoot.io) (default) | Place search | none | Free fair-use public instance, no published quota or SLA; heavy use is throttled |
| [openrouteservice](https://openrouteservice.org) | Driving / walking / cycling routes (and optional search) | `ORS_API_KEY` | Free Standard plan: 2,000 directions/day (40/min), 1,000 autocomplete/day |

Flight legs are drawn locally as great-circle lines and labelled illustrative; no schedules, fares or flight times are
shown. Without `ORS_API_KEY`, road legs say routing isn't configured instead of estimating anything.

Environment variables (Vercel → Project → Settings → Environment Variables):

| Variable | Default | Purpose |
| --- | --- | --- |
| `ORS_API_KEY` | — | Enables road routing. Server-side only; never prefix with `NEXT_PUBLIC_`. |
| `GEOCODER_PROVIDER` | `photon` | `ors` to search with openrouteservice instead (uses the same key). |
| `PHOTON_URL` | `https://photon.komoot.io` | Point at a self-hosted Photon instance. |
| `NEXT_PUBLIC_MAP_STYLE_LIGHT` / `_DARK` | OpenFreeMap styles | Swap the basemap, e.g. a MapTiler style with a domain-restricted key. |

Cost controls: search results are CDN-cached for a day and routes for a week (`Cache-Control: s-maxage`), the browser
debounces and caches searches, and each IP is limited to 60 searches and 30 route requests per minute per server
instance. For a hard global limit, add a Vercel Firewall rate-limit rule on `/api/geo/*`.

MapLibre v6 loads its Web Worker from a URL, so `npm run dev` / `npm run build` first copy it to `public/vendor/`
(`scripts/copy-maplibre-worker.mjs`, git-ignored). Regenerate the country data with the commands at the top of
`scripts/build-world-data.mjs`. Unit tests: `npm test`.

## Home journey

`src/components/journey/`: a pinned, scroll-driven story — dotted globe with flight paths converging on
Ulaanbaatar (`globe-renderer.ts`, data from `scripts/build-globe-dots.mjs`) → cruise over the clouds → final
approach and touchdown at Chinggis Khaan International Airport (real photographs) → "Welcome to Mongolia" at the
Government Palace → arrival services → Ulaanbaatar → a road trip through five landscapes, each with its own
reveal → experiences → a planner that filters the real tour catalogue. Reduced-motion visitors get still frames.

## Booking and marketplace

- `/book?kind=tour|stay|transfer|experience&item=…` — booking **requests**, saved by the backend
  (`POST /api/booking-requests`, references `DTR-…`). Nothing is reserved or charged; the UI says so and staff
  confirm by email. The contact form is stored the same way (`kind: "enquiry"`).
- `/partners` — local businesses apply to list (`POST /api/partner-applications`, references `DTP-…`).
  `/partners/[slug]` renders approved profiles from `src/data/partners.ts` (only Steppeum Tour itself today).
  Planned shapes for listings, pricing, availability and commission are in `src/types/marketplace.ts`.
- Staff work both queues at `/admin/requests` and `/admin/partners`.
- **Not built yet (needs a decision/credentials):** online payment (e.g. Stripe — needs an account and keys),
  email notifications to staff and travellers (needs an email provider), self-serve partner dashboards.

## Placeholders to replace before launch

- `src/lib/site-config.ts` — domain, email, phone, social URLs (or set `NEXT_PUBLIC_SITE_URL`)
- `src/data/testimonials.ts` — sample reviews (flagged `isPlaceholder`)
- `src/data/guest-house.ts` — rooms, rates, address, photos
- `src/data/legal.ts` — draft booking terms and privacy policy
- `src/services/inquiry-service.ts` — the newsletter does not submit anywhere yet
- `src/data/partners.ts` — Steppeum Tour profile is flagged `isPlaceholder` until verified details are added
- `src/data/destination-guides.ts` — distances, flight times and permit notes should be checked by operations
- `src/data/tours.ts` — departure dates and prices are proposals, not live availability
- Testimonials are no longer shown on the site; `src/data/testimonials.ts` holds samples flagged `isPlaceholder`
