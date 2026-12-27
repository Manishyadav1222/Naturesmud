# 07. Pillar 6 Content Strategy: Recipes, Smoothies, Healthy Cooking & `/recipes` Hub Architecture

**Core Objective:** Transform `https://naturesmud.com/recipes` from a flat card grid of `24` entries lacking nutrition tables into Nepal's most practical, trustworthy, searchable healthy home-cooking destination.

---

## 1. Existing `/recipes` Audit & Remediation Priorities
- **Current Inventory:** `24` recipes live cleanly (`recipes.ts`), all rendering `Recipe` JSON-LD on `/recipes/[slug]`.
- **Gap 1 — Missing Nutritional Calculations (`24/24`):** Zero recipes currently populate structured per-serving calories, protein, carbohydrates, fiber, or fat. Fix by computing approximate values from verified metric ingredient weights via USDA FoodData Central & Nepal DFTQC Food Composition Tables, explicitly displayed as **"Approximate Estimated Nutrition Per Serving (Reference Database Calculation — Not Lab-Assayed)"**.
- **Gap 2 — Kitchen Testing Honesty Rule:** Do NOT claim `"Our culinary team tested every recipe"` unless physically cooked and logged. Add a clear *"Recipe Prep & Kitchen Testing Verification Checklist"* workflow (`Status: Awaiting Kitchen Testing` vs `Verified Kitchen Tested`) so brand integrity stays 100% honest.
- **Gap 3 — Discontinued SKUs in `[R13]` & `[R17]`:** Archive/swap Barley Grass (`[R13]`) and Rs. 360 Mustard Oil (`[R17]`) before promoting recipes.
- **Gap 4 — Honey Drink `[R24]` Safety Label:** Explicitly label honey-containing adult recipes (`>= 12 Months Only — NEVER feed honey under 1 year`).

---

## 2. Recommended `/recipes` Filtering & Category Architecture

Reorganize `/recipes` (Client filter wrapper on SSR catalog) around the **12 User-Friendly Categories**:
1. **All Recipes**
2. **Healthy Breakfast** (Overnight oats, Banana oatmeal, Chia seed pudding, Granola, Sweet potato pancakes, Fruit & nut bowls)
3. **Smoothies & Drinks** (Banana-dates, Strawberry, Beetroot-banana pre-workout, Avocado, Blueberry, Chia smoothies, Amla morning tonic)
4. **Weight Gain Recipes** (Adult calorie-dense milkshakes, date-nut shakes — clearly adult-targeted)
5. **Fitness & Gym** (Pre-workout beetroot juice, Sweet potato pre-gym oats, Pumpkin seed protein yogurt)
6. **Healthy Snacks** (Roasted ghee Makhana, Energy balls, Spiced pepitas, Trail mix bowls, Almond-date bites)
7. **Healthy Baking** (Sweet potato/beetroot pancakes, Whole-wheat muffins, Dates-sweetened banana bread)
8. **Nepali-Inspired Recipes** (Chiura-Dahi-Fruit-Nut bowl, Family Moong Jaulo, Phapar roti + Alash ko Chhop, Makhana Kheer)
9. **Baby Food (`Reviewed Safe Stage Only`)** — visually separated section with prominent WHO 6+ Month readiness banner, texture icons (`Puree / Mash / Lumps`), ZERO honey/salt/whole nuts, gated on pediatric review!
10. **Kids' Lunchboxes (`1+ / School Age`)** (Tiffin apple-nut rolls, Sweet potato pancakes, Savory seed muffins)
11. **Vegetarian Recipes**
12. **Healthy Desserts** (Dates-sweetened Makhana Kheer, Pink strawberry chia parfait, No-bake date fudge)

### Interactive Controls to Implement in Approved Stage 4
- **Live Search Bar** (`keyword` / ingredient search across Nepali + English terms: e.g. `lito`, `chhokada`, `chia`, `makhana`)
- **Multi-Facet Filter Chips:** Category | Prep Time (`< 10 mins`, `10–20 mins`, `20+ mins`) | Difficulty (`Easy`, `Medium`) | Primary Ingredient (`Dates`, `Banana`, `Chia`, `Moringa`, `Prunes`, `Amla`, `Almonds`)
- **Single Recipe UX Upgrades:**
  - Exact Metric Ingredients (`g`, `ml`, `tbsp`, `tsp`) + Household Substitutions (`e.g., milk vs warm water/curd`)
  - Equipment Needed (normal Nepali kitchenware: blender/silauta, heavy pan, bowl)
  - Clean `Print Recipe` CSS button
  - Approximate Nutrition Box + Cost/Serving Estimate (only when prices verified) + Kitchen Testing Status Badge + Allergen Badges (`Tree Nuts`, `Dairy`, etc.)

---

## 3. Initial Priority Recipe Batch Map (30+ Target Library)

| Category | Existing Recipes to Retain & Upgrade | High-Opportunity New Recipes to Build Next (`Awaiting Testing`) |
|---|---|---|
| **Healthy Breakfast** | `[R3] Chia Seed Pudding`, `[R9] Creamy Chia Overnight Oats`, `[R4] Sweet Potato Pancakes` | `5-Min Chiura, Curd, Banana & Roasted Almond Breakfast Bowl`, `Homemade Crisp Seed Granola (Dates-Sweetened)` |
| **Smoothies** | `[R5] Beetroot Smoothie`, `[R6] Caramel Dates Smoothie`, `[R12] Moringa Green Smoothie` | `Creamy Avocado & Banana Breakfast Smoothie`, `Wild Blueberry & Oats Study Smoothie`, `Adult Banana-Dates-Soaked Almond Weight Gain Shake` |
| **Healthy Snacks & Gym** | `[R1] Trail Mix`, `[R7] Granola`, `[R8] Dates Energy Balls`, `[R14] Flax Chia Crackers` | `5-Min Crispy Ghee Roasted Makhana With Bire Noon`, `Almond & Dates No-Bake Pre-Gym Bites`, `Toasted Pumpkin Seed Yogurt Crunch` |
| **Nepali-Inspired** | `[R11] Sugar-Free Makhana Kheer`, `[R15] Dates Masala Chai`, `[R18] Fruit Chaat Bire Noon` | `Traditional Roasted Alash ko Chhop (Flax Chutney)`, `Wholesome Family Dal-Vegetable Jaulo`, `Beetroot & Whole-Wheat Nepali Roti` |
| **Baby Food (`Pediatric Review Gate`)** | `[R2] Sweet Potato Puree`, `[R10] Sweet Potato Dates Porridge (8M+)`, `[R19] Banana Lito`, `[R20] Roasted Makhana Flour Lito`, `[R21] Avocado Puree`, `[R22] Peeled Soaked Almond Paste Lito (8–10M+)`, `[R23] Warm Stewed Prune Puree (6–8M+)` | `Simple Moong Dal & Carrot Soft Mash (6M+ Zero Salt)` (`Pending Pediatrician Sign-Off`) |
| **Kids Lunchboxes (`> 1 Yr`)** | *(Tag R4 Pancakes, R7 Granola Bar cut, R8 Energy Bites)* | `Nepali Tiffin Sweet Potato Muffins`, `No-Sugar Mango & Yogurt Swirl Parfait` |
