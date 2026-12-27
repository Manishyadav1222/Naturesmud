# 01. Master SEO & GEO Audit — NaturesMud (`https://naturesmud.com`)

**Audit Date:** 2026-12-02  
**Primary Domain:** `https://naturesmud.com` (`https://naturesmud.shop` redirects 301 -> `.com`)  
**Framework & Stack:** Next.js `15.5.22` (App Router, `output: 'standalone'`), Tailwind CSS, React 19, PHP/MySQL API backend (`api.naturesmud.shop`)  
**Crawl Coverage:** `159` live URLs audited (`152` URLs in `sitemap.xml` + `sitemap-images.xml`, `llms.txt`, `/api/entities/products`, `/merchant-feed.xml`, `/cart`, `/checkout`, `/search`) and `117` Next.js App Router source files + `34` catalog SKUs + `33` blog posts + `24` recipes inspected.

---

## 1. Executive Summary & Audit Scorecard

| Area | Verified Current Status | Severity | Key Finding |
|---|---|---|---|
| **Product Catalog Reconciliation** | `34` active SKUs match identically across `products.json`, `lib/data/products.ts`, `public/products.json`, and `api.naturesmud.shop` | **Verified** | Earlier legacy guides (`baby-feeding-guide.ts`, `baby-food-nepal-6-months-chart-weaning-guide`, `catalog`, `baby-weaning`) still reference **32 SKUs** and **25 mismatched prices/weights**. Archived SKUs (`barley-grass-powder`, `mustard-oil`, `dried-apricots`, `golden-raisins-kismis`) remain promoted in active blogs & recipes despite 301 redirects in `next.config.mjs`. |
| **Baby-Feeding & Shilajit Clinical Safety** | CRITICAL DEFECT in active blog & `baby-feeding-guide.ts` | **P0** | `[B1] baby-food-nepal-6-months-chart-weaning-guide` and `lib/data/baby-feeding-guide.ts` list **Pure Shilajit Resin** with the claim *"Postpartum mother recovery & breastfeeding vitality / nursing stamina"*. **Must remove immediately** — Shilajit must never be promoted for infants, pregnancy, or breastfeeding. |
| **Product Review Schema (`AggregateRating`)** | Fallback hardcoded `4.9 / 24 reviews` emitted on **all 34 SKUs** with `0` real DB reviews | **P0** | Live `api.naturesmud.shop` returns `0` reviews across all 34 SKUs, yet `app/products/[slug]/page.tsx` injects `ratingValue: 4.9, reviewCount: 24`. Violates Google Merchant Listing & Review Snippet policies. |
| **Live `[TODO_OWNER]` Exposure** | `/quality-and-proof` renders raw `[TODO_OWNER: Pending ...]` text publicly | **P0** | Unfilled DFTQC Registration, PAN/VAT, and Lab COA brackets undermine YMYL E-E-A-T and buyer confidence. |
| **Title Tag Double-Brand Bug** | `23+` live URLs output `| NatureMud | NatureMud` (`66–101` chars) | **P1** | Routes missing `title: { absolute: '...' }` inherit `app/layout.tsx`'s `template: '%s | NatureMud'`, causing truncation and repetitive branding across `/powders-in-*`, `/dry-fruits-*`, `/baby-weaning`, `/facts`, `/category`. |
| **Technical Routing (`/search`, `/offers`, Geo Overlap)** | `/search` returns HTTP `404`; `/offers` renders `0` `<h1>` tags on SSR; `sitemap.xml` includes overlapping legacy & `/nepal/[city]` pages | **P1** | Clean up `/search` -> `/products` redirect, convert `/offers` H1 to SSR HTML, update `app/layout.tsx` GPS coordinates (`27.6915, 85.342` -> Sitapaila), remove archived `Rosemary` label in `OfferCatalog`, and establish clear differentiation/consolidation between `/powders-in-[city]` and `/nepal/[city]`. |
| **Meta Descriptions > 160 Chars** | `40` indexed URLs exceed `165` chars | **P1** | Homepage (`201` chars), `/baby-weaning` (`172`), `/locations` (`207`), `/offers` (`175`), etc. risk Google SERP truncation. |
| **Merchant Listing & ProductVariants** | `Product` + `Offer` + `OfferShippingDetails` + `MerchantReturnPolicy` present on all `34` SKUs | **P2** | Add `ProductGroup` / `hasVariant` linking multi-size/multi-style pairs (Coconut Oil `180ml`/`500ml`, Almonds Raw/Roasted, Cashews Raw/Roasted) and omit empty/placeholder ratings until verified customer reviews exist. |

---

## 2. Reconciled Product Inventory Discrepancy Report

Comparing live `api.naturesmud.shop/api/v1/products?per_page=100` (`34` items), `lib/data/products.ts` (`34` items), `products.json` (`34` items), and internal content references:

1. **Product Catalog Parity (`products.json` vs Live MySQL API):** `0` mismatches (`34/34` slugs and prices synchronized). All `34` `/products/[slug]` URLs return HTTP `200`, `1` `<h1>`, valid canonical URLs, zero missing `<img>` `alt` attributes, and rich copy (`~2,500–3,000+` rendered words).
2. **Legacy Content & Guide Mismatches (25/34 SKUs out of sync inside baby guide):**
   - `lib/data/baby-feeding-guide.ts` (`BABY_FEEDING_32_PRODUCTS` variable holds `34` entries, with outdated prices/weights on `25` products — e.g., Freeze-Dried Avocado Powder `Rs. 990/100g` vs real `Rs. 790/80g`, Strawberry Powder `Rs. 990/100g` vs real `Rs. 1,395/80g`, Virgin Coconut Oil 500ml `Rs. 850` vs real `Rs. 1,750`, Raw Cashew `200g` vs real `150g`, Chia Seeds called `"Organic Chia Seeds"` at `Rs. 650` vs real `Chia Seeds` at `Rs. 495`).
   - Blog post `[B1] baby-food-nepal-6-months-chart-weaning-guide` mirrors all 25 stale prices/weights AND misses `Amla Powder` & `Dried Prunes`.
   - Blog post `[B10] how-to-test-pure-himalayan-shilajit-resin-at-home-nepal` references an image ALT with `30 GM` whereas the actual SKU is `20 GM` (`Rs. 1,995`).
3. **Discontinued SKUs Still Featured in Active Blogs/Recipes:**
   - `next.config.mjs` permanently redirects (301) old SKUs (`/products/barley-grass-powder`, `/products/pure-natural-yellow-mustard-oil`, `/products/dried-apricots`, `/products/golden-raisins-kismis`, `/products/sunflower-seeds`), **but active blogs/recipes still link and price them**:
     - Blog `[B8]` (`cold-pressed-virgin-coconut-oil-and-mustard-oil-guide-nepal`) & Recipe `[R17]` (`traditional-nepali-aloo-dum-cold-pressed-mustard-oil`) quote `"Yellow Mustard Oil (Rs. 360 / 1 Ltr)"`.
     - Blog `[B15]` (`barley-grass-powder-in-nepal-morning-drink-nutrition-guide`) & Recipe `[R13]` (`himalayan-barley-grass-morning-detox-water`) feature discontinued Barley Grass Powder.
     - Blog `[B20]` features discontinued Apricots & Golden Raisins.
4. **Homepage / Catalog / Secondary Page Gaps:**
   - `/catalog` metadata still advertises `"32 pure dehydrated fruits..."` while `CatalogClient.tsx` lists `34`.
   - `/baby-weaning` hero H1, metadata, and `MedicalWebPage` schema hardcode `"32 Whole Foods"`, and `MedicalWebPage` lacks a real accredited clinical reviewer.
   - `app/our-story/page.tsx` remains in the filesystem even though `next.config.mjs` 301-redirects `/our-story` -> `/about` (plus `/our-story` appears `○ Static` in build).

---

## 3. Immediate Priority Matrix Before Stage 4 Code Changes

- **P0 (Critical Compliance, Policy & Clinical Safety):**
  1. Remove Shilajit-for-breastfeeding/postpartum recommendation from `[B1]`, `[B10]`, and `lib/data/baby-feeding-guide.ts`.
  2. Remove hardcoded fallback `AggregateRating` (`4.9` / `24`) in `app/products/[slug]/page.tsx` when `verifiedReviewCount === 0`.
  3. Replace public `[TODO_OWNER]` strings on `/quality-and-proof` with transparent factual batch/process copy (or upload actual verified DFTQC/PAN/lab documents from owner first).
- **P1 (High-Impact Technical & On-Page SEO):**
  4. Fix `| NatureMud | NatureMud` double brand suffixes & trim `title <= 60 chars` and `meta <= 155 chars` across all affected pages.
  5. Synchronize all `25` stale SKU prices/weights & label claims (`"Organic"`) in `baby-feeding-guide.ts` and `[B1]`.
  6. Add redirect/route for `/search` -> `/products` cleanly (eliminates `404` & duplicate homepage title/meta on `_not-found`).
  7. Render an explicit `<h1>` in SSR on `/offers`.
  8. Reconcile or clearly differentiate legacy location pages (`/powders-in-[city]`, `/dry-fruits-in-[city]`) vs new `/nepal/[city]` hubs to avoid doorway duplication and keyword cannibalization.
  9. Fix `app/layout.tsx` `GeoCoordinates` to match Sitapaila (`27.717, 85.276` — verify exact pin) and remove `"Rosemary"` from `hasOfferCatalog`.
- **P2 / P3 (Content Authority, GEO & Merchant Richness):**
  10. Handle discontinued SKU blogs/recipes (`[B8]`, `[B15]`, `[B20]`, `[R13]`, `[R17]`) — update/redirect to Coconut Oil / Moringa / Figs / Dates.
  11. Implement `ProductGroup` schema for multi-variant pairs & populate verified/estimated nutrition data across all 24+ recipes.
  12. Expand thin blogs (`[B13]`–`[B28]`) from `~350` words into deep Nepal-contextualized guides and execute the 90-day 6-pillar editorial roadmap.
