# 01. Content Audit — Existing Blogs, Recipes & `/baby-weaning` (`2026-12-02`)

**Scope Inspected:** `33` blog articles (`lib/data/blogs-database.ts`), `24` recipes (`lib/data/recipes.ts`), `lib/data/baby-feeding-guide.ts`, `/baby-weaning`, `/recipes`, and `/blog` live URLs.  
**Full Line-Item Spreadsheet:** [01_Content_Audit.csv](file:///c:/Users/manish%20yadav/Downloads/NEW-NATUREMUD/content-authority-master/01_Content_Audit.csv)

---

## 1. Critical P0 / P1 Content Defects Discovered

### P0 — Baby-Feeding & Shilajit Safety Violation (`[B1]` & `lib/data/baby-feeding-guide.ts`)
- **Affected URLs:** `https://naturesmud.com/blog/baby-food-nepal-6-months-chart-weaning-guide` and `https://naturesmud.com/baby-weaning` (`BABY_FEEDING_32_PRODUCTS` in `lib/data/baby-feeding-guide.ts`).
- **Defect 1 (Clinical Safety):** Both list **Pure Mountain Himalayan Shilajit Resin** inside the infant feeding reference table claiming *"Postpartum mother recovery & breastfeeding vitality / nursing stamina"*. Promoting Shilajit to breastfeeding/nursing mothers violates mandatory infant & maternal safety standards.
- **Defect 2 (25 Wrong Prices/Weights & Uncertified Organic Label):** Out of `34` rows, `25` quote stale or false specs (e.g., `Avocado Powder Rs. 990 / 100 GM` vs real `Rs. 790 / 80 GM`; `Strawberry Powder Rs. 990 / 100 GM` vs real `Rs. 1,395 / 80 GM`; `Virgin Coconut Oil 500ml Rs. 850` vs `Rs. 1,750`; `Chia Seeds` falsely called `"Organic Chia Seeds"` at `Rs. 650` vs real `Rs. 495`; missing `Amla Powder` & `Dried Prunes`).
- **Defect 3 (Unverified Clinical Markup):** `/baby-weaning` emits `MedicalWebPage` Schema without a named accredited pediatrician/dietitian reviewer credential and hardcodes `"32 Whole Foods"`.

### P1 — Discontinued / Redirected SKUs Actively Linked in Published Content
Even though `next.config.mjs` 301-redirects these slugs to live alternatives, existing blogs and recipes still promote their old prices and names:
- **`[B8]`** (`cold-pressed-virgin-coconut-oil-and-mustard-oil-guide-nepal`) & **`[R17]`** (`traditional-nepali-aloo-dum-cold-pressed-mustard-oil`): Promote discontinued `Yellow Mustard Oil (Rs. 360 / 1 Ltr)`.
- **`[B15]`** (`barley-grass-powder-in-nepal-morning-drink-nutrition-guide`) & **`[R13]`** (`himalayan-barley-grass-morning-detox-water`): Dedicated to discontinued Barley Grass Powder.
- **`[B20]`** (`dry-figs-anjeer-apricots-and-golden-raisins-guide-nepal`): Features discontinued Apricots & Golden Raisins.

### P1 / P2 — Recipe & Nutrition Evidence Gaps (`24/24` Recipes)
- All `24` recipes in `lib/data/recipes.ts` currently have **`nutrition: undefined / missing`** (`NO_NUTRITION_TABLE`), lack clear kitchen-testing verification disclaimers, and `/recipes` misses dedicated filtering across Breakfast, Smoothies, Weight Gain, Fitness/Gym, Nepali-Inspired, Baby-Safe (reviewed), Kids Lunchbox, and Baking categories.
- `[R24] morning-amla-powder-immunity-drink-recipe-nepal` uses honey (adult/child `>= 12M` only), while linked from `[B33]`; requires explicit `<12 months` warning banner.

### P2 — Thin Blog Stubs (`16` Posts at `341–429` Words)
- Posts `[B13]` through `[B28]` average only `341–429` words vs `[B1]`–`[B12]` (`887–1,699` words), limiting topical depth for competitive Nepal queries.

---

## 2. Classification Matrix Across All `58` Existing Content Assets

| Disposition | Count | Assets | Action Summary |
|---|---|---|---|
| **A. Keep + Light Maintenance** | `11` | `[B2]–[B7], [B9], [B11], [B12], [B29]` | Preserve strong Nepal depth (`904–1,317`w); tighten meta descriptions `<=155` chars and add external citations (`WHO / USDA / DFTQC`). |
| **B. Update Urgently (Safety / Claims / Discontinued SKUs / Prices)** | `8` + `1` Hub + `2` Recipes | `[B1]`, `[B8]`, `[B10]`, `[B20]`, `[B30]`, `[B31]`, `[B33]`, `/baby-weaning`, `[R17]`, `[R19]–[R23]` | Remove Shilajit from baby/lactating content; fix `25` prices & `30g->20g` Shilajit ALT; drop discontinued Mustard Oil/Apricots/Raisins; remove `MedicalWebPage` until pediatrician sign-off; gate baby recipes. |
| **C. Expand Significantly (`341–493w -> 1,100–1,400w`)** | `15` | `[B13], [B14], [B16]–[B19], [B21]–[B28], [B32]` | Add Nepali comparison tables, USDA nutrition values, Monsoon storage & verified kitchen examples. |
| **D / E. Consolidate or 301 Redirect Discontinued Topics** | `2` | `[B15]` (Barley Grass Blog), `[R13]` (Barley Grass Recipe) | Redirect `301` Barley Grass intents cleanly to `Moringa Leaf Powder` guide & Green Smoothie (`[R12]`) unless Barley Grass returns to stock. |
| **Recipe Nutrition & Testing Standardization** | `22` Adults/Kids + `6` Baby | `[R1]–[R12], [R14]–[R16], [R18]–[R24]` | Compute estimated per-serving nutrition via USDA FoodData Central / DFTQC tables and display explicit *"Estimate / Real-World Kitchen Testing Checklist"* status. |
