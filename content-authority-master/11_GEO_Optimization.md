# 11. GEO & YMYL Editorial Trust Strategy (Content Authority Platform)

**Objective:** Make NaturesMud's health, nutrition, recipe, and shopping education genuinely useful, verifiable, and safe for both Nepali households and retrieval-based AI search systems (Google AI Overviews, ChatGPT Search, Perplexity, Gemini, Bing Copilot).

---

## 1. Authoritative Evidence & Citation Hierarchy

All nutrition, food safety, and ingredient-benefit claims must cite credible primary sources rather than circular wellness blogs:
1. **Infant & Maternal Nutrition:**
   - World Health Organization (*WHO Complementary Feeding Guidelines*)
   - UNICEF Nepal (*Infant and Young Child Feeding — IYCF*)
   - Ministry of Health and Population, Nepal (*MoHP / Sarbottam Pitho Guidelines*)
2. **Nutritional Composition & Macro Math:**
   - Nepal Department of Food Technology and Quality Control (*DFTQC Food Composition Table*)
   - USDA *FoodData Central* (exact per-100g dry/raw nutrient references — explicitly labeled *Standard Reference Values*, never claiming product batch lab assay unless tested)
3. **Vitamin, Mineral, Honey/Botulism & Dietary Science:**
   - National Institutes of Health — Office of Dietary Supplements (*NIH ODS*: Omega-3, Iron, Zinc, Vitamin C, Folate fact sheets)
   - Peer-reviewed open-access biomedical literature (*PubMed / PMC*) & International Society of Sports Nutrition (*ISSN* Position Stands) for exercise nutrition
   - Codex Alimentarius Standards for Dried Fruits & Edible Oils.

---

## 2. Mandatory Transparency & YMYL Checklists on Every Article & Recipe

- **Clear Separation of Scientific Evidence vs Traditional Culinary Use:**
  - *Example (`Amla` / `Moringa` / `Shilajit` / `Bire Noon`):* Clearly write *"In traditional Nepali and Ayurvedic kitchens, Bire Noon is widely paired with summer fruit chaat and lemon water for taste and refreshment"* rather than claiming *"clinically proven to cure acidity"*.
- **Authentic Authorship & Review Accountability:**
  - Display clear Editorial Desk attribution (`NaturesMud Food & Editorial Team — Kathmandu`) on culinary/pantry articles.
  - Require named external credential review (**Pediatrics / Registered Dietitian**) BEFORE publishing clinical baby-weaning updates or using `MedicalWebPage` Schema. Never invent reviewer names or credentials.
- **Dates & Live Price Alignment:**
  - Always show `Last Updated` dates and dynamically sync or regularly audit NPR price mentions (`2026-12-02` audit flagged `25` out-of-date prices inside `[B1]`).
- **Schema Integrity:**
  - **Articles:** `Article` / `BlogPosting` + `BreadcrumbList` + `FAQPage` (ONLY matching visible FAQs).
  - **Recipes:** `Recipe` schema (`prepTime`, `cookTime`, `recipeYield`, `recipeCategory`, `recipeIngredient`, `recipeInstructions`, `nutrition` marked clearly as *Estimated from USDA/DFTQC references*, `suitableForDiet` where accurate). **NEVER emit fabricated `aggregateRating` reviews when `reviewCount === 0`**.

---

## 3. Direct-Answer Content Patterns (Query Fan-Out Ready)
- Open every guide with a **2–3 sentence direct factual summary** answering the exact question (`"What is healthy weight gain in Nepal?"`, `"What does Dates Powder taste like vs refined sugar?"`).
- Pair concise headings (`H2 / H3`) with scannable **Markdown Comparison Tables** (weight, NPR cost, Nepali name, best use, allergen/safety caution) rather than walls of generic prose.
