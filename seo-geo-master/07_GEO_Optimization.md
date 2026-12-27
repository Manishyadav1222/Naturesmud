# 07. Generative Engine Optimization (GEO) Strategy — NaturesMud Nepal

> **Reference Standard:** Aligned strictly with Google Search Central (*Optimizing your website for generative AI features on Google Search* / AI Overviews & AI Mode) and *Merchant Listing Structured Data* documentation.  
> **Important Reality Check:** Neither custom AI text files (`llms.txt`) nor Schema additions guarantee AI citations in Google AI Overviews, ChatGPT Search, Perplexity, Gemini, or Bing Copilot. Per Google's own engineering documentation, AI features draw directly from Google's core Search index via **Retrieval-Augmented Generation (RAG)** and **Query Fan-Out** — meaning crawlable text, verified entity alignment, Merchant Listing accuracy, and high-trust human E-E-A-T content remain the true foundations.

---

## 1. Entity Disambiguation & Knowledge Consistency

NaturesMud faces one core entity challenge: consumers or generic models unfamiliar with the brand may confuse the word **"Mud"** with cosmetic clay masks or mud skincare.

### Verified Core Brand Entity Facts (Consistent Everywhere)
- **Canonical Brand Name:** `NatureMud` / `NaturesMud Nepal` (`नेचर्स मड`)
- **Entity Classification:** Edible natural whole foods, single-ingredient dried fruits, freeze-dried/cold-milled superfood powders, whole nuts, edible seeds, cold-pressed edible coconut oil, and culinary/mineral salts & resin — **NOT clay masks or cosmetics**.
- **Canonical URL:** `https://naturesmud.com` (`https://naturesmud.shop` permanently redirects `301` to `.com`)
- **Headquarters Address:** `Sitapaila, Nagarjun-4, Kathmandu 44600, Nepal`
- **Phone / WhatsApp:** `+977-9713888002`
- **Active Catalog:** `34` verified products (`products.json` / `lib/data/products.ts` / live API)
- **Shipping Rule:** Kathmandu Valley (Kathmandu, Lalitpur, Bhaktapur) `Rs. 100` (`24–48h`); Outside Valley major cities / all 77 districts `Rs. 150–200` (`2–5 business days`); **Free nationwide delivery over `Rs. 3,000`** (`siteConfig.freeShippingThreshold`).

### Required Consistency Corrections Across Entities
1. **Fix `app/layout.tsx` `LocalBusiness` GPS coordinates:** Update legacy Baneshwor coordinates (`27.6915, 85.342`) to verified Sitapaila coordinates, and remove `"Rosemary"` from `hasOfferCatalog`.
2. **Eliminate internal `32-SKU` / `Rs. 2,000` / `Baneshwor` residue:** Sync `/catalog`, `/baby-weaning`, `lib/data/baby-feeding-guide.ts`, and Blog `[B1]` so AI parsers crawling secondary pages see the exact same prices and Sitapaila HQ.
3. **Remove `TODO_OWNER` & Fallback Fake Ratings:** Live AI retrieval models downgrade trust when pages expose unfinished template tokens (`[TODO_OWNER]`) or mismatched `aggregateRating` (`4.9 / 24`) with `0` real customer reviews.

---

## 2. How Each Product Earns AI Overview & Query Fan-Out Visibility

Google's **Query Fan-Out** breaks a user query like `"dates powder in nepal"` or `"amla powder for hair and drinking nepal"` into multiple silent sub-queries:
1. *What is the Nepali local name / Romanized alias?* (`khajur powder`, `chhokada powder`, `amala ko dhulo`, `chukandar`)
2. *What is it used for in Nepali kitchens?* (`baby porridge lito`, `sugar-free milk sweetener`, `morning drink`, `hair pack`)
3. *Where can you buy it, in what pack/price, and does delivery reach Kathmandu, Pokhara & Madhesh Province?* (`100g, Glass Jar`, `Rs. 400`, `all 77 districts of Nepal`)
4. *How does it compare with ordinary bulk pouches or commercial alternatives?* (`0% added sugar, 0% sulphur, shade-dried edible food grade`)

Every one of our **34 SKU AI Answer Profiles** is documented row-by-row in [07_GEO_Optimization.csv](file:///c:/Users/manish%20yadav/Downloads/NEW-NATUREMUD/seo-geo-master/07_GEO_Optimization.csv) with verified answers to all 10 core consumer questions — using crawlable HTML tables, visible text, and schema matching visible DOM values.

---

## 3. Google Merchant Listing & Search Action Compliance Audit

Checking current live structured data against Google's official *Merchant Listing* guidelines:

| Structured Data Property | Current Live Status on `naturesmud.com` | Action Required |
|---|---|---|
| `Product.name`, `image`, `description`, `brand`, `sku`, `mpn` | Present on all `34` product pages | Keep aligned; ensure `title` matches label name cleanly |
| `Offer.price`, `priceCurrency: 'NPR'`, `availability`, `url` | Present on all `34` SKUs (`InStock`) | Verified live match against visible page & API price |
| `Offer.shippingDetails` (`OfferShippingDetails`) | Bagmati (`Rs. 100`, `1–2d`) & All 7 Provinces (`Rs. 150`, `2–4d`), `Rs. 0` above `Rs. 3,000` | Already implemented accurately |
| `Offer.hasMerchantReturnPolicy` | `7` days, `NP`, FreeReturn, FullRefund | Confirm `/return-policy` wording matches `merchantReturnDays: 7` & return method |
| `Product.aggregateRating` & `review` | **NON-COMPLIANT FALLBACK**: Hardcoded `4.9` / `24 reviews` when `verifiedReviewCount === 0` | **P0 FIX**: Emit `aggregateRating` and `review` ONLY when genuine verified customer reviews exist (`verifiedReviewCount > 0`) |
| `ProductGroup` / `hasVariant` / `variesBy` | Not implemented on dual-size/style SKUs (`Virgin Coconut Oil 180ml/500ml`, `Almonds Raw/Roasted`, `Cashews Raw/Roasted`) | **P2 ENHANCEMENT**: Link family variants cleanly via Schema `ProductGroup` where commercially helpful |
| `WebSite.potentialAction` (`SearchAction`) | Uses `/products?search={search_term_string}` while `/search` 404s | **P1 FIX**: Keep `SearchAction` target on `/products?search=` and redirect `/search` cleanly to `/products` |
