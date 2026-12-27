# 13. SEO, Content Authority & Revenue Performance Tracking Framework

> **Telemetry Limitation Disclosure:** At audit time (`2026-12-02`), Google Search Console (GSC), Google Analytics 4 (GA4), and Bing Webmaster Tools are **not connected** inside this local codebase session. Therefore, **zero fake baseline metrics are reported here**. This framework defines exact instrumentation and KPIs to activate in Days 1–7 once property access is linked.

---

## 1. Required Instrumentation Setup (Week 1)
1. **Google Search Console (`naturesmud.com` Domain Property):**
   - Submit `https://naturesmud.com/sitemap.xml` and `https://naturesmud.com/sitemap-images.xml`.
   - Confirm zero blocked money pages or accidental `noindex` warnings; monitor Rich Result validity tabs (`Merchant Listings`, `Product Snippets`, `Recipe`, `FAQ`, `Breadcrumbs`).
2. **Google Analytics 4 (`GA4`) E-Commerce Events:**
   - Track clean funnel steps across `view_item`, `add_to_cart`, `begin_checkout`, `purchase`, plus outbound **WhatsApp Order clicks (`click_whatsapp_order`)** by landing page (`blog`, `recipe`, `nepal/city`, `product`, `category`) so content-assisted revenue is measurable cleanly even when customers order via WhatsApp!
3. **Bing Webmaster Tools:**
   - Import GSC verified property + verify IndexNow support (`helps ChatGPT/Bing freshness`).

---

## 2. Weekly & Monthly KPI Scorecard Structure

| Category | Metric | Source Tool | Optimization Trigger |
|---|---|---|---|
| **Search Discovery** | Total non-brand organic impressions & clicks (`/products/*`, `/category/*`, `/blog/*`, `/recipes/*`, `/nepal/*`) | Google Search Console | Identify queries with high impressions & CTR `< 2%` -> refine `<title>` & `<meta description>` |
| **Product Richness** | Valid Merchant Listing items vs invalid warnings (`AggregateRating`, `Offer`, `Shipping`, `Return`) | GSC Shopping / Enhancements | Immediately fix any schema mismatch flagged after removing fake `4.9` fallback rating |
| **Page Position Movement** | Top 20 non-brand Nepal queries (English + Nepali/Romanized: `dates powder`, `moringa powder`, `amla powder`, `dried prunes`, `dry fruits price in nepal`, `gym diet nepal`, `baby lito`) | GSC Performance Filter (Country = `Nepal`) | Refresh top-10 hovering queries (`pos 6–15`) with comparison tables & clearer FAQs |
| **Reader Engagement** | Engaged session rate (`> 10s`), average engagement time on `/blog/*` & `/recipes/*`, scroll depth | GA4 (`Page path + query class`) | Expand or split recipes/articles showing high bounce or short engagement |
| **Content-Assisted Revenue** | Assisted `add_to_cart`, WhatsApp clicks, and completed `purchase` sessions originating on `/blog/*`, `/recipes/*`, `/baby-weaning`, `/dry-fruits-price-in-nepal` | GA4 Attribution Paths | Strengthen contextual internal product cards on high-traffic informational hubs |
| **Editorial Quality & Safety** | `%` of recipes with verified kitchen testing checklist completed; `%` of baby guides bearing pediatrician sign-off | Internal Editorial Sheet (`12_90_Day_Content_Calendar.csv`) | Block unreviewed infant/medical pages from publication until signed off |
