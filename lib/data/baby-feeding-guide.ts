export interface BabyProductGuide {
  id: string;
  slug: string;
  name: string;
  nepaliName: string;
  ageGroup: string;
  stage: 'Stage 1 (6M+ First Solids)' | 'Stage 2 (8M+ Flavors & Fats)' | 'Stage 3 (10M+ Milled Nuts & Grains)' | 'Stage 4 (12M+ Toddler & Family)';
  category: 'Powders' | 'Dried Fruits' | 'Nuts' | 'Seeds' | 'Oils' | 'Salts & Spices';
  badge: string;
  benefitsForBaby: string;
  howToFeed: string;
  pediatricSafety: string;
  recipeTitle: string;
  recipePrepTime: string;
  recipeIngredients: string[];
  recipeInstructions: string[];
  image: string;
  price: number;
  weight: string;
}

export const BABY_FEEDING_32_PRODUCTS: BabyProductGuide[] = [
  // -------------------------------------------------------------
  // 1. BANANA POWDER
  // -------------------------------------------------------------
  {
    id: '168',
    slug: 'banana-powder',
    name: "Nature's Mud Pure Banana Powder",
    nepaliName: 'केराको शुद्ध धुलो',
    ageGroup: '6+ Months',
    stage: 'Stage 1 (6M+ First Solids)',
    category: 'Powders',
    badge: 'Stage 1 Weaning Staple',
    benefitsForBaby: 'Rich in dietary potassium, easily digestible resistant starch, and natural energy. Gentle on infant stomachs and helps firm up loose stools during teething.',
    howToFeed: 'Whisk 1–2 teaspoons into warm boiled water, expressed breast milk, or infant formula until smooth and lump-free. Can also be stirred into warm rice lito or oatmeal.',
    pediatricSafety: 'Single-ingredient whole food. 0% added sugar, 0% preservatives. Always follow the 3-day wait rule when first introducing.',
    recipeTitle: '2-Minute First Banana Weaning Lito (6+ Months)',
    recipePrepTime: '3 mins',
    recipeIngredients: [
      "1 tbsp Nature's Mud Banana Powder",
      '3-4 tbsp warm boiled water or expressed breast milk'
    ],
    recipeInstructions: [
      'In a sterilized baby feeding bowl, place 1 tablespoon of Banana Powder.',
      'Gradually add warm water or breast milk while whisking with a clean fork until silky smooth.',
      'Test temperature on your inner wrist and feed warm with a soft silicone spoon.'
    ],
    image: '/products/banana-powder.jpg',
    price: 650,
    weight: '100 GM'
  },

  // -------------------------------------------------------------
  // 2. SWEET POTATO POWDER
  // -------------------------------------------------------------
  {
    id: '24',
    slug: 'sweet-potato-powder',
    name: "Nature's Mud Pure Sweet Potato Powder",
    nepaliName: 'सखरखण्डको धुलो',
    ageGroup: '6+ Months',
    stage: 'Stage 1 (6M+ First Solids)',
    category: 'Powders',
    badge: 'Gentle Gut Carbs',
    benefitsForBaby: 'High in beta-carotene (vitamin A) for vision and immune health, plus gentle soluble fiber that prevents infant constipation.',
    howToFeed: 'Mix 1–2 teaspoons into warm water or stir directly into fresh homemade rice jaulo (khichdi) to impart natural golden sweetness and smooth texture.',
    pediatricSafety: 'Naturally sweet without refined cane sugar. Free of starch fillers and maltodextrin.',
    recipeTitle: 'Silky Sweet Potato & Rice Jaulo Mash (6+ Months)',
    recipePrepTime: '5 mins',
    recipeIngredients: [
      "1 tbsp Nature's Mud Sweet Potato Powder",
      '2 tbsp cooked soft Nepali rice (jaulo)',
      '3 tbsp warm water or bone/vegetable broth'
    ],
    recipeInstructions: [
      'Mash warm soft rice thoroughly with the back of a spoon.',
      'Whisk in Sweet Potato Powder and warm water until a smooth, velvety puree forms.',
      'Serve warm. Discard leftovers after 2 hours.'
    ],
    image: '/products/sweet-potato-powder.jpg',
    price: 510,
    weight: '100 GM'
  },

  // -------------------------------------------------------------
  // 3. CARROT POWDER
  // -------------------------------------------------------------
  {
    id: '27',
    slug: 'carrot-powder',
    name: "Nature's Mud Pure Carrot Powder",
    nepaliName: 'गाँजरको शुद्ध धुलो',
    ageGroup: '6+ Months',
    stage: 'Stage 1 (6M+ First Solids)',
    category: 'Powders',
    badge: 'Provitamin A Nutrition',
    benefitsForBaby: 'Loaded with provitamin A carotenoids, vitamin K, and potassium. Enhances early vegetable acceptance and supports eyesight development.',
    howToFeed: 'Stir 1 teaspoon into warm dal soup, rice lito, or mashed potatoes to add wholesome root vegetable goodness without peeling or grating.',
    pediatricSafety: 'Dehydrated at gentle heat under 45°C to preserve bioactive micronutrients. Zero artificial colors.',
    recipeTitle: 'Golden Carrot & Dal Infant Weaning Broth (6+ Months)',
    recipePrepTime: '5 mins',
    recipeIngredients: [
      "1 tsp Nature's Mud Carrot Powder",
      '4 tbsp warm strained yellow moong dal water (dal pani)',
      '1 tsp cooked soft rice'
    ],
    recipeInstructions: [
      'Whisk Carrot Powder into fresh warm dal pani until fully dissolved.',
      'Blend with soft rice for a velvety, easily swallowable vegetable puree.',
      'Feed freshly prepared.'
    ],
    image: '/products/carrot-powder.jpg',
    price: 490,
    weight: '80 GM'
  },

  // -------------------------------------------------------------
  // 4. FREEZE DRIED AVOCADO POWDER
  // -------------------------------------------------------------
  {
    id: '170',
    slug: 'freeze-dried-avocado-powder',
    name: "Nature's Mud Freeze Dried Avocado Powder",
    nepaliName: 'एभोकाडो पाउडर',
    ageGroup: '6+ Months',
    stage: 'Stage 1 (6M+ First Solids)',
    category: 'Powders',
    badge: 'Brain-Building Plant Fats',
    benefitsForBaby: 'Rich in monounsaturated oleic acid (healthy fats), folate, and vitamin E. Crucial for rapid brain cell growth and nervous system development in the first 1,000 days.',
    howToFeed: 'Rehydrate 1 teaspoon with 2 teaspoons of warm water or breast milk for an instant fresh avocado puree, or stir into warm morning lito.',
    pediatricSafety: 'Freeze-dried to lock in delicate healthy lipids without rancidity. Free from added oils or carriers.',
    recipeTitle: 'Instant Brain-Boost Avocado Puree (6+ Months)',
    recipePrepTime: '2 mins',
    recipeIngredients: [
      "1 tsp Nature's Mud Avocado Powder",
      '2-3 tsp warm breast milk or lukewarm water'
    ],
    recipeInstructions: [
      'Place Avocado Powder in a baby bowl.',
      'Gradually whisk in breast milk or water until smooth and creamy.',
      'Feed immediately to preserve healthy fats.'
    ],
    image: '/products/freeze-dried-avocado-powder.jpg',
    price: 790,
    weight: '80 GM'
  },

  // -------------------------------------------------------------
  // 5. MAKHANA (FOX NUTS)
  // -------------------------------------------------------------
  {
    id: '166',
    slug: 'makhana-fox-nuts',
    name: "Nature's Mud Jumbo Fox Nuts (Makhana)",
    nepaliName: 'मखाना (फूल मखाना)',
    ageGroup: '6+ Months (Powdered Only)',
    stage: 'Stage 1 (6M+ First Solids)',
    category: 'Seeds',
    badge: 'Calcium & Protein Hero',
    benefitsForBaby: 'Superb source of calcium for growing bones and teeth, plant protein, and easy-to-digest carbohydrates. Naturally gluten-free and hypoallergenic.',
    howToFeed: 'NEVER feed whole makhana to infants (choking risk). Dry roast lightly on low flame, grind into a fine powder, and cook with warm water or milk as traditional Phool Makhana Lito.',
    pediatricSafety: 'Always mill into a fine, lump-free powder before cooking for infants under 2 years old.',
    recipeTitle: 'Traditional Himalayan Makhana Weaning Lito (6+ Months)',
    recipePrepTime: '8 mins',
    recipeIngredients: [
      "2 tbsp ground Nature's Mud Makhana Powder (dry roasted & milled)",
      '1/2 cup warm water or milk (for 12M+)',
      '1/4 tsp Dates Powder (optional for 8M+)'
    ],
    recipeInstructions: [
      'Lightly roast Makhana in a dry pan for 3 minutes until crisp, then grind to fine powder in a clean blender.',
      'In a small pan, simmer 2 tbsp Makhana powder in water on low heat for 3–4 minutes while stirring continuously.',
      'Cool to safe feeding temperature before serving.'
    ],
    image: '/products/makhana-fox-nuts.jpg',
    price: 390,
    weight: '50 GM'
  },

  // -------------------------------------------------------------
  // 6. BEETROOT POWDER
  // -------------------------------------------------------------
  {
    id: '5',
    slug: 'beetroot-powder',
    name: "Nature's Mud Pure Beetroot Powder",
    nepaliName: 'चुकन्दरको शुद्ध धुलो',
    ageGroup: '6+ Months',
    stage: 'Stage 1 (6M+ First Solids)',
    category: 'Powders',
    badge: 'Natural Dietary Iron',
    benefitsForBaby: 'Contains dietary iron, potassium, and folate. Helps build healthy hemoglobin and introduces a naturally earthy, sweet root flavor profile.',
    howToFeed: 'Add 1/4 to 1/2 teaspoon into baby’s rice cereal, suji lito, or steamed vegetable mash once or twice a week.',
    pediatricSafety: 'Feed in small amounts (1/4 tsp). Harmlessly tints baby’s urine or stool slightly pink (beeturia).',
    recipeTitle: 'Ruby Red Baby Rice Porridge (6+ Months)',
    recipePrepTime: '4 mins',
    recipeIngredients: [
      "1/2 tsp Nature's Mud Beetroot Powder",
      '3 tbsp cooked soft rice or oats',
      '3 tbsp warm water'
    ],
    recipeInstructions: [
      'Whisk Beetroot Powder with warm water.',
      'Stir into warm cooked rice or mashed oats until evenly colored and smooth.',
      'Serve warm as a nourishing lunch bowl.'
    ],
    image: '/products/beetroot-powder.jpg',
    price: 430,
    weight: '100 GM'
  },

  // -------------------------------------------------------------
  // 7. DEHYDRATED APPLE
  // -------------------------------------------------------------
  {
    id: '3',
    slug: 'dehydrated-apple',
    name: "Nature's Mud Dehydrated Apple Slices",
    nepaliName: 'स्याउको सुकेको चाना',
    ageGroup: '6+ Months (Pureed) / 10M+ (Teething Chew)',
    stage: 'Stage 1 (6M+ First Solids)',
    category: 'Dried Fruits',
    badge: 'Gentle Pectin Fiber',
    benefitsForBaby: 'Pectin fiber soothes the gut lining, supports healthy digestion, and provides clean fruit energy with zero added cane sugar.',
    howToFeed: 'For 6–8 months: soak 2–3 slices in boiling water for 10 minutes until soft, then blend into a silky applesauce. For 10M+: use under direct supervision in a silicone feeder mesh.',
    pediatricSafety: '100% unsweetened, sulphur-free. Never offer hard dry slices directly to infants without rehydrating or supervising.',
    recipeTitle: 'Soothing Warm Homemade Applesauce (6+ Months)',
    recipePrepTime: '12 mins',
    recipeIngredients: [
      "3 slices Nature's Mud Dehydrated Apple",
      '1/2 cup boiling water'
    ],
    recipeInstructions: [
      'Place dried apple slices in a heat-safe bowl and cover with boiling water for 10 minutes.',
      'Transfer softened apples with 2 tablespoons of the soaking liquid into a blender and puree until completely smooth.',
      'Cool and serve warm.'
    ],
    image: '/products/dehydrated-apple.jpg',
    price: 510,
    weight: '100 GM'
  },

  // -------------------------------------------------------------
  // 8. FREEZE DRIED STRAWBERRY POWDER
  // -------------------------------------------------------------
  {
    id: '171',
    slug: 'strawberry-powder',
    name: "Nature's Mud Freeze Dried Strawberry Powder",
    nepaliName: 'स्ट्रबेरी पाउडर',
    ageGroup: '6+ Months',
    stage: 'Stage 1 (6M+ First Solids)',
    category: 'Powders',
    badge: 'Vitamin C & Flavor',
    benefitsForBaby: 'Loaded with natural vitamin C, which enhances iron absorption from plant foods like lentils and grains. Adds natural fruity taste without cane sugar.',
    howToFeed: 'Stir 1/2 teaspoon into baby’s morning oatmeal, suji lito, or plain unsweetened whole curd (for babies 8M+).',
    pediatricSafety: 'Single-ingredient freeze-dried strawberries. Monitor for fruit sensitivity on first introduction.',
    recipeTitle: 'Berry & Banana Immunity Porridge (6+ Months)',
    recipePrepTime: '3 mins',
    recipeIngredients: [
      "1/2 tsp Nature's Mud Strawberry Powder",
      "1 tbsp Nature's Mud Banana Powder",
      '4 tbsp warm boiled water'
    ],
    recipeInstructions: [
      'Mix Strawberry Powder and Banana Powder in a bowl.',
      'Add warm water gradually and stir until completely smooth.',
      'Feed warm as a nutrient-dense vitamin C breakfast.'
    ],
    image: '/products/strawberry-powder.jpg',
    price: 1395,
    weight: '80 GM'
  },

  // -------------------------------------------------------------
  // 9. DATES POWDER
  // -------------------------------------------------------------
  {
    id: '6',
    slug: 'dates-powder',
    name: "Nature's Mud Pure Dates Powder",
    nepaliName: 'खजुरको शुद्ध धुलो',
    ageGroup: '8+ Months',
    stage: 'Stage 2 (8M+ Flavors & Fats)',
    category: 'Powders',
    badge: '0% Refined Sugar Sweetener',
    benefitsForBaby: 'Supplies natural plant iron, potassium, magnesium, and dietary fiber. Replaces harmful white refined sugar in infant porridge, halwa, and kheer.',
    howToFeed: 'Use 1/2 to 1 teaspoon as a healthy natural sweetener for suji lito, ragi porridge, oat bowls, and mashed bananas from 8 months onward.',
    pediatricSafety: 'Never introduce honey to babies under 12 months (infant botulism risk). Dates Powder is the pediatrician-preferred natural whole-fruit sweetener.',
    recipeTitle: 'Healthy Sweetened Suji & Dates Weaning Kheer (8+ Months)',
    recipePrepTime: '7 mins',
    recipeIngredients: [
      "1 tsp Nature's Mud Dates Powder",
      '2 tbsp roasted suji (semolina)',
      '1 cup water or breast milk'
    ],
    recipeInstructions: [
      'Cook roasted suji in boiling water for 4–5 minutes until soft and thickened.',
      'Remove from heat and stir in 1 teaspoon of Dates Powder until melted.',
      'Cool to a safe lukewarm temperature before serving.'
    ],
    image: '/products/dates-powder.jpg',
    price: 400,
    weight: '100 GM'
  },

  // -------------------------------------------------------------
  // 10. DRY FIGS (ANJEER)
  // -------------------------------------------------------------
  {
    id: '172',
    slug: 'dry-figs-anjeer',
    name: "Nature's Mud Premium Dry Figs (Anjeer)",
    nepaliName: 'अन्जिर (सुकेको अन्जिर)',
    ageGroup: '8+ Months',
    stage: 'Stage 2 (8M+ Flavors & Fats)',
    category: 'Dried Fruits',
    badge: 'Gentle Constipation Relief',
    benefitsForBaby: 'Exceptional source of calcium, non-heme iron, and soluble dietary fiber. The top natural remedy for relieving infant constipation during solids transition.',
    howToFeed: 'Soak 1 fig in warm water overnight or for 30 minutes in hot water. Puree the softened fig with soaking water until completely smooth, then feed 1–2 teaspoons.',
    pediatricSafety: 'Always soak and puree thoroughly to avoid tough seeds or skins. Never offer whole dry figs to babies.',
    recipeTitle: 'Soaked Anjeer & Warm Water Puree for Regular Digestion (8+ Months)',
    recipePrepTime: '15 mins (plus soaking)',
    recipeIngredients: [
      "1 piece Nature's Mud Dry Fig (Anjeer)",
      '4 tbsp warm filtered water'
    ],
    recipeInstructions: [
      'Soak fig in warm water for at least 30 minutes until thoroughly plump and soft.',
      'Remove tough stem and blend the softened fig with 2 tablespoons of soaking liquid into a smooth paste.',
      'Mix 1 teaspoon of the paste into baby’s morning porridge for gentle bowel regulation.'
    ],
    image: '/products/dry-figs-anjeer.jpg',
    price: 690,
    weight: '200 GM'
  },

  // -------------------------------------------------------------
  // 11. DEHYDRATED MANGO
  // -------------------------------------------------------------
  {
    id: '182',
    slug: 'dehydrated-mango',
    name: "Nature's Mud Sun-Dried Mango Slices",
    nepaliName: 'सुकेको आँपको चाना',
    ageGroup: '8+ Months',
    stage: 'Stage 2 (8M+ Flavors & Fats)',
    category: 'Dried Fruits',
    badge: 'Vitamin A & C Boost',
    benefitsForBaby: 'Provides natural beta-carotene, vitamin C, and dietary carbohydrates. Helps introduce tropical fruit complexity without artificial syrups.',
    howToFeed: 'Soak 2 slices in warm water for 15 minutes, then blend into fruit purees or chop finely into toddler oatmeal (for 10M+).',
    pediatricSafety: 'Zero added sugar and zero sulphur dioxide. Rehydrate before pureeing for younger infants.',
    recipeTitle: 'Soaked Golden Mango Oatmeal Puree (8+ Months)',
    recipePrepTime: '15 mins',
    recipeIngredients: [
      "2 slices Nature's Mud Dehydrated Mango",
      '2 tbsp rolled oats',
      '1/2 cup warm water'
    ],
    recipeInstructions: [
      'Soak dried mango in warm water for 15 minutes until soft.',
      'Cook oats in water until soft and creamy.',
      'Blend softened mango with oats into a smooth golden porridge and serve warm.'
    ],
    image: '/products/dehydrated-mango.jpg',
    price: 595,
    weight: '100 GM'
  },

  // -------------------------------------------------------------
  // 12. DEHYDRATED PINEAPPLE
  // -------------------------------------------------------------
  {
    id: '157',
    slug: 'dehydrated-pineapple',
    name: "Nature's Mud Sun-Dried Pineapple Slices",
    nepaliName: 'सुकेको भुइँकटहरको चाना',
    ageGroup: '8+ Months',
    stage: 'Stage 2 (8M+ Flavors & Fats)',
    category: 'Dried Fruits',
    badge: 'Digestive Enzymes',
    benefitsForBaby: 'Contains natural bromelain enzymes that assist in gentle protein breakdown, plus dietary manganese and vitamin C.',
    howToFeed: 'Soak in hot water until tender, puree with sweet fruits like banana or sweet potato to balance natural acidity.',
    pediatricSafety: 'Always introduce in small diluted amounts to ensure baby’s delicate lips and tummy tolerate natural fruit acids.',
    recipeTitle: 'Sweet Tropical Pineapple & Banana Mash (8+ Months)',
    recipePrepTime: '15 mins',
    recipeIngredients: [
      "1 slice Nature's Mud Dehydrated Pineapple",
      "1 tbsp Nature's Mud Banana Powder",
      '4 tbsp warm water'
    ],
    recipeInstructions: [
      'Soak pineapple in hot water for 15 minutes, then blend to a smooth puree.',
      'Stir in Banana Powder and warm water to create a balanced, gently sweet tropical blend.',
      'Feed 1–2 small spoonfuls.'
    ],
    image: '/products/dehydrated-pineapple.jpg',
    price: 590,
    weight: '100 GM'
  },

  // -------------------------------------------------------------
  // 13. DEHYDRATED PAPAYA
  // -------------------------------------------------------------
  {
    id: '22',
    slug: 'dehydrated-papaya',
    name: "Nature's Mud Dried Papaya Slices",
    nepaliName: 'मेवाको सुकेको चाना',
    ageGroup: '8+ Months',
    stage: 'Stage 2 (8M+ Flavors & Fats)',
    category: 'Dried Fruits',
    badge: 'Gut Motility Support',
    benefitsForBaby: 'Rich in papain enzyme, dietary fiber, and vitamin A. Well known across Nepali households for soothing fussy tummies and aiding digestion.',
    howToFeed: 'Soak 2 slices in warm water for 15 minutes, then puree into a silky mash or combine with suji/rice porridge.',
    pediatricSafety: 'Ensure fruit is completely pureed without fibrous chunks.',
    recipeTitle: 'Gentle Papaya & Rice Porridge Mash (8+ Months)',
    recipePrepTime: '15 mins',
    recipeIngredients: [
      "2 slices Nature's Mud Dehydrated Papaya",
      '2 tbsp soft cooked rice',
      '3 tbsp warm water'
    ],
    recipeInstructions: [
      'Soak dried papaya in warm water until soft, then blend into a smooth puree.',
      'Combine with warm mashed rice until velvety.',
      'Serve warm at midday.'
    ],
    image: '/products/dehydrated-papaya.jpg',
    price: 450,
    weight: '80 GM'
  },

  // -------------------------------------------------------------
  // 14. DEHYDRATED COCONUT CHIPS
  // -------------------------------------------------------------
  {
    id: '158',
    slug: 'dehydrated-coconut-chips',
    name: "Nature's Mud Roasted Coconut Chips",
    nepaliName: 'नरिबलको चाना',
    ageGroup: '8+ Months (Finely Milled) / 12M+ (Finger Food)',
    stage: 'Stage 2 (8M+ Flavors & Fats)',
    category: 'Dried Fruits',
    badge: 'MCT Healthy Plant Lipids',
    benefitsForBaby: 'Medium-chain triglycerides (MCTs) like lauric acid support infant immune resistance and supply easily absorbable energy.',
    howToFeed: 'Grind coconut chips into a fine flour and stir 1/2 teaspoon into baby’s warm porridge or lito to provide creamy healthy fats.',
    pediatricSafety: 'Never feed crunchy hard coconut chips to infants under 12M due to choking hazards. Always mill to fine flour.',
    recipeTitle: 'Creamy Coconut & Banana Weaning Bowl (8+ Months)',
    recipePrepTime: '5 mins',
    recipeIngredients: [
      "1 tsp finely ground Nature's Mud Coconut Chips (milled to flour)",
      "1 tbsp Nature's Mud Banana Powder",
      '4 tbsp warm water'
    ],
    recipeInstructions: [
      'Grind coconut chips into a soft flour in a spice grinder.',
      'Whisk coconut flour and Banana Powder with warm water.',
      'Feed warm as a wholesome, calorie-rich breakfast.'
    ],
    image: '/products/dehydrated-coconut-chips.jpg',
    price: 475,
    weight: '100 GM'
  },

  // -------------------------------------------------------------
  // 15. DRIED BLUEBERRIES
  // -------------------------------------------------------------
  {
    id: '4',
    slug: 'dried-blueberries',
    name: "Nature's Mud Wild Dried Blueberries",
    nepaliName: 'ब्लुबेरी (सुकेको ब्लुबेरी)',
    ageGroup: '8+ Months',
    stage: 'Stage 2 (8M+ Flavors & Fats)',
    category: 'Dried Fruits',
    badge: 'Anthocyanin Brain Food',
    benefitsForBaby: 'Rich in anthocyanin antioxidants, vitamin C, and fiber. Supports cognitive development and cellular immune defense.',
    howToFeed: 'Soak 1 tablespoon in warm water for 10 minutes, then mash or blend into baby’s morning oats or yogurt (8M+).',
    pediatricSafety: 'Always mash or blend whole dried berries to eliminate choking hazards for children under 3.',
    recipeTitle: 'Antioxidant Blueberry Oats Puree (8+ Months)',
    recipePrepTime: '12 mins',
    recipeIngredients: [
      "1 tbsp Nature's Mud Dried Blueberries",
      '2 tbsp rolled oats',
      '1/2 cup warm water'
    ],
    recipeInstructions: [
      'Soak dried blueberries in hot water for 10 minutes until plump.',
      'Cook oats with blueberries and mash the softened berries thoroughly with a fork.',
      'Serve lukewarm.'
    ],
    image: '/products/dried-blueberries.jpg',
    price: 650,
    weight: '100 GM'
  },

  // -------------------------------------------------------------
  // 16. DRIED CRANBERRIES
  // -------------------------------------------------------------
  {
    id: '7',
    slug: 'dried-cranberries',
    name: "Nature's Mud Whole Dried Cranberries",
    nepaliName: 'क्यानबेरी (सुकेको क्यानबेरी)',
    ageGroup: '8+ Months',
    stage: 'Stage 2 (8M+ Flavors & Fats)',
    category: 'Dried Fruits',
    badge: 'Proanthocyanidins & Immunity',
    benefitsForBaby: 'Contains proanthocyanidins and vitamin C that support urinary tract health and natural immunity.',
    howToFeed: 'Soak in warm water until soft and blend with sweet potato or banana powder to balance tartness.',
    pediatricSafety: 'Must be soaked and finely pureed. Never feed whole dry cranberries to infants.',
    recipeTitle: 'Cranberry & Sweet Potato Comfort Mash (8+ Months)',
    recipePrepTime: '12 mins',
    recipeIngredients: [
      "1 tbsp Nature's Mud Dried Cranberries",
      "1 tbsp Nature's Mud Sweet Potato Powder",
      '4 tbsp warm water'
    ],
    recipeInstructions: [
      'Soak cranberries in warm water for 10 minutes, then blend into a smooth puree.',
      'Stir in Sweet Potato Powder with 2 tablespoons of warm water.',
      'Feed warm as a tangy, nutrient-packed treat.'
    ],
    image: '/products/dried-cranberries.jpg',
    price: 415,
    weight: '100 GM'
  },

  // -------------------------------------------------------------
  // 17. EXTRA VIRGIN COCONUT OIL (180ML)
  // -------------------------------------------------------------
  {
    id: '164',
    slug: 'virgin-coconut-oil-180ml',
    name: "Nature's Mud Cold-Pressed Extra Virgin Coconut Oil (180ml)",
    nepaliName: 'शुद्ध तोरी/नरिवलको तेल (१८० मि.लि.)',
    ageGroup: '0+ Months (Massage) / 8+ Months (Food)',
    stage: 'Stage 2 (8M+ Flavors & Fats)',
    category: 'Oils',
    badge: 'Pediatric Massage & Healthy Fat',
    benefitsForBaby: 'Topical: Proven gentle moisturizer for dry baby skin, cradle cap, and diaper area. Dietary: 1/4 tsp in warm jaulo supplies lauric acid for immune defense and weight gain.',
    howToFeed: 'Massage: Warm 1 teaspoon between clean palms and gently massage baby’s limbs before bath. Food (8M+): Drizzle 1/4 teaspoon into warm vegetable jaulo or dal soup.',
    pediatricSafety: '100% cold-pressed, unrefined, food-grade virgin oil. Free of mineral oils, perfumes, and parabens.',
    recipeTitle: 'Traditional Ayurvedic Baby Massage & Jaulo Enrichment',
    recipePrepTime: '5 mins',
    recipeIngredients: [
      "1 tsp Nature's Mud Virgin Coconut Oil (for gentle skin massage)",
      "1/4 tsp Nature's Mud Virgin Coconut Oil (stirred into baby jaulo)"
    ],
    recipeInstructions: [
      'Warm 1 tsp of oil in clean hands and massage baby gently using long, calming strokes 20 minutes before bath.',
      'For babies 8M+, stir 1/4 teaspoon into warm jaulo to boost calorie density and support healthy weight milestones.'
    ],
    image: '/products/virgin-coconut-oil-180ml.jpg',
    price: 650,
    weight: '180 ML'
  },

  // -------------------------------------------------------------
  // 18. EXTRA VIRGIN COCONUT OIL (500ML)
  // -------------------------------------------------------------
  {
    id: '162',
    slug: 'virgin-coconut-oil-500ml',
    name: "Nature's Mud Cold-Pressed Extra Virgin Coconut Oil (500ml)",
    nepaliName: 'शुद्ध तोरी/नरिवलको तेल (५०० मि.लि.)',
    ageGroup: '0+ Months (Massage) / 8+ Months (Food)',
    stage: 'Stage 2 (8M+ Flavors & Fats)',
    category: 'Oils',
    badge: 'Family Economy Pack',
    benefitsForBaby: 'Full-family bottle for daily baby massage, soothing dry scalp, and healthy complementary food preparation.',
    howToFeed: 'Use daily for soothing dry baby skin and adding healthy MCT fats to family curries and baby purees.',
    pediatricSafety: 'Food-grade purity. Safe for baby skin and tummy.',
    recipeTitle: 'Daily Baby Skin Shield & Porridge Glaze (8+ Months)',
    recipePrepTime: '2 mins',
    recipeIngredients: [
      "1/4 tsp Nature's Mud Virgin Coconut Oil",
      '1 bowl warm baby porridge or vegetable soup'
    ],
    recipeInstructions: [
      'Stir 1/4 teaspoon into freshly cooked warm porridge just before serving.',
      'Helps baby absorb fat-soluble vitamins (A, D, E, K).'
    ],
    image: '/products/virgin-coconut-oil-500ml.jpg',
    price: 1750,
    weight: '500 ML'
  },

  // -------------------------------------------------------------
  // 19. RAW ALMONDS
  // -------------------------------------------------------------
  {
    id: '2',
    slug: 'raw-himalayan-almonds',
    name: "Nature's Mud Raw Mountain Almonds",
    nepaliName: 'काँचो बदाम (हार्ड/सफ्ट बदाम)',
    ageGroup: '8–10+ Months (Soaked & Powdered Only)',
    stage: 'Stage 3 (10M+ Milled Nuts & Grains)',
    category: 'Nuts',
    badge: 'Brain Fuel & Vitamin E',
    benefitsForBaby: 'High in vitamin E, magnesium, healthy monounsaturated fats, and plant protein. Supports infant nervous system development and healthy weight gain.',
    howToFeed: 'CRITICAL SAFETY RULE: Never give whole almonds to children under 4 (choking hazard). Soak 2–3 almonds overnight, peel off skin, and grind into a silky paste or dry roast and mill into fine Badam Powder for lito.',
    pediatricSafety: 'Allergen introduction: follow the 3-day wait rule with 1/4 teaspoon of ground powder.',
    recipeTitle: 'Traditional Nepali Badam Lito Booster (8–10+ Months)',
    recipePrepTime: '10 mins (plus overnight soaking)',
    recipeIngredients: [
      "2 Nature's Mud Raw Almonds (soaked overnight & peeled)",
      '3 tbsp warm water or breast milk',
      '1 bowl warm rice/suji porridge'
    ],
    recipeInstructions: [
      'Soak almonds overnight in clean water and peel off the brown skin in the morning.',
      'Grind peeled almonds with 2 tbsp warm water into a fine, lump-free paste.',
      'Stir 1 teaspoon of the paste into baby’s warm morning lito.'
    ],
    image: '/products/almonds.jpg',
    price: 750,
    weight: '200 GM'
  },

  // -------------------------------------------------------------
  // 20. ROASTED ALMONDS
  // -------------------------------------------------------------
  {
    id: '17',
    slug: 'roasted-almonds',
    name: "Nature's Mud Oven Roasted Almonds",
    nepaliName: 'रोस्टेड बदाम',
    ageGroup: '10+ Months (Milled to Butter/Powder)',
    stage: 'Stage 3 (10M+ Milled Nuts & Grains)',
    category: 'Nuts',
    badge: 'Protein & Healthy Calories',
    benefitsForBaby: 'Dense in healthy calories and protein for growing toddlers. Easy to blend into homemade smooth almond butter.',
    howToFeed: 'Mill roasted almonds into ultra-fine powder or creamy smooth nut butter. Swirl 1/2 teaspoon into baby’s warm oatmeal.',
    pediatricSafety: 'Never serve whole or chunky. Must be completely smooth.',
    recipeTitle: 'Smooth Homemade Baby Almond Butter Swirl (10+ Months)',
    recipePrepTime: '10 mins',
    recipeIngredients: [
      "1/2 cup Nature's Mud Roasted Almonds",
      '1 bowl warm baby oatmeal'
    ],
    recipeInstructions: [
      'Blend roasted almonds in a high-speed grinder for 5 minutes until natural oils release and form a creamy butter.',
      'Swirl 1/2 teaspoon of smooth butter into warm baby oatmeal.',
      'Store remaining butter in an airtight glass jar for up to 3 weeks.'
    ],
    image: '/products/roasted-almonds.jpg',
    price: 750,
    weight: '200 GM'
  },

  // -------------------------------------------------------------
  // 21. RAW CASHEW NUTS
  // -------------------------------------------------------------
  {
    id: '14',
    slug: 'premium-cashewnuts',
    name: "Nature's Mud Premium Raw Cashew Nuts (Kaju)",
    nepaliName: 'काजू (काँचो काजू)',
    ageGroup: '8–10+ Months (Milled Powder Only)',
    stage: 'Stage 3 (10M+ Milled Nuts & Grains)',
    category: 'Nuts',
    badge: 'Zinc & Healthy Fats',
    benefitsForBaby: 'Provides zinc for immune defense, copper, magnesium, and gentle plant fats that enhance calorie intake for active babies.',
    howToFeed: 'Mill cashews into a fine flour and stir 1/2 teaspoon into suji halwa, rice kheer, or vegetable porridge.',
    pediatricSafety: 'Choking hazard if whole. Must be pulverized into fine flour.',
    recipeTitle: 'Nutrient-Dense Kaju Powder Suji Kheer (8–10+ Months)',
    recipePrepTime: '8 mins',
    recipeIngredients: [
      "1 tsp finely ground Nature's Mud Raw Cashew Powder",
      '2 tbsp roasted suji',
      "1/2 tsp Nature's Mud Dates Powder",
      '1 cup water'
    ],
    recipeInstructions: [
      'Cook suji in boiling water for 4 minutes until thick.',
      'Stir in cashew powder and Dates Powder on low heat for 1 minute.',
      'Cool and feed warm as a creamy midday meal.'
    ],
    image: '/products/cashews.jpg',
    price: 750,
    weight: '150 GM'
  },

  // -------------------------------------------------------------
  // 22. ROASTED CASHEW NUTS
  // -------------------------------------------------------------
  {
    id: '161',
    slug: 'roasted-cashewnuts',
    name: "Nature's Mud Oven Roasted Cashew Nuts",
    nepaliName: 'रोस्टेड काजू',
    ageGroup: '10+ Months (Powdered/Butter)',
    stage: 'Stage 3 (10M+ Milled Nuts & Grains)',
    category: 'Nuts',
    badge: 'Creamy Plant Energy',
    benefitsForBaby: 'Adds velvety texture and wholesome plant calories to toddler porridges and smoothies without dairy cream.',
    howToFeed: 'Grind into smooth cashew cream and stir into warm toddler soups or fruit purees.',
    pediatricSafety: 'Ensure 0% added salt for infants under 12 months. Nature’s Mud roasted cashews are unseasoned and clean.',
    recipeTitle: 'Creamy Cashew & Sweet Potato Toddler Mash (10+ Months)',
    recipePrepTime: '5 mins',
    recipeIngredients: [
      "1 tsp finely ground Nature's Mud Roasted Cashew Powder",
      "1 tbsp Nature's Mud Sweet Potato Powder",
      '4 tbsp warm water'
    ],
    recipeInstructions: [
      'Whisk sweet potato powder and cashew powder together.',
      'Add warm water and blend to a velvety consistency.',
      'Serve warm as a high-calorie growth meal.'
    ],
    image: '/products/roasted-cashews.jpg',
    price: 750,
    weight: '200 GM'
  },

  // -------------------------------------------------------------
  // 23. MACADAMIA NUTS
  // -------------------------------------------------------------
  {
    id: '184',
    slug: 'macadamia-nuts',
    name: "Nature's Mud Raw Macadamia Nuts",
    nepaliName: 'म्याकाडामिया नट्स',
    ageGroup: '10+ Months (Ground Only)',
    stage: 'Stage 3 (10M+ Milled Nuts & Grains)',
    category: 'Nuts',
    badge: 'Palmitoleic Brain Fats',
    benefitsForBaby: 'Packed with monounsaturated palmitoleic acid and flavonoids, aiding central nervous system myelination.',
    howToFeed: 'Finely grate or grind into a silky butter, then stir 1/4 teaspoon into morning fruit mash.',
    pediatricSafety: 'Choking hazard if whole. Always grind to microscopic powder or liquid butter.',
    recipeTitle: 'Macadamia Cream & Banana Toddler Puree (10+ Months)',
    recipePrepTime: '4 mins',
    recipeIngredients: [
      "1/2 tsp finely milled Nature's Mud Macadamia Flour",
      "1 tbsp Nature's Mud Banana Powder",
      '3 tbsp warm water'
    ],
    recipeInstructions: [
      'Grate 1 macadamia nut finely into flour.',
      'Whisk with Banana Powder and warm water until velvety.',
      'Feed warm as a premium brain-nourishing breakfast.'
    ],
    image: '/products/macadamia-nuts.jpg',
    price: 1100,
    weight: '200 GM'
  },

  // -------------------------------------------------------------
  // 24. CHIA SEEDS
  // -------------------------------------------------------------
  {
    id: '11',
    slug: 'chia-seeds',
    name: "Nature's Mud Organic Chia Seeds",
    nepaliName: 'चिया सिड्स',
    ageGroup: '8+ Months (Fully Soaked or Milled Only)',
    stage: 'Stage 3 (10M+ Milled Nuts & Grains)',
    category: 'Seeds',
    badge: 'Plant Omega-3 & Calcium',
    benefitsForBaby: 'High in ALA plant omega-3 fatty acids, calcium, iron, and soluble mucilage fiber that keeps digestion smooth and regular.',
    howToFeed: 'NEVER feed dry chia seeds to babies (choking and swelling hazard). Always soak in water or milk for at least 20 minutes until completely gelled, or grind into fine chia powder before mixing into lito.',
    pediatricSafety: 'Ensure seeds are 100% expanded into a soft gel before serving.',
    recipeTitle: 'Soft Soaked Baby Chia Fruit Pudding (8+ Months)',
    recipePrepTime: '25 mins (mostly soaking)',
    recipeIngredients: [
      "1/2 tsp Nature's Mud Chia Seeds",
      '3 tbsp warm water or breast milk',
      "1 tsp Nature's Mud Banana Powder"
    ],
    recipeInstructions: [
      'Soak chia seeds in warm water for 20 minutes until a thick, soft gel forms.',
      'Whisk in Banana Powder until smooth and fruity.',
      'Feed 1–2 spoonfuls for gentle bowel motility and omega-3 nourishment.'
    ],
    image: '/products/chia-seeds.jpg',
    price: 495,
    weight: '300 GM'
  },

  // -------------------------------------------------------------
  // 25. FLAX SEEDS (ALASH)
  // -------------------------------------------------------------
  {
    id: '185',
    slug: 'flax-seeds',
    name: "Nature's Mud Raw Flax Seeds (Alash)",
    nepaliName: 'अलस (तिसी)',
    ageGroup: '8+ Months (Freshly Ground Only)',
    stage: 'Stage 3 (10M+ Milled Nuts & Grains)',
    category: 'Seeds',
    badge: 'Alpha-Linolenic Acid (ALA)',
    benefitsForBaby: 'Nature’s richest plant source of ALA omega-3s and lignans. Supports eye and cognitive development during weaning.',
    howToFeed: 'Whole flaxseeds pass through the infant digestive tract undigested. Always grind fresh into flaxseed meal and sprinkle 1/4 teaspoon into warm jaulo or oats.',
    pediatricSafety: 'Store ground flax meal in the refrigerator to prevent oxidation of delicate omega-3 oils.',
    recipeTitle: 'Omega-3 Enriched Baby Jaulo Sprinkle (8+ Months)',
    recipePrepTime: '3 mins',
    recipeIngredients: [
      "1/4 tsp freshly ground Nature's Mud Flaxseed Meal",
      '1 bowl warm rice & moong dal jaulo'
    ],
    recipeInstructions: [
      'Grind 1 tbsp flaxseeds in a coffee/spice grinder and store excess in the fridge.',
      'Stir 1/4 teaspoon of the ground meal into warm baby jaulo just before serving.',
      'Adds nutty aroma and essential brain-building fats.'
    ],
    image: '/products/flax-seeds.jpg',
    price: 570,
    weight: '200 GM'
  },

  // -------------------------------------------------------------
  // 26. PUMPKIN SEEDS
  // -------------------------------------------------------------
  {
    id: '8',
    slug: 'pumpkin-seeds',
    name: "Nature's Mud Raw Pumpkin Seeds (Farsi ko Biya)",
    nepaliName: 'फर्सीको बियाँ',
    ageGroup: '8+ Months (Milled to Fine Powder Only)',
    stage: 'Stage 3 (10M+ Milled Nuts & Grains)',
    category: 'Seeds',
    badge: 'Zinc, Iron & Magnesium',
    benefitsForBaby: 'Exceptional source of bioavailable zinc and plant iron to replenish depleted infant iron stores after 6 months of exclusive breastfeeding.',
    howToFeed: 'Dry roast lightly on low heat, grind into a fine green powder, and add 1/2 teaspoon into baby’s porridge, dal water, or vegetable soup.',
    pediatricSafety: 'Never feed whole pumpkin seeds to infants or toddlers (choking hazard).',
    recipeTitle: 'Iron-Rich Pumpkin Seed Lito Booster (8+ Months)',
    recipePrepTime: '6 mins',
    recipeIngredients: [
      "1/2 tsp finely ground Nature's Mud Pumpkin Seed Powder",
      "1 tbsp Nature's Mud Sweet Potato Powder",
      '4 tbsp warm water'
    ],
    recipeInstructions: [
      'Roast seeds lightly and grind to fine powder.',
      'Whisk seed powder with Sweet Potato Powder and warm water.',
      'Feed warm as an iron-dense complementary meal.'
    ],
    image: '/products/pumpkin-seeds.jpg',
    price: 650,
    weight: '300 GM'
  },

  // -------------------------------------------------------------
  // 27. MORINGA LEAF POWDER
  // -------------------------------------------------------------
  {
    id: '169',
    slug: 'moringa-leaf-powder',
    name: "Nature's Mud Pure Moringa Leaf Powder (Sitalchini)",
    nepaliName: 'सितलचिनी / सहजनको पातको धुलो',
    ageGroup: '10+ Months',
    stage: 'Stage 3 (10M+ Milled Nuts & Grains)',
    category: 'Powders',
    badge: 'Green Superfood Micro-Nutrient',
    benefitsForBaby: 'Powerhouse of plant iron, calcium, vitamin A, and amino acids. An excellent natural booster for preventing infant micronutrient anemia in Nepal.',
    howToFeed: 'Use in microscopic amounts: a tiny pinch (1/8 teaspoon) stirred into warm dal-bhat, jaulo, or vegetable soup once or twice a week.',
    pediatricSafety: 'Strong concentrated taste. Always start with a tiny pinch (1/8 tsp) to keep meals delicious and gentle on infant intestines.',
    recipeTitle: 'Nutrient-Charged Green Moringa Jaulo (10+ Months)',
    recipePrepTime: '5 mins',
    recipeIngredients: [
      "1/8 tsp Nature's Mud Moringa Leaf Powder (a tiny pinch)",
      '1 bowl warm rice and vegetable jaulo'
    ],
    recipeInstructions: [
      'Stir a light pinch of Moringa powder into warm jaulo until fully blended.',
      'Serve warm. Introduces earthy green flavors while multiplying dietary iron.'
    ],
    image: '/products/moringa-leaf-powder.jpg',
    price: 690,
    weight: '200 GM'
  },

  // -------------------------------------------------------------
  // 28. SUPERFOOD TRAIL MIX (NUTS & SEEDS)
  // -------------------------------------------------------------
  {
    id: '183',
    slug: 'superfood-trail-mix',
    name: "Nature's Mud Superfood Trail Mix",
    nepaliName: 'सुपरफूड मिक्स',
    ageGroup: '12+ Months (Milled for Toddlers) / Family',
    stage: 'Stage 4 (12M+ Toddler & Family)',
    category: 'Nuts',
    badge: 'All-in-One Nutrient Blend',
    benefitsForBaby: 'Combines almonds, cashews, pumpkin seeds, and berries for comprehensive macronutrient and micronutrient balance for growing active toddlers.',
    howToFeed: 'Mill the mix into a fine multi-nut powder and stir into toddler kheer, suji halwa, or smoothie bowls.',
    pediatricSafety: 'Whole nuts and berries are choking risks. Always grind finely before serving to children under 4.',
    recipeTitle: 'Toddler Superfood Multi-Nut Halwa (12+ Months)',
    recipePrepTime: '10 mins',
    recipeIngredients: [
      "1 tbsp finely ground Nature's Mud Superfood Trail Mix",
      '3 tbsp roasted suji or whole wheat flour',
      "1 tsp Nature's Mud Dates Powder",
      '1 cup warm water or whole milk'
    ],
    recipeInstructions: [
      'Grind trail mix into fine flour.',
      'Cook suji in water/milk until thick, stir in ground trail mix and Dates Powder for 1 minute.',
      'Serve warm as an energy-dense toddler breakfast.'
    ],
    image: '/products/superfood-trail-mix.jpg',
    price: 690,
    weight: '200 GM'
  },

  // -------------------------------------------------------------
  // 29. PREMIUM PISTACHIO ROASTED & SALTED
  // -------------------------------------------------------------
  {
    id: '176',
    slug: 'premium-pistachio-roasted-salted',
    name: "Nature's Mud Roasted & Salted Pistachios",
    nepaliName: 'पिस्ता (रोस्टेड र साल्टेड)',
    ageGroup: '12+ Months (Finely Ground) / Family Snack',
    stage: 'Stage 4 (12M+ Toddler & Family)',
    category: 'Nuts',
    badge: 'Lutein & Eye Health',
    benefitsForBaby: 'Provides lutein, zeaxanthin, vitamin B6, and protein for toddlers.',
    howToFeed: 'Rinse lightly or use sparingly in ground form as a decorative, nutrient-rich garnish for toddler kheer and festive halwa.',
    pediatricSafety: 'Contains light salt, so strictly reserved for toddlers 12 months and older. Must be finely ground to prevent choking.',
    recipeTitle: 'Toddler Saffron & Pistachio Festive Kheer (12+ Months)',
    recipePrepTime: '15 mins',
    recipeIngredients: [
      "1 tsp finely crushed Nature's Mud Pistachios",
      '1/2 cup cooked soft rice',
      '1/2 cup whole milk',
      "1 tsp Nature's Mud Dates Powder"
    ],
    recipeInstructions: [
      'Simmer rice and milk until thick and creamy.',
      'Sweeten with Dates Powder and top with finely pulverized pistachio powder.',
      'Cool and serve warm.'
    ],
    image: '/products/pistachios.jpg',
    price: 895,
    weight: '200 GM'
  },

  // -------------------------------------------------------------
  // 30. HIMALAYAN PINK SALT
  // -------------------------------------------------------------
  {
    id: '10',
    slug: 'himalayan-pink-salt',
    name: "Nature's Mud Pure Himalayan Pink Salt",
    nepaliName: 'हिमालयन गुलाबी नुन',
    ageGroup: '12+ Months Only (Zero Salt Under 1 Year)',
    stage: 'Stage 4 (12M+ Toddler & Family)',
    category: 'Salts & Spices',
    badge: 'Trace Minerals (12M+ Only)',
    benefitsForBaby: 'Unrefined rock salt rich in trace minerals (iron, magnesium, potassium). Replaces bleached chemical table salt in family and toddler cooking.',
    howToFeed: 'STRICT PEDIATRIC WARNING: Do NOT add salt to infant food under 12 months (infant kidneys cannot process excess sodium). From 12 months, add a tiny pinch to family meals.',
    pediatricSafety: 'Zero added salt for 0–12 months. After 1 year, keep daily sodium minimal.',
    recipeTitle: 'First Birthday Toddler Khichdi (12+ Months Only)',
    recipePrepTime: '15 mins',
    recipeIngredients: [
      '1 bowl cooked rice, moong dal, and vegetable khichdi',
      "1 tiny pinch Nature's Mud Himalayan Pink Salt (less than 1/16 tsp)",
      "1/4 tsp Nature's Mud Virgin Coconut Oil"
    ],
    recipeInstructions: [
      'Prepare soft family khichdi.',
      'Add a microscopic pinch of pink salt and coconut oil for flavor and mineral balance.',
      'Serve warm.'
    ],
    image: '/products/pink-salt.jpg',
    price: 250,
    weight: '200 GM'
  },

  // -------------------------------------------------------------
  // 31. HIMALAYAN BLACK SALT (BIRE NOON)
  // -------------------------------------------------------------
  {
    id: '159',
    slug: 'pure-himalayan-black-salt-bire-noon',
    name: "Nature's Mud Himalayan Black Salt (Bire Noon)",
    nepaliName: 'विरे नुन (कालो नुन)',
    ageGroup: '12+ Months Only / Family Digestion',
    stage: 'Stage 4 (12M+ Toddler & Family)',
    category: 'Salts & Spices',
    badge: 'Ayurvedic Digestive Comfort',
    benefitsForBaby: 'Traditional Ayurvedic volcanic rock salt aiding digestive fire, easing bloating and tummy discomfort in toddlers and adults.',
    howToFeed: 'STRICT PEDIATRIC WARNING: Never give salt to infants under 12 months. For toddlers 12M+, add a microscopic pinch to curd or fruit chaat.',
    pediatricSafety: 'Do not use under 12 months of age.',
    recipeTitle: 'Toddler Summer Curd Chaat (12+ Months)',
    recipePrepTime: '3 mins',
    recipeIngredients: [
      '1/2 cup fresh plain whole curd',
      "1/2 tsp Nature's Mud Dates Powder",
      "1 tiny pinch Nature's Mud Bire Noon"
    ],
    recipeInstructions: [
      'Whisk curd with Dates Powder and a tiny pinch of Bire Noon.',
      'Feed cool as a refreshing, gut-comforting afternoon snack.'
    ],
    image: '/products/black-salt.jpg',
    price: 220,
    weight: '200 GM'
  },

  {
    "id": "186",
    "slug": "dried-prunes",
    "name": "Nature's Mud Premium Dried Prunes",
    "nepaliName": "सुकेको आरुबखडा (प्रुन्स)",
    "ageGroup": "8+ Months",
    "stage": "Stage 2 (8M+ Flavors & Fats)",
    "category": "Dried Fruits",
    "badge": "Pediatric Constipation Relief",
    "benefitsForBaby": "Rich in natural sorbitol and soluble fiber. The pediatrician-trusted natural food for relieving infant constipation and promoting smooth bowel movements without pharmaceutical laxatives.",
    "howToFeed": "Soak 1–2 pitted prunes in boiling water for 15 minutes until soft, then blend with the soaking water into a silky-smooth puree. Feed 1 to 2 spoonfuls with morning porridge.",
    "pediatricSafety": "Always soak and puree thoroughly to avoid any tough skins or choking hazards. Never offer whole dry prunes to infants.",
    "recipeTitle": "Warm Stewed Prune Puree for Infant Constipation (8+ Months)",
    "recipePrepTime": "15 mins",
    "recipeIngredients": [
      "2 Nature's Mud Dried Prunes",
      "1/2 cup boiling water"
    ],
    "recipeInstructions": [
      "Place prunes in a heat-safe bowl and cover with boiling water for 15 minutes until plump and soft.",
      "Transfer softened prunes with 2 tablespoons of soaking liquid into a blender and puree until completely smooth.",
      "Feed 1–2 teaspoons warm to gently relieve hard stools."
    ],
    "image": "/products/dried-prunes.jpg",
    "price": 495,
    "weight": "100 GM"
  },
  {
    "id": "187",
    "slug": "amla-powder",
    "name": "Nature's Mud Pure Amla Powder",
    "nepaliName": "अमलाको शुद्ध धुलो",
    "ageGroup": "10+ Months",
    "stage": "Stage 3 (10M+ Milled Nuts & Grains)",
    "category": "Powders",
    "badge": "Natural Vitamin C Booster",
    "benefitsForBaby": "Nature’s richest whole-food source of bioactive Vitamin C. A microscopic pinch stirred into plant-based porridges or lentils dramatically multiplies dietary non-heme iron absorption.",
    "howToFeed": "Use sparingly: stir a microscopic pinch (1/8 tsp) into warm dal soup, vegetable jaulo, or fruit puree once or twice a week.",
    "pediatricSafety": "Strong natural sour flavor. Always start with a tiny pinch (1/8 tsp) diluted in food.",
    "recipeTitle": "Vitamin C Immunity Lito Booster with Amla (10+ Months)",
    "recipePrepTime": "3 mins",
    "recipeIngredients": [
      "1/8 tsp Nature's Mud Amla Powder (a tiny pinch)",
      "1 bowl warm rice, dal, or vegetable lito"
    ],
    "recipeInstructions": [
      "Whisk a light pinch of Amla Powder into freshly cooked warm lito or jaulo.",
      "Mix thoroughly and feed warm to support natural immunity and iron absorption."
    ],
    "image": "/products/amla-powder.jpg",
    "price": 495,
    "weight": "100 GM"
  },
  // -------------------------------------------------------------
  // 35. PUMPKIN POWDER
  // -------------------------------------------------------------
  {
    "id": "189",
    "slug": "pumpkin-powder",
    "name": "Nature's Mud Pure Pumpkin Powder",
    "nepaliName": "फर्सीको शुद्ध धुलो (Pharsi ko Dhulo)",
    "ageGroup": "6+ Months",
    "stage": "Stage 1 (6M+ First Solids)",
    "category": "Powders",
    "badge": "Gentle Beta-Carotene First Food",
    "benefitsForBaby": "Packed with naturally sweet beta-carotene (pro-vitamin A), soothing soluble fiber, and potassium that support healthy vision, immunity, and comfortable newborn digestion (from 6 months, as advised by your pediatrician).",
    "howToFeed": "Stir 1/2 to 1 teaspoon cleanly into warm rice jaulo, millet lito, or plain warm water with 2 drops of homemade ghee after cooking.",
    "pediatricSafety": "100% single-ingredient ripe orange pumpkin with 0% salt or sugar. Introduce gradually from 6 months alongside exclusive breastfeeding or formula, following the 3-day wait rule.",
    "recipeTitle": "Velvety Golden Pumpkin & Rice Jaulo (6+ Months)",
    "recipePrepTime": "5 mins",
    "recipeIngredients": [
      "1 tsp Nature's Mud Pumpkin Powder",
      "3 tbsp soft cooked warm rice & moong dal jaulo",
      "1/4 tsp pure homemade cow ghee"
    ],
    "recipeInstructions": [
      "Take freshly cooked warm, mashed rice jaulo off the stove.",
      "Whisk in 1 tsp Pumpkin Powder and ghee until smooth, lump-free, and golden.",
      "Check lukewarm temperature on your wrist and feed gently."
    ],
    "image": "/products/pumpkin-powder.jpg",
    "price": 450,
    "weight": "100 GM"
  },
  // -------------------------------------------------------------
  // 36. ABC POWDER
  // -------------------------------------------------------------
  {
    "id": "190",
    "slug": "abc-powder",
    "name": "Nature's Mud Pure ABC Powder",
    "nepaliName": "एबिसी पाउडर (स्याउ | चुकन्दर | गाजर)",
    "ageGroup": "8+ Months",
    "stage": "Stage 2 (8M+ Flavors & Fats)",
    "category": "Powders",
    "badge": "Triple Superfood 8M+ Blend",
    "benefitsForBaby": "Combines natural dietary carotenoids from carrots, polyphenols and pectin from Himalayan apples, and phytonutrients from red beetroot for colorful stage-2 meal variety and immune support.",
    "howToFeed": "Once baby has tolerated apple, beetroot, and carrot individually, stir 1/2 teaspoon into warm oat porridge, curd (8M+ dairy), or mashed sweet potato once a day, as advised by your pediatrician.",
    "pediatricSafety": "Contains beetroot nitrates—wait until 8+ months and introduce only after each ingredient (apple, carrot, beetroot) has been tested singly.",
    "recipeTitle": "Ruby ABC Oat & Curd Bowl for Babies (8+ Months)",
    "recipePrepTime": "4 mins",
    "recipeIngredients": [
      "1/2 tsp Nature's Mud ABC Powder",
      "3 tbsp warm mashed oats or plain homemade curd",
      "1/2 tsp Banana Powder for creaminess"
    ],
    "recipeInstructions": [
      "Mix 1/2 tsp ABC Powder smoothly into warm oats or room-temperature plain curd.",
      "Stir well for a bright ruby color with zero added sugar and feed calmly."
    ],
    "image": "/products/abc-powder.jpg",
    "price": 795,
    "weight": "100 GM"
  },
  // -------------------------------------------------------------
  // 37. KIWI CHIPS
  // -------------------------------------------------------------
  {
    "id": "188",
    "slug": "kiwi-chips",
    "name": "Nature's Mud Kiwi Chips",
    "nepaliName": "किवि चिप्स (सुकाएको किवि)",
    "ageGroup": "12+ Months (Soaked & Pureed) / 4+ Yrs Crisp",
    "stage": "Stage 4 (12M+ Toddler & Family)",
    "category": "Dried Fruits",
    "badge": "0% Sugar Vitamin C Fruit",
    "benefitsForBaby": "Concentrated natural Vitamin C and soluble fruit fiber that brighten toddler yogurt bowls and school tiffins without artificial green dyes or glucose syrup.",
    "howToFeed": "NEVER give dry whole slices to infants or toddlers under 4 years (choking hazard). For toddlers 12+ months (as advised by your pediatrician), soak 1–2 slices in warm water for 15 minutes and blend completely smooth into dahi or oats.",
    "pediatricSafety": "CRITICAL CHOKING PREVENTION: Crisp dehydrated fruit slices are for older children (4+ years) who chew thoroughly. Always soak & puree smooth for toddlers under 4 years, and observe mild fruit acidity.",
    "recipeTitle": "Soaked Kiwi & Banana Yogurt Mash (12+ Months)",
    "recipePrepTime": "15 mins",
    "recipeIngredients": [
      "2 slices Nature's Mud Kiwi Chips",
      "3 tbsp warm water for soaking",
      "2 tbsp fresh yogurt & mashed ripe banana"
    ],
    "recipeInstructions": [
      "Soak 2 Kiwi Chips slices in warm water for 15 minutes until completely soft.",
      "Finely mash or puree with banana and fold into creamy yogurt for a safe, vitamin-C toddler treat."
    ],
    "image": "/products/kiwi-chips.jpg",
    "price": 550,
    "weight": "100 GM"
  },
  // -------------------------------------------------------------
  // 38. DRIED MIX BERRIES
  // -------------------------------------------------------------
  {
    "id": "191",
    "slug": "dried-mix-berries",
    "name": "Nature's Mud Dried Mix Berries",
    "nepaliName": "सुकाएको मिक्स बेरी (मिश्रित बेरी)",
    "ageGroup": "12+ Months (Soaked & Pureed) / 4+ Yrs Whole",
    "stage": "Stage 4 (12M+ Toddler & Family)",
    "category": "Dried Fruits",
    "badge": "0% Sugar 5-Berry Antioxidant Blend",
    "benefitsForBaby": "Naturally rich in Vitamin C, anthocyanins, and berry polyphenols from strawberries, blueberries, raspberries, blackberries, and cranberries — zero added cane sugar and zero preservatives.",
    "howToFeed": "NEVER give whole dried berries to infants or toddlers under 4 years (choking hazard). For toddlers 12+ months (as advised by your pediatrician), soak 1 tablespoon in warm water for 15 minutes until completely soft and blend smooth into yogurt or oatmeal.",
    "pediatricSafety": "CRITICAL CHOKING PREVENTION: Whole dried berries are for children 4+ years who chew thoroughly. Always soak & puree completely smooth for toddlers under 4 years.",
    "recipeTitle": "Soaked 5-Berry & Banana Curd Smoothie (12+ Months)",
    "recipePrepTime": "15 mins",
    "recipeIngredients": [
      "1 tbsp Nature's Mud Dried Mix Berries",
      "3 tbsp warm water for soaking",
      "2 tbsp fresh yogurt & 1/2 mashed ripe banana"
    ],
    "recipeInstructions": [
      "Soak 1 tbsp Dried Mix Berries in warm water for 15 minutes until completely soft and plump.",
      "Blend or mash completely smooth with banana and fold into creamy yogurt for toddlers 12+ months."
    ],
    "image": "/products/dried-mix-berries.jpg",
    "price": 650,
    "weight": "100 GM"
  }
];

export function getBabyProductBySlug(slug: string): BabyProductGuide | undefined {
  return BABY_FEEDING_32_PRODUCTS.find((p) => p.slug === slug);
}

export function getBabyProductsByStage(stage: BabyProductGuide['stage']): BabyProductGuide[] {
  return BABY_FEEDING_32_PRODUCTS.filter((p) => p.stage === stage);
}
