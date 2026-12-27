const fs = require('fs');
const path = require('path');

// 1. UPDATE lib/data/blogs-database.ts
const blogDbPath = path.join(__dirname, '..', 'lib', 'data', 'blogs-database.ts');
let blogDbContent = fs.readFileSync(blogDbPath, 'utf8');

// Check if pillar-01 is present
if (blogDbContent.includes('"id": "pillar-01"')) {
  console.log('Found pillar-01 in blogs-database.ts. Updating content with comprehensive 32-SKU guide...');

  const updatedPillar01Content = [
    "Choosing a baby's first complementary foods is one of the most important kitchen decisions for families in Kathmandu, Pokhara, Lalitpur, Bhaktapur, Chitwan, and across Nepal. Complementary feeding should begin **from 6 months, as advised by your pediatrician**, alongside continued breastfeeding or formula feeding. At this stage, an infant's digestive system transitions from an all-liquid diet to soft, smooth single-ingredient purees, traditional Nepali jaulo, and gentle porridges.",
    "While commercial instant baby cereals often contain refined white sugar, palm oil, maltodextrin fillers, and synthetic flavourings, Nature's Mud provides 100% pure single-ingredient dehydrated vegetable and fruit powders, roasted makhana, milled nuts, and cold-pressed virgin oils. Because Nature's Mud dehydrates fresh roots and fruits at gentle temperatures (<45°C) and mills them without additives, parents have full control over the exact liquid ratio, warmth, and consistency in every bowl.",
    "![Baby First Foods Weaning Setup with Sweet Potato and Dates Powder](/images/blog/himalayan-baby-nutrition-sweet-potato.jpg)",
    "### Complete 32-Product Baby Feeding & Weaning Master Reference (Nepal)",
    "Every product in the Nature's Mud whole food catalog is categorized into strict pediatric safety stages below, from first 6-month solids to toddler transitions and postpartum parental nutrition:",
    "| Category / Food Type | Products (Official Label Name) | Recommended Age Stage | How to Feed Baby & Texture Rule | Key Baby Benefit |\n|---|---|---|---|---|\n| **Stage 1: Puree Powders** | [Banana Powder](/products/banana-powder) (Rs. 650 / 100 GM) | From 6 Months (Pediatrician Guided) | Whisk 1 tbsp with warm water or breastmilk for 60s | Gentle resistant starch & potassium for stool regulation |\n| **Stage 1: Puree Powders** | [Sweet Potato Powder](/products/sweet-potato-powder) (Rs. 510 / 100 GM) | From 6 Months (Pediatrician Guided) | Stir 1 tbsp into warm water or soft rice jaulo | High beta-carotene (provitamin A) & gentle gut fiber |\n| **Stage 1: Puree Powders** | [Carrot Powder](/products/carrot-powder) (Rs. 490 / 100 GM) | From 6 Months (Pediatrician Guided) | Whisk 1 tsp into warm dal pani or rice mash | Provitamin A carotenoids for eyesight & immune defense |\n| **Stage 1: Healthy Fats** | [Freeze Dried Avocado Powder](/products/freeze-dried-avocado-powder) (Rs. 990 / 100 GM) | From 6 Months (Pediatrician Guided) | Rehydrate 1 tsp with 2 tsp warm water or breastmilk | Monounsaturated oleic fats for rapid infant brain development |\n| **Stage 1: Weaning Staple** | [Makhana (Fox Nuts)](/products/makhana-fox-nuts) (Rs. 490 / 100 GM) | From 6 Months (Powdered Lito Only) | Dry roast & grind to fine flour; simmer in water 4 mins | Calcium, clean protein, hypoallergenic & easy digestion |\n| **Stage 1: Root Nutrition** | [Beetroot Powder](/products/beetroot-powder) (Rs. 490 / 100 GM) | From 6 Months (Tiny Pinch) | Mix 1/4 tsp into soft rice or suji porridge | Natural dietary iron and folate for healthy blood formation |\n| **Stage 1: Gentle Fruits** | [Dehydrated Apple](/products/dehydrated-apple) (Rs. 495 / 100 GM) | From 6 Months (Pureed Only) | Soak 2 slices in boiling water 10m & blend smooth | Gentle pectin fiber to soothe infant intestines |\n| **Stage 1: Vitamin C** | [Strawberry Powder](/products/strawberry-powder) (Rs. 990 / 100 GM) | From 6 Months (Single Ingredient) | Stir 1/2 tsp into warm oats or suji lito | Vitamin C enhances dietary iron absorption from grains |\n| **Stage 2: Natural Sweetener** | [Dates Powder](/products/dates-powder) (Rs. 400 / 100 GM) | From 8+ Months | Stir 1/2 to 1 tsp into lito, suji kheer or oats | 100% natural fruit sugar; replaces cane sugar and honey |\n| **Stage 2: Constipation Relief** | [Dry Figs (Anjeer)](/products/dry-figs-anjeer) (Rs. 650 / 150 GM) | From 8+ Months | Soak 1 fig in hot water 30m & blend with soaking water | Natural remedy for infant constipation; dietary calcium & iron |\n| **Stage 2: Tropical Fruits** | [Dehydrated Mango](/products/dehydrated-mango) (Rs. 595 / 100 GM) | From 8+ Months | Soak 2 slices in warm water 15m & blend into oats | Vitamin A & C energy booster with 0% added sugar |\n| **Stage 2: Tropical Fruits** | [Dehydrated Pineapple](/products/dehydrated-pineapple) (Rs. 495 / 100 GM) | From 8+ Months | Soak & blend with banana powder to balance acidity | Natural bromelain enzymes supporting gentle protein digestion |\n| **Stage 2: Digestive Fruits** | [Dehydrated Papaya](/products/dehydrated-papaya) (Rs. 495 / 100 GM) | From 8+ Months | Soak & puree with warm cooked rice or suji | Papain enzyme and fiber to soothe fussy baby stomachs |\n| **Stage 2: MCT Fats** | [Dehydrated Coconut Chips](/products/dehydrated-coconut-chips) (Rs. 350 / 100 GM) | From 8+ Months (Milled to Flour) | Grind into soft coconut flour; stir 1/2 tsp in lito | Medium-chain triglycerides (MCTs) for immune support |\n| **Stage 2: Berry Antioxidants** | [Dried Blueberries](/products/dried-blueberries) (Rs. 650 / 100 GM) | From 8+ Months (Pureed/Mashed) | Soak in hot water 10m & mash thoroughly into oats | Anthocyanins supporting infant cognitive & retinal development |\n| **Stage 2: Berry Antioxidants** | [Dried Cranberries](/products/dried-cranberries) (Rs. 495 / 100 GM) | From 8+ Months (Pureed/Mashed) | Soak & puree with sweet potato to balance tartness | Proanthocyanidins supporting natural urinary and immune health |\n| **Stage 2: Topical & Food** | [Virgin Coconut Oil (180ml)](/products/virgin-coconut-oil-180ml) (Rs. 350 / 180 ML) | 0+ Months (Massage) / 8M+ (Food) | Warm in hands for body massage; 1/4 tsp in warm jaulo | Unrefined, chemical-free moisture & healthy dietary lauric acid |\n| **Stage 2: Topical & Food** | [Virgin Coconut Oil (500ml)](/products/virgin-coconut-oil-500ml) (Rs. 850 / 500 ML) | 0+ Months (Massage) / 8M+ (Food) | Family economy bottle for daily massage & baby cooking | 100% cold-pressed virgin oil for baby skin and tummy |\n| **Stage 3: Milled Nuts** | [Raw Almonds](/products/raw-himalayan-almonds) (Rs. 750 / 200 GM) | 8–10+ Months (Milled Powder Only) | Soak overnight, peel skins & grind to silky paste | Vitamin E, magnesium & brain lipids (NEVER whole nuts) |\n| **Stage 3: Nut Butters** | [Roasted Almonds](/products/roasted-almonds) (Rs. 750 / 150 GM) | 10+ Months (Smooth Butter Only) | Grind into silky smooth almond butter for oatmeal | Healthy plant calories and protein for active crawling babies |\n| **Stage 3: Milled Nuts** | [Raw Cashews (Kaju)](/products/premium-cashewnuts) (Rs. 750 / 200 GM) | 8–10+ Months (Milled Powder Only) | Mill into fine flour; stir 1/2 tsp in suji or kheer | Zinc and healthy monounsaturated fats for steady growth |\n| **Stage 3: Nut Butters** | [Roasted Cashews](/products/roasted-cashewnuts) (Rs. 750 / 150 GM) | 10+ Months (Milled Cream Only) | Blend into cashew cream for sweet potato toddler mash | Velvety dairy-free calories for healthy growth milestones |\n| **Stage 3: Brain Fats** | [Macadamia Nuts](/products/macadamia-nuts) (Rs. 990 / 100 GM) | 10+ Months (Finely Grated Only) | Grate 1 nut finely into banana or oat puree | Palmitoleic acid supporting brain cell myelination |\n| **Stage 3: Plant Omega-3** | [Organic Chia Seeds](/products/chia-seeds) (Rs. 650 / 300 GM) | 8+ Months (Fully Bloomed/Milled) | Soak 20m in water until fully gelled before serving | ALA plant omega-3s, soluble fiber & calcium (NEVER dry) |\n| **Stage 3: Plant Omega-3** | [Flax Seeds (Alash)](/products/flax-seeds) (Rs. 450 / 250 GM) | 8+ Months (Freshly Ground Only) | Grind fresh to meal; sprinkle 1/4 tsp on warm jaulo | Richest plant source of ALA omega-3s for infant retina & brain |\n| **Stage 3: Zinc & Iron** | [Pumpkin Seeds](/products/pumpkin-seeds) (Rs. 650 / 300 GM) | 8+ Months (Milled Powder Only) | Dry roast & grind to fine green powder; 1/2 tsp in lito | Replenishes depleted infant zinc and plant iron stores |\n| **Stage 3: Green Booster** | [Moringa Leaf Powder](/products/moringa-leaf-powder) (Rs. 550 / 100 GM) | 10+ Months (Microscopic Pinch) | Add tiny pinch (1/8 tsp) to warm vegetable jaulo | Concentrated plant iron, calcium, and amino acids |\n| **Stage 4: Toddler Mix** | [Superfood Trail Mix](/products/superfood-trail-mix) (Rs. 795 / 200 GM) | 12+ Months (Milled Powder Only) | Grind into multi-nut flour for toddler halwa & bowls | Balanced macronutrients & zinc for active walking toddlers |\n| **Stage 4: Eye Nutrition** | [Roasted Pistachios](/products/premium-pistachio-roasted-salted) (Rs. 750 / 150 GM) | 12+ Months (Finely Ground) | Finely pulverize as garnish for toddler kheer | Lutein, zeaxanthin & vitamin B6 (contains light salt) |\n| **Stage 4: Minerals** | [Himalayan Pink Salt](/products/himalayan-pink-salt) (Rs. 250 / 200 GM) | 12+ Months Only (Zero Salt Under 1 Year) | Microscopic pinch in family khichdi for 12M+ | Unrefined rock salt replacing chemical bleached table salt |\n| **Stage 4: Digestion** | [Himalayan Black Salt (Bire Noon)](/products/pure-himalayan-black-salt-bire-noon) (Rs. 200 / 200 GM) | 12+ Months Only (Zero Salt Under 1 Year) | Tiny pinch in toddler curd or seasonal fruit chaat | Ayurvedic volcanic mineral salt aiding toddler digestion |\n| **Maternal Care Only** | [Pure Shilajit Resin](/products/pure-mountain-himalayan-shilajit-resin) (Rs. 1,999 / 20 GM) | Adults Only (PROHIBITED FOR INFANTS) | Dissolve rice-grain portion in warm milk for parents | Postpartum mother recovery & breastfeeding vitality |",
    "### Essential Pediatric Rules for Feeding Solid Foods in Nepal",
    "- **1. The 3-Day Wait Rule:** When introducing any single whole food (such as Banana Powder or Sweet Potato Powder), offer it for 3 consecutive days without introducing any other new item. Watch for digestive upset, skin rashes, or hives.",
    "- **2. Never Whole Nuts Under 4 Years:** Hard round nuts and seeds are among the leading causes of fatal choking in young children. Always mill almonds, cashews, pumpkin seeds, and makhana into microscopic powders or velvety butters.",
    "- **3. Zero Added Salt & Sugar Under 12 Months:** Infant kidneys cannot excrete excess sodium. Use Dates Powder for mild, wholesome fruit sweetness, and avoid table salt until their first birthday.",
    "- **4. Never Feed Honey Under 12 Months:** Raw or processed honey can harbor Clostridium botulinum spores that cause infant botulism.",
    "- **5. Shilajit is for Parents, Not Babies:** Shilajit resin is formulated strictly for adult vitality, postpartum recovery, and nursing stamina."
  ];

  // Replace content field in pillar-01
  const pillar01Start = blogDbContent.indexOf('"id": "pillar-01"');
  const pillar02Start = blogDbContent.indexOf('"id": "pillar-02"');

  if (pillar01Start !== -1 && pillar02Start !== -1) {
    let pillar01Block = blogDbContent.slice(pillar01Start, pillar02Start);
    // update title
    pillar01Block = pillar01Block.replace(
      /"title":\s*"[^"]+"/,
      '"title": "Baby Food in Nepal (6 to 12+ Months): Complete Weaning Guide, 32 Whole Foods & Homemade Recipes"'
    );
    // update metaTitle
    pillar01Block = pillar01Block.replace(
      /"metaTitle":\s*"[^"]+"/,
      '"metaTitle": "Baby Food in Nepal (6–12M): Weaning Guide, 32 Whole Foods & Recipes | NaturesMud"'
    );
    // update metaDescription
    pillar01Block = pillar01Block.replace(
      /"metaDescription":\s*"[^"]+"/,
      '"metaDescription": "The definitive pediatric guide to baby food in Nepal from 6 to 12+ months. Feeding schedules, safe textures, 32 whole foods, and recipes for Banana, Sweet Potato, Makhana & Dates."'
    );
    // update content
    const contentRegex = /"content":\s*\[[\s\S]*?\n\s*\],/;
    pillar01Block = pillar01Block.replace(
      contentRegex,
      `"content": ${JSON.stringify(updatedPillar01Content, null, 6)},\n`
    );

    blogDbContent =
      blogDbContent.slice(0, pillar01Start) +
      pillar01Block +
      blogDbContent.slice(pillar02Start);

    fs.writeFileSync(blogDbPath, blogDbContent, 'utf8');
    console.log('[OK] Successfully updated pillar-01 in lib/data/blogs-database.ts');
  }
}

// 2. ADD COMPREHENSIVE BABY RECIPES TO lib/data/recipes.ts
const recipesPath = path.join(__dirname, '..', 'lib', 'data', 'recipes.ts');
let recipesContent = fs.readFileSync(recipesPath, 'utf8');

const newBabyRecipes = [
  {
    id: "r-banana-powder-weaning-lito",
    slug: "banana-powder-baby-weaning-lito-6-months-recipe",
    title: "2-Minute Banana Powder Weaning Lito (6+ Months)",
    metaTitle: "2-Minute Banana Powder Baby Lito Recipe (6M+) | NaturesMud Nepal",
    metaDescription: "Quick, lump-free Nepali baby weaning lito using 100% Pure Banana Powder and warm water or breastmilk. 0% added sugar.",
    excerpt: "A gentle, easily digestible 2-minute infant porridge made with pure single-ingredient Banana Powder for babies starting solids at 6 months in Nepal.",
    image: "/products/banana-powder.jpg",
    category: "Baby Food",
    prepTime: 2,
    cookTime: 1,
    servings: 1,
    difficulty: "Easy",
    calories: "55 kcal",
    ingredients: [
      "1 tbsp Nature's Mud 100% Pure Banana Powder (Rs. 650 / 100 GM)",
      "3-4 tbsp lukewarm boiled drinking water or expressed breastmilk"
    ],
    instructions: [
      "In a clean sterilized baby bowl, add 1 tablespoon of Banana Powder.",
      "Gradually add warm water or breastmilk while whisking with a clean fork until velvety smooth.",
      "Check temperature on your inner wrist and feed warm with a soft spoon."
    ],
    tags: [
      "baby food recipe nepal",
      "banana powder for baby",
      "lito for 6 month baby nepal",
      "weaning foods nepal"
    ],
    featured: true,
    productSlugs: ["banana-powder"]
  },
  {
    id: "r-makhana-baby-powder-lito",
    slug: "roasted-makhana-powder-baby-porridge-lito-recipe",
    title: "Traditional Himalayan Roasted Makhana Lito (6+ Months)",
    metaTitle: "Makhana Lito for Babies (6+ Months) Recipe | NaturesMud Nepal",
    metaDescription: "Traditional calcium-rich Phool Makhana porridge for infants in Nepal. Gentle on stomachs, hypoallergenic and pure.",
    excerpt: "Light, calcium-dense infant weaning porridge made with roasted and powdered Nature's Mud Makhana (Fox Nuts) for healthy bone and tooth development.",
    image: "/products/makhana-fox-nuts.jpg",
    category: "Baby Food",
    prepTime: 3,
    cookTime: 5,
    servings: 1,
    difficulty: "Easy",
    calories: "85 kcal",
    ingredients: [
      "2 tbsp ground Nature's Mud Makhana Powder (dry roasted & milled to flour)",
      "1/2 cup clean filtered water",
      "1/4 tsp Nature's Mud Dates Powder (optional natural sweetener for 8M+)"
    ],
    instructions: [
      "Lightly roast Nature's Mud Makhana in a dry pan until crisp, then grind to fine powder in a clean grinder.",
      "In a small saucepan, bring water to a gentle simmer and whisk in 2 tablespoons of Makhana powder.",
      "Cook on low flame for 4 minutes while stirring continuously until thick and glossy.",
      "For babies 8M+, stir in 1/4 teaspoon Dates Powder. Cool to wrist temperature before serving."
    ],
    tags: [
      "makhana for baby nepal",
      "makhana lito recipe",
      "baby food in nepal",
      "phool makhana porridge"
    ],
    featured: true,
    productSlugs: ["makhana-fox-nuts", "dates-powder"]
  },
  {
    id: "r-avocado-breastmilk-puree",
    slug: "instant-avocado-powder-breastmilk-puree-recipe",
    title: "Instant Brain-Building Avocado Puree (6+ Months)",
    metaTitle: "Instant Avocado Puree for Babies (6M+) | NaturesMud Nepal",
    metaDescription: "Rapid brain development infant puree using Freeze-Dried Avocado Powder and breastmilk or warm water in Nepal.",
    excerpt: "Provides healthy monounsaturated oleic plant fats and folate for infant cognitive development during stage-1 complementary feeding.",
    image: "/products/freeze-dried-avocado-powder.jpg",
    category: "Baby Food",
    prepTime: 2,
    cookTime: 0,
    servings: 1,
    difficulty: "Easy",
    calories: "60 kcal",
    ingredients: [
      "1 tsp Nature's Mud Freeze Dried Avocado Powder (Rs. 990 / 100 GM)",
      "2-3 tsp expressed breastmilk or lukewarm boiled water"
    ],
    instructions: [
      "Place 1 teaspoon of Avocado Powder into baby's feeding bowl.",
      "Whisk in warm breastmilk or water until rich and creamy.",
      "Feed freshly made to deliver delicate healthy fats."
    ],
    tags: [
      "avocado for baby nepal",
      "baby weaning purees",
      "6 month baby food nepal"
    ],
    featured: true,
    productSlugs: ["freeze-dried-avocado-powder"]
  },
  {
    id: "r-badam-powder-lito-booster",
    slug: "soaked-almond-powder-baby-lito-booster-recipe",
    title: "Himalayan Badam (Almond) Powder Lito Booster (8–10+ Months)",
    metaTitle: "Almond Powder for Baby Lito (8–10M) Recipe | NaturesMud Nepal",
    metaDescription: "Safe way to introduce almonds to babies in Nepal: soaked, peeled, and finely pulverized badam powder stirred into warm lito.",
    excerpt: "Nutrient-dense badam lito enrichment providing vitamin E and healthy fats without choking risks for infants 8–10 months and older.",
    image: "/products/almonds.jpg",
    category: "Baby Food",
    prepTime: 10,
    cookTime: 3,
    servings: 1,
    difficulty: "Easy",
    calories: "95 kcal",
    ingredients: [
      "2 Nature's Mud Raw Almonds (soaked overnight in clean water and peeled)",
      "1 bowl warm rice, ragi, or suji lito",
      "1/2 tsp Nature's Mud Dates Powder (Rs. 400 / 100 GM)"
    ],
    instructions: [
      "Peel the brown skin off soaked almonds and grind with 2 tbsp warm water into a silky, microscopic paste.",
      "Stir 1 teaspoon of this almond paste into warm cooked baby lito.",
      "Add 1/2 tsp Dates Powder for mild natural sweetness. Serve lukewarm."
    ],
    tags: [
      "badam for baby nepal",
      "almonds for baby food",
      "dry fruits for babies in nepal",
      "how to feed almonds to baby"
    ],
    featured: true,
    productSlugs: ["raw-himalayan-almonds", "dates-powder"]
  }
];

// Check if these recipes already exist
let addedCount = 0;
for (const r of newBabyRecipes) {
  if (!recipesContent.includes(`"id": "${r.id}"`)) {
    // Insert before the closing `];`
    const lastBracketIdx = recipesContent.lastIndexOf('];');
    if (lastBracketIdx !== -1) {
      const formattedJson = ',\n  ' + JSON.stringify(r, null, 2).replace(/\n/g, '\n  ');
      recipesContent =
        recipesContent.slice(0, lastBracketIdx) +
        formattedJson +
        recipesContent.slice(lastBracketIdx);
      addedCount++;
    }
  }
}

if (addedCount > 0) {
  fs.writeFileSync(recipesPath, recipesContent, 'utf8');
  console.log(`[OK] Successfully added ${addedCount} new baby recipes to lib/data/recipes.ts`);
} else {
  console.log('Baby recipes already present in lib/data/recipes.ts');
}
