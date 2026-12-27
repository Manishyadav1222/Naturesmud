# 09. Technical SEO Audit & Fixes Specification — NaturesMud

**Audited Stack:** Next.js `15.5.22` (`output: 'standalone'`), App Router, React 19, cPanel Passenger + LiteSpeed, `api.naturesmud.shop` backend  
**Crawl Sample:** `159` live endpoints verified (`2026-12-02`)

---

## 1. Critical Technical Findings (Observed Live)

### P0 Findings
1. **Unverified Fallback Review Schema (`app/products/[slug]/page.tsx`)**:
   - Line `~1708` outputs `"aggregateRating": { "ratingValue": 4.9, "reviewCount": 24 }` whenever `verifiedReviewCount === 0` (`live-crawl-audit` confirms all 34 SKUs currently have `0` verified DB reviews).
   - **Action (Requires Approval):** Conditionally include `aggregateRating` and `review` only when `verifiedReviewCount > 0`.
2. **Public `[TODO_OWNER]` Tokens (`/quality-and-proof`)**:
   - `app/quality-and-proof/page.tsx` prints raw `[TODO_OWNER: Insert DFTQC License No.]`, `[TODO_OWNER: Pending PDF File]`, and `[TODO_OWNER: Insert Legal Business Name]` strings directly into crawlable HTML.
   - **Action:** Either obtain & upload the actual DFTQC Registration / PAN / Laboratory PDFs from the business owner, OR present clean factual hygiene/sourcing standards without raw internal developer placeholders.
3. **P0 YMYL / Clinical Claims & Stale Catalog Parity (`baby-feeding-guide.ts` + `[B1]`)**:
   - `25/34` SKU prices/weights wrong + `Pure Shilajit Resin` promoted for breastfeeding mothers.

### P1 Findings
4. **Title Tag Double-Brand Template Collision (`| NatureMud | NatureMud`)**:
   - Affected `23+` live indexed routes (`/category`, `/powders-in-*`, `/dry-fruits-*`, `/baby-weaning`, `/gym-fitness`, `/sugar-free`, `/fasting-snacks`, `/facts`, `/locations`, `/offers`, `/wholesale`, `/send-gifts-to-nepal`). Total title lengths reach `66–101` chars.
   - **Fix:** Use `title: { absolute: '...' }` cleanly capped `<= 60 chars` across all route metadata exports.
5. **Over-Length Meta Descriptions (`40` URLs > 165 chars)**:
   - Homepage (`201` chars), `/locations` (`207`), `/dehydrated-fruits-nepal` (`202`), `/dry-fruits-in-nepal` (`186`), `/offers` (`175`), `/baby-weaning` (`172`), etc.
   - **Fix:** Edit descriptions cleanly into `135–155` character summaries matching visible hero copy.
6. **`https://naturesmud.com/search` Returns HTTP `404`**:
   - Duplicates homepage `<title>` and meta description under `canonical: /_not-found`, `robots: noindex`. While `WebSite.potentialAction` in `app/layout.tsx` rightly targets `/products?search={search_term_string}`, `/search` itself should cleanly `redirect` (`301`/`308`) to `/products` (forwarding `?q=` or `?search=` if present) so direct visitors/links never hit 404.
7. **`https://naturesmud.com/offers` Renders Zero `<h1>` in SSR (`h1Count: 0`)**:
   - `app/offers/page.tsx` is entirely `'use client'` and defers hero rendering cleanly or uses non-`<h1>` headings. Refactor with a Server Component wrapper rendering `<h1>` on initial HTML response.
8. **Global Layout Schema Defects (`app/layout.tsx`)**:
   - `GeoCoordinates` (`27.6915, 85.342`) still point to Baneshwor while `streetAddress` is `Sitapaila, Nagarjun-4, Kathmandu 44600`.
   - `hasOfferCatalog` line `349` references archived `'Cold-Pressed Coconut Oils & Rosemary in Nepal'`.
   - Global featured `ItemList` (`34` or featured items) is injected into **every single page** (`152+` pages) instead of only the Homepage / Catalog. Move `featuredProductsSchema` exclusively to `app/page.tsx` (`Home`) so product/blog/recipe pages have focused page-level JSON-LD graphs.
9. **Location Landing Page Overlap / Doorway Audit**:
   - Currently `sitemap.xml` includes BOTH legacy category-city pages (`/powders-in-kathmandu`, `/powders-in-pokhara`, `/powders-in-chitwan`, `/powders-in-butwal`, `/powders-in-biratnagar`, `/dry-fruits-in-kathmandu`, `/dry-fruits-in-pokhara`) AND the new `/nepal/[city]` regional hubs (`/nepal/kathmandu`, `/nepal/pokhara`, `/nepal/chitwan`, `/nepal/butwal`, `/nepal/biratnagar`).
   - **Action:** Enforce distinct target intents (or 301-consolidate overlapping low-impression city pages based on Google Search Console data after 30 days) so two URLs never compete for identical city keywords.

### P2 / P3 Findings
10. **Variant Structured Data (`ProductGroup`)**: Link multi-size Coconut Oil (`180ml`/`500ml`) and Raw/Roasted Almond & Cashew pairs cleanly under Google's `ProductGroup` specification.
11. **Dead File Behind 301 (`app/our-story/page.tsx`)**: Remove redundant static route file since `next.config.mjs` redirects `/our-story` -> `/about`.
12. **Live Core Web Vitals & Search Telemetry Gap**: Verify actual field CWV (LCP, INP, CLS), index coverage, impressions, and CTR once Google Search Console & GA4 property access is connected.

---

## 2. Verified Positives Already Working Cleanly
- `https://naturesmud.shop/*` cleanly 301-redirects to `https://naturesmud.com/*`.
- All `152` sitemap URLs returned **HTTP 200** with `0` canonical mismatches, `0` schema syntax parse errors, and `0` missing `<img>` `alt` attributes across the crawl.
- `robots.txt` (`200`) properly blocks `/admin/`, `/account/`, `/cart`, `/checkout`, `/wishlist`, `/login`, `/register`, `/dashboard`, while allowing Googlebot, Googlebot-Image, OAI-SearchBot, PerplexityBot, ClaudeBot, and Google-Extended cleanly across public storefront & media assets.
- `sitemap.xml` (`200`) and `sitemap-images.xml` (`200`) stay cleanly in sync with canonical `https://naturesmud.com` URLs.
