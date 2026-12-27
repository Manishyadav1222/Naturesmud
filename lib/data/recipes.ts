import { Recipe } from '@/lib/types';

export interface ExtendedRecipe extends Recipe {
  metaTitle?: string;
  metaDescription?: string;
  calories?: string;
  productSlugs?: string[];
}

export const recipes: ExtendedRecipe[] = [
  {
    "id": "r-himalayan-trail-mix-hiking",
    "slug": "healthy-trail-mix-recipe-for-hiking-nepal",
    "title": "Himalayan Superfood Trail Mix (For Hiking & Trekking)",
    "metaTitle": "Healthy Trail Mix Recipe for Hiking Nepal | NaturesMud",
    "metaDescription": "Easy 5-minute Himalayan trail mix recipe using Raw Almonds, Roasted Cashews, Pumpkin Seeds, Dried Blueberries, and Dehydrated Mango in Nepal.",
    "excerpt": "Nutrient-dense, non-melting trail mix packed with raw almonds, roasted cashews, pumpkin seeds, dried blueberries, and sun-dried mango slices for trekking in Nepal.",
    "image": "/products/superfood-mix.jpg",
    "category": "Fitness & Gym",
    "prepTime": 5,
    "cookTime": 0,
    "servings": 10,
    "difficulty": "Easy",
    "calories": "245 kcal",
    "ingredients": [
      "1 cup NaturesMud Raw Almonds (Rs. 750 / 200 GM)",
      "1 cup NaturesMud Roasted Cashew Nuts (Rs. 750 / 150 GM)",
      "1/2 cup NaturesMud Pumpkin Seeds (Rs. 650 / 300 GM)",
      "1/2 cup NaturesMud Dried Blueberries (Rs. 650 / 100 GM)",
      "1/2 cup NaturesMud Dehydrated Mango (diced, Rs. 595 / 100 GM)",
      "1/4 tsp NaturesMud Himalayan Pink Salt (Rs. 250 / 200 GM)"
    ],
    "instructions": [
      "In a dry stainless steel mixing bowl, combine Raw Almonds, Roasted Cashew Nuts, and Pumpkin Seeds.",
      "Add diced Dehydrated Mango, Dried Blueberries, and a light pinch of Himalayan Pink Salt.",
      "Toss gently until all nuts, seeds, and dried fruits are evenly distributed.",
      "Portion into 50g airtight snack pouches or jars for trekking, office snacks, or school tiffins."
    ],
    "tags": [
      "trail mix recipe",
      "hiking snacks nepal",
      "trekking food nepal",
      "healthy energy mix"
    ],
    "featured": true,
    "productSlugs": [
      "superfood-trail-mix",
      "raw-himalayan-almonds",
      "pumpkin-seeds",
      "dried-blueberries",
      "dehydrated-mango"
    ]
  },
  {
    "id": "r-baby-sweet-potato-puree",
    "slug": "sweet-potato-puree-for-babies-simple-recipe-nepal",
    "title": "Silky Sweet Potato Puree for Babies (6+ Months)",
    "metaTitle": "Sweet Potato Puree Recipe for Babies Nepal | NaturesMud",
    "metaDescription": "Gentle 2-minute sweet potato puree recipe using NaturesMud Sweet Potato Powder (Rs. 510 / 100 GM). From 6 months, as advised by your pediatrician.",
    "excerpt": "Gentle, single-ingredient 2-minute baby puree made with pure Sweet Potato Powder and warm boiled water or milk. Suitable from 6 months, as advised by your pediatrician.",
    "image": "/images/blog/himalayan-baby-nutrition-sweet-potato.jpg",
    "category": "Baby Food",
    "prepTime": 2,
    "cookTime": 2,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "95 kcal",
    "ingredients": [
      "1 tbsp (10g) NaturesMud Sweet Potato Powder (Rs. 510 / 100 GM)",
      "4 tbsp warm boiled drinking water, formula, or expressed breast milk",
      "Optional (for older infants): 1/4 tsp NaturesMud Dates Powder (Rs. 400 / 100 GM)"
    ],
    "instructions": [
      "Pediatric Note: Introduce solid foods from 6 months, as advised by your pediatrician.",
      "In a clean, sterilized infant bowl or small saucepan, add 1 tablespoon of NaturesMud Sweet Potato Powder.",
      "Gradually whisk in warm boiled water or milk until completely lump-free.",
      "Warm gently for 1 to 2 minutes while stirring until smooth and creamy. Test temperature on your wrist before serving."
    ],
    "tags": [
      "baby food recipe nepal",
      "sweet potato puree for babies",
      "weaning food nepal",
      "lito recipe"
    ],
    "featured": true,
    "productSlugs": [
      "sweet-potato-powder",
      "dates-powder",
      "banana-powder",
      "carrot-powder"
    ]
  },
  {
    "id": "r-chia-seed-pudding-master",
    "slug": "chia-seed-pudding-recipe",
    "title": "Creamy Chia Seed Pudding (With Dried Fruits & Dates Powder)",
    "metaTitle": "Creamy Chia Seed Pudding Recipe in Nepal | NaturesMud",
    "metaDescription": "Make 5-minute creamy chia seed pudding with NaturesMud Chia Seeds (Rs. 495 / 300 GM), Dates Powder, Dried Blueberries, and Raw Almonds.",
    "excerpt": "The classic 5-minute make-ahead breakfast pudding prepared with Chia Seeds, milk, Dates Powder, Dried Blueberries, and crushed Raw Almonds.",
    "image": "/images/recipes/chia-seed-pudding-recipe.jpg",
    "category": "Breakfast",
    "prepTime": 5,
    "cookTime": 0,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "210 kcal",
    "ingredients": [
      "3 tbsp (30g) NaturesMud Chia Seeds (Rs. 495 / 300 GM)",
      "1 cup (240ml) warm or chilled milk (dairy, almond, or oat milk)",
      "1 tbsp NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "2 tbsp NaturesMud Dried Blueberries (Rs. 650 / 100 GM)",
      "2 tbsp chopped NaturesMud Dehydrated Mango (Rs. 595 / 100 GM)",
      "1 tbsp crushed NaturesMud Raw Almonds (Rs. 750 / 200 GM)"
    ],
    "instructions": [
      "In a glass jar or bowl, whisk milk and NaturesMud Dates Powder until dissolved.",
      "Add NaturesMud Chia Seeds and stir briskly for 45 seconds so no dry clumps remain.",
      "Let rest for 5 minutes, then stir a second time to keep the seeds evenly suspended.",
      "Cover and refrigerate for at least 2 hours (or overnight) until thick and spoonable.",
      "Top with Dried Blueberries, chopped Dehydrated Mango, and crushed Raw Almonds before serving."
    ],
    "tags": [
      "chia seed pudding recipe",
      "chia pudding nepal",
      "healthy breakfast",
      "dates powder recipes"
    ],
    "featured": true,
    "productSlugs": [
      "chia-seeds",
      "dates-powder",
      "dried-blueberries",
      "dehydrated-mango",
      "raw-himalayan-almonds"
    ]
  },
  {
    "id": "r-sweetpotato-pancakes-powder",
    "slug": "fluffy-sweet-potato-pancakes-powder-recipe",
    "title": "Fluffy Sweet Potato Pancakes (Using Sweet Potato Powder)",
    "metaTitle": "Fluffy Sweet Potato Powder Pancakes Recipe | NaturesMud",
    "metaDescription": "10-minute fluffy pancakes made with NaturesMud Sweet Potato Powder, Dates Powder, and Extra Virgin Coconut Oil. Zero refined white sugar.",
    "excerpt": "Golden, fluffy 10-minute breakfast pancakes naturally sweetened with Sweet Potato Powder and Dates Powder, cooked in Extra Virgin Coconut Oil.",
    "image": "/images/blog/himalayan-baby-nutrition-sweet-potato.jpg",
    "category": "Breakfast",
    "prepTime": 3,
    "cookTime": 7,
    "servings": 3,
    "difficulty": "Easy",
    "calories": "230 kcal",
    "ingredients": [
      "1/3 cup NaturesMud Sweet Potato Powder (Rs. 510 / 100 GM)",
      "2/3 cup whole wheat flour or ground rolled oats",
      "1.5 tbsp NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "1 egg (or 1 tbsp NaturesMud Chia Seeds soaked in 3 tbsp water)",
      "3/4 cup milk",
      "1 tbsp NaturesMud Cold-Pressed Extra Virgin Coconut Oil (Rs. 650 / 180 ML)",
      "1 tsp baking powder & 1/4 tsp ground cinnamon"
    ],
    "instructions": [
      "In a mixing bowl, whisk together Sweet Potato Powder, whole wheat flour, baking powder, and cinnamon.",
      "In a separate bowl, whisk milk, egg (or soaked chia gel), melted Extra Virgin Coconut Oil, and Dates Powder.",
      "Fold wet ingredients into dry ingredients and let the batter rest for 3 minutes to hydrate.",
      "Cook 1/4-cup portions on a lightly greased pan over medium-low heat for 2 minutes per side until golden.",
      "Serve warm topped with sliced bananas and crushed NaturesMud Roasted Almonds."
    ],
    "tags": [
      "sweet potato pancakes",
      "sweet potato powder recipes",
      "sugar free pancakes",
      "breakfast nepal"
    ],
    "featured": true,
    "productSlugs": [
      "sweet-potato-powder",
      "dates-powder",
      "virgin-coconut-oil-180ml",
      "chia-seeds",
      "roasted-almonds"
    ]
  },
  {
    "id": "r-beetroot-smoothie-stamina",
    "slug": "high-nitrate-beetroot-smoothie-powder-recipe",
    "title": "Beetroot & Berry Stamina Smoothie (Using Beetroot Powder)",
    "metaTitle": "Beetroot Powder Pre-Workout Smoothie Recipe | NaturesMud",
    "metaDescription": "3-minute pre-workout beetroot smoothie with NaturesMud Beetroot Powder (Rs. 430 / 100 GM), Dried Blueberries, Chia Seeds, and banana.",
    "excerpt": "Refreshing 3-minute ruby-red smoothie made with NaturesMud Beetroot Powder, ripe banana, Dried Blueberries, and soaked Chia Seeds for gym and running days.",
    "image": "/images/blog/himalayan-beetroot-nitric-oxide-stamina.jpg",
    "category": "Fitness & Gym",
    "prepTime": 3,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "185 kcal",
    "ingredients": [
      "1 tsp (5g) NaturesMud Beetroot Powder (Rs. 430 / 100 GM)",
      "1 ripe banana",
      "2 tbsp NaturesMud Dried Blueberries (Rs. 650 / 100 GM)",
      "1 tbsp NaturesMud Chia Seeds (soaked, Rs. 495 / 300 GM)",
      "1 cup chilled water, coconut water, or milk",
      "1 tsp fresh lime juice"
    ],
    "instructions": [
      "Place the banana, Dried Blueberries, NaturesMud Beetroot Powder, soaked Chia Seeds, and water or milk into a blender.",
      "Blend on high speed for 45 to 60 seconds until smooth and vibrant ruby-red.",
      "Add fresh lime juice and pulse briefly.",
      "Enjoy 30 to 45 minutes before morning runs, gym training, or hikes."
    ],
    "tags": [
      "beetroot smoothie",
      "beetroot powder recipe",
      "pre workout drink nepal",
      "smoothie recipe"
    ],
    "featured": true,
    "productSlugs": [
      "beetroot-powder",
      "dried-blueberries",
      "chia-seeds"
    ]
  },
  {
    "id": "r-dates-caramel-smoothie",
    "slug": "creamy-caramel-dates-powder-smoothie-recipe",
    "title": "Creamy Caramel Dates Smoothie (Using Dates Powder)",
    "metaTitle": "Creamy Dates Powder Smoothie Recipe Nepal | NaturesMud",
    "metaDescription": "Rich 3-minute sugar-free caramel smoothie made with NaturesMud Dates Powder (Rs. 400 / 100 GM), Roasted Cashew Nuts, Chia Seeds, and banana.",
    "excerpt": "A velvety, naturally sweetened caramel smoothie blended with NaturesMud Dates Powder, Roasted Cashew Nuts, Chia Seeds, and chilled milk.",
    "image": "/products/dates-powder-100g.jpg",
    "category": "Smoothies & Drinks",
    "prepTime": 3,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "260 kcal",
    "ingredients": [
      "1.5 tbsp NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "1 ripe banana (chilled or frozen)",
      "1 cup cold milk",
      "1 tbsp NaturesMud Roasted Cashew Nuts (Rs. 750 / 150 GM)",
      "1 tbsp NaturesMud Chia Seeds (Rs. 495 / 300 GM)",
      "1/4 tsp ground cinnamon"
    ],
    "instructions": [
      "Add banana, NaturesMud Dates Powder, Roasted Cashew Nuts, Chia Seeds, and cinnamon to a blender.",
      "Pour in cold milk and blend on high for 60 seconds until creamy and frothy.",
      "Pour into a tall glass and garnish with crushed cashews and a light dusting of Dates Powder."
    ],
    "tags": [
      "dates smoothie",
      "dates powder recipes",
      "healthy smoothie nepal",
      "sugar free smoothie"
    ],
    "featured": true,
    "productSlugs": [
      "dates-powder",
      "roasted-cashewnuts",
      "chia-seeds"
    ]
  },
  {
    "id": "r-homemade-granola-superfood",
    "slug": "homemade-superfood-granola-nuts-seeds-nepal",
    "title": "Crunchy Homemade Granola With Nuts, Seeds & Dried Fruits",
    "metaTitle": "Homemade Granola Recipe With Nuts & Seeds | NaturesMud",
    "metaDescription": "Bake crunchy sugar-free granola at home using NaturesMud Raw Almonds, Pumpkin Seeds, Sunflower Seeds, Dates Powder, and Extra Virgin Coconut Oil.",
    "excerpt": "Cluster-rich homemade granola baked with rolled oats, Raw Almonds, Pumpkin Seeds, Sunflower Seeds, Dates Powder, and Extra Virgin Coconut Oil.",
    "image": "/products/superfood-mix.jpg",
    "category": "Breakfast",
    "prepTime": 5,
    "cookTime": 20,
    "servings": 8,
    "difficulty": "Easy",
    "calories": "275 kcal",
    "ingredients": [
      "3 cups rolled oats",
      "1/2 cup NaturesMud Raw Almonds (chopped, Rs. 750 / 200 GM)",
      "1/2 cup NaturesMud Premium Cashew Nuts (chopped, Rs. 750 / 200 GM)",
      "1/2 cup NaturesMud Pumpkin Seeds (Rs. 650 / 300 GM)",
      "1/4 cup NaturesMud Sunflower Seeds (Rs. 450 / 250 GM)",
      "1/3 cup NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "1/3 cup NaturesMud Cold-Pressed Extra Virgin Coconut Oil (melted, Rs. 1,750 / 500 ML)",
      "1/2 cup NaturesMud Dried Cranberries & Dehydrated Mango (chopped)",
      "1/4 tsp NaturesMud Himalayan Pink Salt"
    ],
    "instructions": [
      "In a large bowl, toss rolled oats, chopped Raw Almonds, Cashew Nuts, Pumpkin Seeds, Sunflower Seeds, Dates Powder, and Pink Salt.",
      "Pour in melted Extra Virgin Coconut Oil and 2 tablespoons of warm water; mix until every oat flake is coated.",
      "Press evenly onto a parchment-lined baking tray and bake at 160°C for 20 minutes until golden.",
      "Cool completely for 30 minutes to form crunchy clusters, then fold in Dried Cranberries and chopped Dehydrated Mango."
    ],
    "tags": [
      "homemade granola recipe",
      "healthy granola nepal",
      "nuts and seeds granola",
      "breakfast"
    ],
    "featured": true,
    "productSlugs": [
      "raw-himalayan-almonds",
      "premium-cashewnuts",
      "pumpkin-seeds",
      "pumpkin-seeds",
      "dates-powder",
      "virgin-coconut-oil-500ml",
      "dried-cranberries"
    ]
  },
  {
    "id": "r-energy-balls-dates-nuts",
    "slug": "no-bake-healthy-energy-balls-dates-powder-recipe",
    "title": "No-Bake Healthy Energy Balls (With Dates Powder & Nuts)",
    "metaTitle": "No-Bake Dates Powder & Nut Energy Balls | NaturesMud",
    "metaDescription": "10-minute no-bake energy bites made with NaturesMud Dates Powder, Raw Almonds, Roasted Cashews, Chia Seeds, and Extra Virgin Coconut Oil.",
    "excerpt": "Quick 10-minute no-bake energy bites made with Dates Powder, crushed Raw Almonds, Roasted Cashews, Chia Seeds, and Extra Virgin Coconut Oil.",
    "image": "/images/blog/purity-wellness-rakhi-chia-almonds.jpg",
    "category": "Healthy Snack",
    "prepTime": 10,
    "cookTime": 0,
    "servings": 12,
    "difficulty": "Easy",
    "calories": "135 kcal",
    "ingredients": [
      "1 cup rolled oats (pulsed into coarse flour)",
      "1/2 cup NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "1/4 cup NaturesMud Raw Almonds (finely crushed, Rs. 750 / 200 GM)",
      "1/4 cup NaturesMud Roasted Cashew Nuts (crushed, Rs. 750 / 150 GM)",
      "2 tbsp NaturesMud Chia Seeds (Rs. 495 / 300 GM)",
      "2 tbsp NaturesMud Pumpkin Seeds (Rs. 650 / 300 GM)",
      "2 tbsp NaturesMud Cold-Pressed Extra Virgin Coconut Oil (Rs. 650 / 180 ML)",
      "2 to 3 tbsp warm milk or water to bind"
    ],
    "instructions": [
      "Combine coarse oat flour, NaturesMud Dates Powder, crushed Raw Almonds, Roasted Cashew Nuts, Chia Seeds, and Pumpkin Seeds in a bowl.",
      "Add melted Extra Virgin Coconut Oil and 2 tablespoons of warm water; knead into a firm, pliable dough.",
      "Roll 1-tablespoon portions between your palms into 12 bite-sized energy balls.",
      "Refrigerate for 20 minutes to set and store in an airtight jar for up to 2 weeks."
    ],
    "tags": [
      "energy balls recipe",
      "dates powder laddoo",
      "no bake energy bites",
      "healthy office snacks nepal"
    ],
    "featured": true,
    "productSlugs": [
      "dates-powder",
      "raw-himalayan-almonds",
      "roasted-cashewnuts",
      "chia-seeds",
      "pumpkin-seeds",
      "virgin-coconut-oil-180ml"
    ]
  },
  {
    "id": "r-chia-overnight-oats-nepal",
    "slug": "creamy-chia-seed-overnight-oats-recipe-nepal",
    "title": "Creamy Chia Seed Overnight Oats (Easy 3-Minute Breakfast)",
    "metaTitle": "Chia Seed Overnight Oats Recipe in Nepal | NaturesMud",
    "metaDescription": "Prepare 3-minute overnight oats with NaturesMud Chia Seeds, Dates Powder, Raw Almonds, and Dehydrated Mango for busy mornings in Nepal.",
    "excerpt": "Make-ahead creamy overnight oats sweetened with NaturesMud Dates Powder and topped with sliced Raw Almonds and Dehydrated Mango.",
    "image": "/images/recipes/oatmeal-bowl-daily-routine.jpg",
    "category": "Breakfast",
    "prepTime": 3,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "290 kcal",
    "ingredients": [
      "1/2 cup rolled oats",
      "1 tbsp NaturesMud Chia Seeds (Rs. 495 / 300 GM)",
      "1 tbsp NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "2/3 cup milk",
      "2 tbsp plain curd (dahi)",
      "1 tbsp sliced NaturesMud Raw Almonds (Rs. 750 / 200 GM)",
      "1 tbsp diced NaturesMud Dehydrated Mango (Rs. 595 / 100 GM)"
    ],
    "instructions": [
      "In a clean glass jar, combine rolled oats, NaturesMud Chia Seeds, Dates Powder, milk, and dahi.",
      "Stir thoroughly for 30 seconds so the Chia Seeds and Dates Powder disperse evenly.",
      "Seal the jar and refrigerate overnight (or at least 5 hours).",
      "In the morning, top with sliced Raw Almonds and diced Dehydrated Mango before serving."
    ],
    "tags": [
      "overnight oats with chia seeds",
      "chia overnight oats nepal",
      "healthy breakfast prep"
    ],
    "featured": true,
    "productSlugs": [
      "chia-seeds",
      "dates-powder",
      "raw-himalayan-almonds",
      "dehydrated-mango"
    ]
  },
  {
    "id": "r-sweetpotato-porridge-100g",
    "slug": "5-minute-sweet-potato-dates-baby-porridge-100g",
    "title": "5-Minute Sweet Potato & Dates Weaning Porridge (6+ Months)",
    "metaTitle": "Sweet Potato & Dates Baby Porridge Recipe | NaturesMud",
    "metaDescription": "5-minute warm baby porridge made with NaturesMud Sweet Potato Powder and Dates Powder. Suitable from 6 months, as advised by your pediatrician.",
    "excerpt": "Warm, velvety weaning porridge made with NaturesMud Sweet Potato Powder and a gentle touch of Dates Powder. Suitable from 6 months, as advised by your pediatrician.",
    "image": "/products/sweet-potato-powder-100g.jpg",
    "category": "Baby Food",
    "prepTime": 2,
    "cookTime": 3,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "120 kcal",
    "ingredients": [
      "2 tbsp NaturesMud Sweet Potato Powder (Rs. 510 / 100 GM)",
      "1/2 tsp NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "1/2 cup warm water, formula, or milk",
      "1/2 tsp pure cow ghee (optional for older infants)"
    ],
    "instructions": [
      "Pediatric Note: Introduce solid foods from 6 months, as advised by your pediatrician.",
      "Whisk 2 tablespoons of NaturesMud Sweet Potato Powder into 1/2 cup of lukewarm water or milk in a small saucepan until smooth.",
      "Simmer on low heat for 2 to 3 minutes while stirring continuously until creamy.",
      "Remove from heat, stir in 1/2 teaspoon of NaturesMud Dates Powder, and cool to lukewarm temperature before feeding."
    ],
    "tags": [
      "baby food",
      "sweet potato powder porridge",
      "dates powder baby food",
      "weaning recipe nepal"
    ],
    "featured": true,
    "productSlugs": [
      "sweet-potato-powder",
      "dates-powder",
      "banana-powder",
      "carrot-powder"
    ]
  },
  {
    "id": "r-dates-kheer-100g",
    "slug": "sugar-free-dates-powder-makhana-kheer-100g",
    "title": "Traditional Himalayan Makhana Kheer with Dates Powder",
    "metaTitle": "Makhana Kheer Recipe With Dates Powder | NaturesMud",
    "metaDescription": "Rich festive Makhana Kheer recipe made with NaturesMud Fox Nuts (Makhana), Dates Powder, Roasted Almonds, and Golden Raisins. Zero white sugar.",
    "excerpt": "Creamy festive Makhana Kheer slow-simmered with NaturesMud Fox Nuts (Makhana), whole milk, Dates Powder, Roasted Almonds, and Golden Raisins.",
    "image": "/products/dates-powder-100g.jpg",
    "category": "Dessert & Festive",
    "prepTime": 10,
    "cookTime": 15,
    "servings": 4,
    "difficulty": "Easy",
    "calories": "225 kcal",
    "ingredients": [
      "1 pack (50g) NaturesMud Fox Nuts (Makhana) (Rs. 390 / 50 GM)",
      "1 liter full-cream milk",
      "4 tbsp NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "2 tbsp NaturesMud Roasted Almonds (sliced, Rs. 750 / 200 GM)",
      "2 tbsp NaturesMud Golden Raisins (Kismis) (Rs. 550 / 250 GM)",
      "4 crushed green cardamom pods & 1 tsp ghee"
    ],
    "instructions": [
      "Lightly roast NaturesMud Fox Nuts (Makhana) in 1 teaspoon of ghee for 3 minutes until crisp, then coarsely crush half of them.",
      "Bring 1 liter of milk to a gentle boil in a heavy pan with crushed cardamom.",
      "Add the Makhana and simmer on low heat for 10 to 12 minutes until soft and thickened.",
      "Turn off the heat and stir in 4 tablespoons of NaturesMud Dates Powder until dissolved.",
      "Garnish with sliced Roasted Almonds and Golden Raisins. Serve warm or chilled."
    ],
    "tags": [
      "makhana kheer recipe",
      "dates powder dessert",
      "sugar free kheer nepal",
      "festive sweets"
    ],
    "featured": true,
    "productSlugs": [
      "makhana-fox-nuts",
      "dates-powder",
      "roasted-almonds",
      "dates-powder"
    ]
  },
  {
    "id": "r2",
    "slug": "moringa-green-smoothie",
    "title": "Morning Moringa Leaf, Banana & Chia Green Smoothie",
    "metaTitle": "Moringa Leaf Powder Green Smoothie Recipe | NaturesMud",
    "metaDescription": "5-minute green smoothie recipe using NaturesMud Moringa Leaf Powder (Rs. 690 / 100 GM), Banana Powder or fresh banana, Chia Seeds, and Dates Powder.",
    "excerpt": "A balanced morning green smoothie made with NaturesMud Moringa Leaf Powder, ripe banana, plain dahi, Chia Seeds, and Dates Powder.",
    "image": "/products/moringa-leaf-powder.jpg",
    "category": "Smoothies & Drinks",
    "prepTime": 5,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "195 kcal",
    "ingredients": [
      "1 tsp (3g) NaturesMud Moringa Leaf Powder (Rs. 690 / 100 GM)",
      "1 ripe banana (or 1.5 tbsp NaturesMud Banana Powder, Rs. 650 / 100 GM)",
      "1/2 cup plain curd (dahi) or milk",
      "1/2 cup chilled water",
      "1 tbsp NaturesMud Chia Seeds (Rs. 495 / 300 GM)",
      "1 tsp NaturesMud Dates Powder (Rs. 400 / 100 GM)"
    ],
    "instructions": [
      "Add banana, NaturesMud Moringa Leaf Powder, Chia Seeds, Dates Powder, dahi, and water to a blender.",
      "Blend on high speed for 45 seconds until smooth and emerald green.",
      "Pour into a chilled glass and serve immediately with breakfast."
    ],
    "tags": [
      "moringa smoothie recipe",
      "moringa leaf powder nepal",
      "green smoothie",
      "morning drink"
    ],
    "featured": true,
    "productSlugs": [
      "moringa-leaf-powder",
      "banana-powder",
      "chia-seeds",
      "dates-powder"
    ]
  },
  {
    "id": "r12",
    "slug": "himalayan-barley-grass-morning-detox-water",
    "title": "Himalayan Barley Grass & Fresh Lemon Morning Green Drink",
    "metaTitle": "Barley Grass Powder Morning Drink Recipe | NaturesMud",
    "metaDescription": "2-minute refreshing morning green drink made with NaturesMud Barley Grass Powder (Rs. 695 / 100 GM), lukewarm water, fresh lemon, and Pink Salt.",
    "excerpt": "A crisp 2-minute morning green drink whisked with NaturesMud Barley Grass Powder, fresh lemon juice, lukewarm water, and a pinch of Pink Salt.",
    "image": "/images/recipes/green-smoothie-powder.jpg",
    "category": "Smoothies & Drinks",
    "prepTime": 2,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "35 kcal",
    "ingredients": [
      "1 tsp (3g) NaturesMud Barley Grass Powder (Rs. 695 / 100 GM)",
      "250ml lukewarm or room-temperature drinking water",
      "1 tbsp freshly squeezed lemon or lime juice",
      "1 pinch NaturesMud Himalayan Pink Salt (Rs. 250 / 200 GM)"
    ],
    "instructions": [
      "Place 1 teaspoon of NaturesMud Barley Grass Powder into a clean dry glass.",
      "Pour in 250ml of lukewarm water and stir briskly (or froth for 10 seconds) until dissolved.",
      "Stir in fresh lemon juice and a tiny pinch of Himalayan Pink Salt. Drink fresh in the morning."
    ],
    "tags": [
      "barley grass powder recipe",
      "morning green drink",
      "barley grass nepal"
    ],
    "featured": false,
    "productSlugs": [
      "moringa-leaf-powder",
      "himalayan-pink-salt",
      "moringa-leaf-powder"
    ]
  },
  {
    "id": "r17",
    "slug": "flaxseed-chia-omega-mountain-crackers",
    "title": "Baked Flaxseed, Chia & Sunflower Seed Crackers with Pink Salt",
    "metaTitle": "Baked Flaxseed, Chia & Sunflower Crackers | NaturesMud",
    "metaDescription": "Crunchy homemade seed crackers baked with NaturesMud Flax Seeds, Chia Seeds, Sunflower Seeds, Pumpkin Seeds, and Himalayan Pink Salt.",
    "excerpt": "Crisp, flourless oven-baked seed crackers made with Flax Seeds, Chia Seeds, Sunflower Seeds, Pumpkin Seeds, and Himalayan Pink Salt.",
    "image": "/products/chia-seeds.jpg",
    "category": "Healthy Snack",
    "prepTime": 10,
    "cookTime": 30,
    "servings": 4,
    "difficulty": "Easy",
    "calories": "165 kcal",
    "ingredients": [
      "1/2 cup NaturesMud Flax Seeds (Rs. 390 / 200 GM)",
      "1/3 cup NaturesMud Chia Seeds (Rs. 495 / 300 GM)",
      "1/4 cup NaturesMud Sunflower Seeds (Rs. 450 / 250 GM)",
      "1/4 cup NaturesMud Pumpkin Seeds (Rs. 650 / 300 GM)",
      "3/4 cup warm water",
      "1/2 tsp NaturesMud Himalayan Pink Salt (Rs. 250 / 200 GM)"
    ],
    "instructions": [
      "In a bowl, mix NaturesMud Flax Seeds, Chia Seeds, Sunflower Seeds, Pumpkin Seeds, Himalayan Pink Salt, and warm water.",
      "Let stand for 15 minutes until the Chia and Flax Seeds absorb the water and form a thick gel binder.",
      "Spread thinly (about 3mm thick) onto a parchment-lined baking tray using the back of a spoon.",
      "Bake at 150°C for 30 minutes until crisp and golden, then cool and snap into crackers."
    ],
    "tags": [
      "seed crackers recipe",
      "flaxseed crackers",
      "chia seed crackers",
      "healthy snacks nepal"
    ],
    "featured": false,
    "productSlugs": [
      "flax-seeds",
      "chia-seeds",
      "pumpkin-seeds",
      "pumpkin-seeds",
      "himalayan-pink-salt"
    ]
  },
  {
    "id": "r18",
    "slug": "natural-dates-powder-himalayan-masala-chai",
    "title": "Nepali Masala Chai Sweetened with Dates Powder",
    "metaTitle": "Dates Powder Masala Chai Recipe in Nepal | NaturesMud",
    "metaDescription": "Brew aromatic Nepali milk tea (chiya) sweetened naturally with NaturesMud Dates Powder (Rs. 400 / 100 GM) instead of refined white sugar.",
    "excerpt": "Rich, spiced Nepali milk chiya brewed with ginger, cardamom, and tea leaves, sweetened naturally with NaturesMud Dates Powder.",
    "image": "/products/dates-powder-100g.jpg",
    "category": "Smoothies & Drinks",
    "prepTime": 2,
    "cookTime": 5,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "90 kcal",
    "ingredients": [
      "1 cup water & 1 cup whole milk",
      "2 tsp Nepali black tea leaves",
      "1-inch crushed fresh ginger & 2 cracked cardamom pods",
      "2 tsp NaturesMud Dates Powder (Rs. 400 / 100 GM)"
    ],
    "instructions": [
      "Simmer water with crushed ginger and cardamom pods for 2 minutes.",
      "Add black tea leaves and milk; bring to a gentle boil for 2 to 3 minutes.",
      "Turn off the heat, stir in NaturesMud Dates Powder for 15 seconds, and strain through a fine tea strainer into cups."
    ],
    "tags": [
      "dates powder tea",
      "masala chai recipe nepal",
      "sugar free chiya"
    ],
    "featured": false,
    "productSlugs": [
      "dates-powder"
    ]
  },
  {
    "id": "r-moringa-guacamole",
    "slug": "high-chlorophyll-himalayan-moringa-avocado-guacamole",
    "title": "2-Minute Instant Guacamole Using Freeze-Dried Avocado Powder",
    "metaTitle": "Instant Guacamole With Avocado Powder | NaturesMud",
    "metaDescription": "Whisk creamy guacamole in 2 minutes using NaturesMud Freeze-Dried Avocado Powder (Rs. 790 / 80 GM), Moringa Leaf Powder, lime, and Pink Salt.",
    "excerpt": "Make fresh, creamy avocado dip in 2 minutes anytime of year using NaturesMud Freeze-Dried Avocado Powder, lime juice, and Himalayan Pink Salt.",
    "image": "/products/freeze-dried-avocado-powder.jpg",
    "category": "Healthy Snack",
    "prepTime": 2,
    "cookTime": 0,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "140 kcal",
    "ingredients": [
      "3 tbsp NaturesMud Freeze-Dried Avocado Powder (Rs. 790 / 80 GM)",
      "1/4 tsp NaturesMud Moringa Leaf Powder (optional, Rs. 690 / 100 GM)",
      "3 to 4 tbsp cool water or plain Greek yogurt",
      "1 tbsp fresh lime juice",
      "1/4 tsp NaturesMud Himalayan Pink Salt (Rs. 250 / 200 GM)",
      "2 tbsp finely diced tomato, onion & fresh coriander"
    ],
    "instructions": [
      "In a small bowl, whisk NaturesMud Freeze-Dried Avocado Powder with cool water (or yogurt) and fresh lime juice until thick and creamy.",
      "Season with Himalayan Pink Salt and an optional pinch of Moringa Leaf Powder.",
      "Fold in diced tomato, onion, and fresh coriander. Serve with toasted bread or seed crackers."
    ],
    "tags": [
      "avocado powder recipe",
      "instant guacamole nepal",
      "freeze dried avocado powder"
    ],
    "featured": true,
    "productSlugs": [
      "freeze-dried-avocado-powder",
      "moringa-leaf-powder",
      "himalayan-pink-salt"
    ]
  },
  {
    "id": "r-mustard-oil-aloo-dum",
    "slug": "traditional-nepali-aloo-dum-cold-pressed-mustard-oil",
    "title": "Traditional Nepali Aloo Dum with Cold-Pressed Yellow Mustard Oil",
    "metaTitle": "Nepali Aloo Dum With Yellow Mustard Oil | NaturesMud",
    "metaDescription": "Authentic Nepali spiced Aloo Dum cooked in NaturesMud Pure & Natural Yellow Mustard Oil (Rs. 360 / 1 Ltr) and seasoned with Himalayan Pink Salt.",
    "excerpt": "Golden, aromatic Nepali Aloo Dum tempered with fenugreek seeds in NaturesMud Pure & Natural Yellow Mustard Oil and Himalayan Pink Salt.",
    "image": "/images/recipes/coconut-oil-jasmine-bowl.jpg",
    "category": "Savory & Bowls",
    "prepTime": 10,
    "cookTime": 15,
    "servings": 4,
    "difficulty": "Easy",
    "calories": "215 kcal",
    "ingredients": [
      "500g boiled baby potatoes (peeled and halved)",
      "2 tbsp NaturesMud Pure & Natural Yellow Mustard Oil (Rs. 360 / 1 Ltr)",
      "1/2 tsp fenugreek seeds (methi) & 1/2 tsp cumin seeds",
      "1 tsp ginger-garlic paste & 2 pureed tomatoes",
      "1/2 tsp turmeric, 1 tsp cumin-coriander powder & 1/2 tsp chili powder",
      "1 tsp NaturesMud Himalayan Pink Salt (Rs. 250 / 200 GM)",
      "1/4 tsp NaturesMud Pure Himalayan Black Salt (Bire Noon) (Rs. 220 / 200 GM)"
    ],
    "instructions": [
      "Heat NaturesMud Pure & Natural Yellow Mustard Oil in a heavy pan until lightly shimmering.",
      "Temper fenugreek and cumin seeds, then pan-sear the boiled potatoes for 4 minutes until golden on the edges.",
      "Add ginger-garlic paste, turmeric, cumin-coriander powder, and tomato puree; cook for 5 minutes until oil separates.",
      "Season with Himalayan Pink Salt and a finishing pinch of Bire Noon, garnish with fresh coriander, and serve hot with chiura or roti."
    ],
    "tags": [
      "nepali aloo dum",
      "yellow mustard oil recipe",
      "tori ko tel cooking",
      "savory nepal"
    ],
    "featured": false,
    "productSlugs": [
      "virgin-coconut-oil-500ml",
      "himalayan-pink-salt",
      "pure-himalayan-black-salt-bire-noon"
    ]
  },
  {
    "id": "r-black-salt-fruit-chaat",
    "slug": "himalayan-seasonal-fruit-chaat-dates-bire-noon",
    "title": "Himalayan Seasonal Fruit Chaat with Dates Powder & Bire Noon",
    "metaTitle": "Fruit Chaat Recipe With Bire Noon & Dates | NaturesMud",
    "metaDescription": "5-minute tangy Himalayan fruit chaat tossed with NaturesMud Pure Himalayan Black Salt (Bire Noon), Dates Powder, Dried Cranberries, and Dehydrated Papaya.",
    "excerpt": "Sweet, tangy, and savory fruit bowl featuring fresh seasonal fruits, Dried Cranberries, Dehydrated Papaya, Dates Powder, and pungent Bire Noon.",
    "image": "/products/black-salt.jpg",
    "category": "Healthy Snack",
    "prepTime": 5,
    "cookTime": 0,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "150 kcal",
    "ingredients": [
      "1 cup diced fresh apple, banana, and pomegranate",
      "2 tbsp NaturesMud Dried Cranberries (Rs. 415 / 150 GM)",
      "2 tbsp NaturesMud Dehydrated Sweet Papaya (diced, Rs. 450 / 80 GM)",
      "1/2 tsp NaturesMud Pure Himalayan Black Salt (Bire Noon) (Rs. 220 / 200 GM)",
      "1 tsp NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "1 tbsp fresh lime juice & 1/4 tsp roasted cumin powder"
    ],
    "instructions": [
      "In a serving bowl, combine diced fresh fruits with NaturesMud Dried Cranberries and Dehydrated Sweet Papaya.",
      "Sprinkle with Pure Himalayan Black Salt (Bire Noon), Dates Powder, roasted cumin, and fresh lime juice.",
      "Toss gently and serve immediately as a refreshing afternoon snack."
    ],
    "tags": [
      "fruit chaat recipe",
      "bire noon recipes",
      "black salt nepal",
      "healthy snack"
    ],
    "featured": false,
    "productSlugs": [
      "pure-himalayan-black-salt-bire-noon",
      "dates-powder",
      "dried-cranberries",
      "dehydrated-papaya"
    ]
  }
,
  {
    "id": "r-banana-powder-weaning-lito",
    "slug": "banana-powder-baby-weaning-lito-6-months-recipe",
    "title": "2-Minute Banana Powder Weaning Lito (6+ Months)",
    "metaTitle": "2-Minute Banana Powder Baby Lito Recipe (6M+) | NaturesMud Nepal",
    "metaDescription": "Quick, lump-free Nepali baby weaning lito using 100% Pure Banana Powder and warm water or breastmilk. 0% added sugar.",
    "excerpt": "A gentle, easily digestible 2-minute infant porridge made with pure single-ingredient Banana Powder for babies starting solids at 6 months in Nepal.",
    "image": "/products/banana-powder.jpg",
    "category": "Baby Food",
    "prepTime": 2,
    "cookTime": 1,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "55 kcal",
    "ingredients": [
      "1 tbsp Nature's Mud 100% Pure Banana Powder (Rs. 650 / 100 GM)",
      "3-4 tbsp lukewarm boiled drinking water or expressed breastmilk"
    ],
    "instructions": [
      "In a clean sterilized baby bowl, add 1 tablespoon of Banana Powder.",
      "Gradually add warm water or breastmilk while whisking with a clean fork until velvety smooth.",
      "Check temperature on your inner wrist and feed warm with a soft spoon."
    ],
    "tags": [
      "baby food recipe nepal",
      "banana powder for baby",
      "lito for 6 month baby nepal",
      "weaning foods nepal"
    ],
    "featured": true,
    "productSlugs": [
      "banana-powder"
    ]
  },
  {
    "id": "r-makhana-baby-powder-lito",
    "slug": "roasted-makhana-powder-baby-porridge-lito-recipe",
    "title": "Traditional Himalayan Roasted Makhana Lito (6+ Months)",
    "metaTitle": "Makhana Lito for Babies (6+ Months) Recipe | NaturesMud Nepal",
    "metaDescription": "Traditional calcium-rich Phool Makhana porridge for infants in Nepal. Gentle on stomachs, hypoallergenic and pure.",
    "excerpt": "Light, calcium-dense infant weaning porridge made with roasted and powdered Nature's Mud Makhana (Fox Nuts) for healthy bone and tooth development.",
    "image": "/images/recipes/makhana-spiced-crunch-bowl.jpg",
    "category": "Baby Food",
    "prepTime": 3,
    "cookTime": 5,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "85 kcal",
    "ingredients": [
      "2 tbsp ground Nature's Mud Makhana Powder (dry roasted & milled to flour)",
      "1/2 cup clean filtered water",
      "1/4 tsp Nature's Mud Dates Powder (optional natural sweetener for 8M+)"
    ],
    "instructions": [
      "Lightly roast Nature's Mud Makhana in a dry pan until crisp, then grind to fine powder in a clean grinder.",
      "In a small saucepan, bring water to a gentle simmer and whisk in 2 tablespoons of Makhana powder.",
      "Cook on low flame for 4 minutes while stirring continuously until thick and glossy.",
      "For babies 8M+, stir in 1/4 teaspoon Dates Powder. Cool to wrist temperature before serving."
    ],
    "tags": [
      "makhana for baby nepal",
      "makhana lito recipe",
      "baby food in nepal",
      "phool makhana porridge"
    ],
    "featured": true,
    "productSlugs": [
      "makhana-fox-nuts",
      "dates-powder"
    ]
  },
  {
    "id": "r-avocado-breastmilk-puree",
    "slug": "instant-avocado-powder-breastmilk-puree-recipe",
    "title": "Instant Brain-Building Avocado Puree (6+ Months)",
    "metaTitle": "Instant Avocado Puree for Babies (6M+) | NaturesMud Nepal",
    "metaDescription": "Rapid brain development infant puree using Freeze-Dried Avocado Powder and breastmilk or warm water in Nepal.",
    "excerpt": "Provides healthy monounsaturated oleic plant fats and folate for infant cognitive development during stage-1 complementary feeding.",
    "image": "/products/freeze-dried-avocado-powder.jpg",
    "category": "Baby Food",
    "prepTime": 2,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "60 kcal",
    "ingredients": [
      "1 tsp Nature's Mud Freeze Dried Avocado Powder (Rs. 990 / 100 GM)",
      "2-3 tsp expressed breastmilk or lukewarm boiled water"
    ],
    "instructions": [
      "Place 1 teaspoon of Avocado Powder into baby's feeding bowl.",
      "Whisk in warm breastmilk or water until rich and creamy.",
      "Feed freshly made to deliver delicate healthy fats."
    ],
    "tags": [
      "avocado for baby nepal",
      "baby weaning purees",
      "6 month baby food nepal"
    ],
    "featured": true,
    "productSlugs": [
      "freeze-dried-avocado-powder"
    ]
  },
  {
    "id": "r-badam-powder-lito-booster",
    "slug": "soaked-almond-powder-baby-lito-booster-recipe",
    "title": "Himalayan Badam (Almond) Powder Lito Booster (8–10+ Months)",
    "metaTitle": "Almond Powder for Baby Lito (8–10M) Recipe | NaturesMud Nepal",
    "metaDescription": "Safe way to introduce almonds to babies in Nepal: soaked, peeled, and finely pulverized badam powder stirred into warm lito.",
    "excerpt": "Nutrient-dense badam lito enrichment providing vitamin E and healthy fats without choking risks for infants 8–10 months and older.",
    "image": "/products/almonds.jpg",
    "category": "Baby Food",
    "prepTime": 10,
    "cookTime": 3,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "95 kcal",
    "ingredients": [
      "2 Nature's Mud Raw Almonds (soaked overnight in clean water and peeled)",
      "1 bowl warm rice, ragi, or suji lito",
      "1/2 tsp Nature's Mud Dates Powder (Rs. 400 / 100 GM)"
    ],
    "instructions": [
      "Peel the brown skin off soaked almonds and grind with 2 tbsp warm water into a silky, microscopic paste.",
      "Stir 1 teaspoon of this almond paste into warm cooked baby lito.",
      "Add 1/2 tsp Dates Powder for mild natural sweetness. Serve lukewarm."
    ],
    "tags": [
      "badam for baby nepal",
      "almonds for baby food",
      "dry fruits for babies in nepal",
      "how to feed almonds to baby"
    ],
    "featured": true,
    "productSlugs": [
      "raw-himalayan-almonds",
      "dates-powder"
    ]
  },
  {
    "id": "r-stewed-prune-puree-digestion",
    "slug": "warm-stewed-prune-puree-recipe-nepal",
    "title": "Warm Stewed Prune Puree for Digestion & Constipation Relief",
    "metaTitle": "Warm Stewed Prune Puree Recipe Nepal | NaturesMud",
    "metaDescription": "Easy homemade prune puree recipe using Nature's Mud Dried Prunes for babies, toddlers, and adults. Natural gentle constipation relief in Nepal.",
    "excerpt": "A soothing, fiber-rich stewed prune puree packed with natural sorbitol and potassium to support gut motility and relieve constipation naturally.",
    "image": "/products/dried-prunes.jpg",
    "category": "Baby Food",
    "prepTime": 5,
    "cookTime": 10,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "90 kcal",
    "ingredients": [
      "5 Nature's Mud Premium Dried Prunes (Rs. 495 / 100 GM)",
      "1/2 cup warm water",
      "1 pinch Nature's Mud Sweet Potato Powder or Dates Powder (optional)"
    ],
    "instructions": [
      "In a small saucepan, bring water and dried prunes to a gentle simmer for 8 minutes until soft and plump.",
      "Remove from heat and allow to cool slightly.",
      "Transfer to a blender along with the cooking liquid and blend into a glossy, velvety puree.",
      "Serve warm: 1-2 teaspoons for infants (8M+) or enjoy as a delicious digestive fruit spread for adults."
    ],
    "tags": [
      "prune puree recipe",
      "constipation relief food nepal",
      "baby food recipe nepal",
      "dried prunes nepal"
    ],
    "featured": true,
    "productSlugs": [
      "dried-prunes"
    ]
  },
  {
    "id": "r-morning-amla-immunity-elixir",
    "slug": "morning-amla-powder-immunity-drink-recipe-nepal",
    "title": "Morning Amla & Honey Immunity Elixir (Himalayan Vitamin C Detox)",
    "metaTitle": "Morning Amla Powder Drink Recipe Nepal | NaturesMud",
    "metaDescription": "Energizing morning Ayurvedic immunity drink using Nature's Mud Pure Amla Powder, warm water, and raw honey in Nepal. Supports glowing skin & digestion.",
    "excerpt": "Recharge your immune defenses with nature's richest source of bioactive Vitamin C. A simple 2-minute daily morning drink for skin radiance and gut health.",
    "image": "/products/amla-powder.jpg",
    "category": "Smoothies & Drinks",
    "prepTime": 2,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "35 kcal",
    "ingredients": [
      "1/2 tsp Nature's Mud Premium Amla Powder (Rs. 495 / 100 GM)",
      "1 glass lukewarm water (not boiling)",
      "1 tsp raw honey (for adults and children over 12 months)",
      "1 pinch Nature's Mud Himalayan Pink Salt or Black Salt (optional)"
    ],
    "instructions": [
      "In a glass of lukewarm water, add 1/2 teaspoon of Nature's Mud Amla Powder.",
      "Stir briskly until the fine green powder is completely dissolved.",
      "Stir in 1 teaspoon of raw honey and a tiny pinch of Himalayan Pink Salt for mineral balance.",
      "Drink first thing in the morning on an empty stomach for optimal Vitamin C and antioxidant absorption."
    ],
    "tags": [
      "amla drink recipe",
      "vitamin c drink nepal",
      "ayurvedic immunity drink",
      "amla powder uses"
    ],
    "featured": true,
    "productSlugs": [
      "amla-powder",
      "himalayan-pink-salt"
    ]
  },
  {
    "id": "r-abc-pre-workout-gym-elixir",
    "slug": "abc-powder-pre-workout-nitric-oxide-gym-elixir-nepal",
    "title": "ABC Powder Pre-Workout Nitric Oxide Gym Elixir (Apple Beetroot Carrot)",
    "metaTitle": "ABC Powder Pre-Workout Gym Elixir Recipe Nepal | NaturesMud",
    "metaDescription": "Mix a 30-second caffeine-free pre-workout gym drink with NaturesMud ABC Powder (Rs. 795), lemon, and Himalayan Pink Salt for nitric oxide stamina in Nepal.",
    "excerpt": "Ditch synthetic pre-workouts. This 30-second cold ruby ABC shaker fuels muscular endurance and vascular blood flow with natural beetroot dietary nitrates.",
    "image": "/images/recipes/abc-powder-elixir-editorial.jpg",
    "category": "Fitness & Gym",
    "prepTime": 2,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "55 kcal",
    "ingredients": [
      "1 tbsp NaturesMud ABC Powder (Rs. 795 / 90 GM)",
      "300 ml chilled mountain or filtered water",
      "1/4 tsp NaturesMud Himalayan Pink Salt",
      "1 tbsp fresh kagati (lemon) juice",
      "1/2 tsp NaturesMud Chia Seeds (optional, pre-soaked)"
    ],
    "instructions": [
      "Add 1 tablespoon of NaturesMud ABC Powder and Himalayan Pink Salt into a gym shaker bottle.",
      "Pour in chilled water, squeeze fresh lemon juice, and shake vigorously for 15 seconds until deep ruby-crimson.",
      "Optional: stir in pre-soaked chia seeds for sustained electrolyte hydration.",
      "Drink 35–45 minutes before weight training, running, or evening gym sessions in Kathmandu or Pokhara."
    ],
    "tags": [
      "abc powder gym pre-workout",
      "apple beetroot carrot stamina drink nepal",
      "nitric oxide pre workout nepal",
      "abc powder benefits"
    ],
    "featured": true,
    "productSlugs": [
      "abc-powder",
      "himalayan-pink-salt",
      "chia-seeds"
    ]
  },
  {
    "id": "r-abc-mothers-glow-smoothie",
    "slug": "abc-powder-mothers-pregnancy-postpartum-glow-smoothie",
    "title": "Mothers & Expectant Moms ABC Radiance & Micronutrient Smoothie",
    "metaTitle": "ABC Powder Smoothie for Mothers & Postpartum Care | NaturesMud",
    "metaDescription": "Gentle, caffeine-free whole-food Apple Beetroot Carrot smoothie with Dates Powder and Raw Almonds tailored for Nepali mothers and skin glow.",
    "excerpt": "A velvety whole-food ruby shake combining Apple, Beetroot, Carrot polyphenols with soaked almonds and creamy curd for busy moms and expectant mothers.",
    "image": "/images/recipes/beetroot-smoothie-bowl.jpg",
    "category": "Mother Care",
    "prepTime": 4,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "210 kcal",
    "ingredients": [
      "1 tsp NaturesMud ABC Powder (Rs. 795 / 90 GM)",
      "1/2 cup fresh homemade dahi (curd) or warm/cool milk",
      "5 soaked & peeled NaturesMud Raw Himalayan Almonds",
      "1 tsp NaturesMud Dates Powder for zero-sugar natural sweetness",
      "1 ripe Nepali banana or half fresh apple"
    ],
    "instructions": [
      "Combine curd (or milk), soaked almonds, ripe banana, ABC Powder, and Dates Powder in a blender.",
      "Blend for 30 seconds until smooth and rosy crimson.",
      "Pour into a chilled glass and sip as a mid-morning or afternoon restorative tonic (consult your gynecologist regarding specific pregnancy trimester diet plans)."
    ],
    "tags": [
      "abc powder for mothers",
      "pregnancy glow smoothie nepal",
      "postpartum nutrition nepal",
      "apple beetroot carrot drink"
    ],
    "featured": true,
    "productSlugs": [
      "abc-powder",
      "dates-powder",
      "raw-himalayan-almonds"
    ]
  },
  {
    "id": "r-abc-kids-pink-milkshake",
    "slug": "abc-powder-kids-pink-milk-banana-protein-shake",
    "title": "Kids No-Sugar Ruby Pink ABC & Banana Breakfast Milkshake",
    "metaTitle": "Kids Healthy Pink ABC Milkshake Recipe | NaturesMud Nepal",
    "metaDescription": "Turn morning milk into a naturally pink Apple-Beetroot-Carrot banana shake kids love with 0% white sugar and 0% artificial chocolate syrups.",
    "excerpt": "Picky eaters refuse vegetables but finish every drop when warm or chilled milk turns natural unicorn ruby-pink with ABC Powder and Banana Powder.",
    "image": "/products/abc-powder.jpg",
    "category": "Kids & Tiffin",
    "prepTime": 3,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "165 kcal",
    "ingredients": [
      "1/2 tsp NaturesMud ABC Powder (Rs. 795 / 90 GM)",
      "1 tsp NaturesMud Pure Banana Powder",
      "200 ml warm or chilled dairy/oat milk",
      "1/2 tsp NaturesMud Dates Powder (optional)"
    ],
    "instructions": [
      "Warm milk gently or use chilled milk for a summer school-morning shake.",
      "Whisk or froth in 1/2 teaspoon ABC Powder, Banana Powder, and Dates Powder until rosy pink and bubbly.",
      "Serve alongside roti roll or crunchy kiwi chips for a complete balanced kids breakfast."
    ],
    "tags": [
      "kids healthy milkshake nepal",
      "abc powder for kids",
      "no sugar chocolate milk alternative",
      "healthy tiffin nepal"
    ],
    "featured": true,
    "productSlugs": [
      "abc-powder",
      "banana-powder",
      "dates-powder"
    ]
  },
  {
    "id": "r-abc-morning-radiance-shot",
    "slug": "abc-powder-morning-radiance-lemon-shot-recipe",
    "title": "30-Second ABC Morning Radiance & Amla Skin-Glow Shot",
    "metaTitle": "30-Second ABC & Amla Morning Skin Glow Elixir | NaturesMud",
    "metaDescription": "Instant no-juicer morning radiance drink combining ABC Powder (Apple Beetroot Carrot) with Vitamin C-rich Amla Powder and lukewarm water.",
    "excerpt": "Skip messy juicing blades. Pair NaturesMud ABC Powder with natural Vitamin C from Amla for skin radiance, collagen support, and morning alertness.",
    "image": "/images/blog/himalayan-beetroot-nitric-oxide-stamina.jpg",
    "category": "Smoothies & Drinks",
    "prepTime": 1,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "28 kcal",
    "ingredients": [
      "1 tsp NaturesMud ABC Powder (Rs. 795 / 90 GM)",
      "1/4 tsp NaturesMud Pure Amla Powder",
      "200 ml lukewarm water",
      "1/2 tsp lemon juice"
    ],
    "instructions": [
      "Measure ABC Powder and a touch of Amla Powder into an empty morning glass.",
      "Add lukewarm water slowly while stirring briskly until dispersed.",
      "Squeeze lemon juice, stir once more, and sip slowly—swirling the last sip so zero whole plant fiber goes to waste."
    ],
    "tags": [
      "abc glow shot",
      "skin glow drink nepal",
      "abc powder morning recipe",
      "amla abc drink"
    ],
    "featured": true,
    "productSlugs": [
      "abc-powder",
      "amla-powder"
    ]
  },
  {
    "id": "r-pumpkin-baby-golden-jaulo",
    "slug": "pumpkin-powder-6-month-baby-golden-jaulo-lito-nepal",
    "title": "6+ Month Baby Velvety Golden Pumpkin Rice Jaulo & Lito",
    "metaTitle": "6 Month Baby Pumpkin Powder Jaulo & Lito Recipe Nepal | NaturesMud",
    "metaDescription": "Quick 5-minute Stage 1 weaning recipe with NaturesMud Pumpkin Powder (Rs. 450) — single-ingredient beta-carotene nutrition for Nepali babies 6M+.",
    "excerpt": "Traditional Nepali first-solids jaulo upgraded effortlessly with soothing ripe golden Pharsi (pumpkin) flour—zero added salt, zero sugar, zero peeling mess.",
    "image": "/products/posters/pumpkin-powder-baby-kitchen-2k.jpg",
    "category": "Baby Food",
    "prepTime": 2,
    "cookTime": 5,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "85 kcal",
    "ingredients": [
      "1 tsp NaturesMud Pumpkin Powder (Rs. 450 / 100 GM)",
      "3 tbsp ultra-soft mashed rice & yellow moong dal jaulo",
      "1/4 tsp pure homemade cow ghee",
      "Warm water or lukewarm breastmilk/formula as needed for smooth flow"
    ],
    "instructions": [
      "Simmer well-washed rice and moong dal until completely mushy and soft, then mash finely.",
      "Turn off the stove and whisk in 1 teaspoon of NaturesMud Pumpkin Powder until vibrant orange-gold with zero lumps.",
      "Fold in a touch of ghee and adjust consistency with warm water so it coats a baby spoon smoothly (introduce from 6 months, as advised by your pediatrician)."
    ],
    "tags": [
      "6 month baby food nepal",
      "pumpkin powder baby lito",
      "pharsi jaulo baby recipe",
      "weaning food nepal"
    ],
    "featured": true,
    "productSlugs": [
      "pumpkin-powder",
      "carrot-powder"
    ]
  },
  {
    "id": "r-pumpkin-mothers-creamy-soup",
    "slug": "pumpkin-powder-mothers-postpartum-creamy-soup-nepal",
    "title": "Warm Postpartum Mothers Velvety Roasted-Style Pumpkin Soup",
    "metaTitle": "Postpartum & Mothers Creamy Pumpkin Powder Soup Recipe | NaturesMud",
    "metaDescription": "Wholesome 5-minute warming golden pumpkin ginger soup using NaturesMud Pumpkin Powder (Rs. 450), Himalayan Pink Salt, and toasted seeds for Nepali moms.",
    "excerpt": "Gentle warmth, hydration, and beta-carotene in a 5-minute steaming mug crafted especially for pregnant and postpartum mothers and cold Kathmandu evenings.",
    "image": "/images/recipes/mixing-sweet-potato-powder.jpg",
    "category": "Mother Care",
    "prepTime": 2,
    "cookTime": 5,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "140 kcal",
    "ingredients": [
      "2 tbsp NaturesMud Pumpkin Powder (Rs. 450 / 100 GM)",
      "1 tsp NaturesMud Virgin Coconut Oil or homemade ghee",
      "2 cloves minced garlic & 1/2 tsp grated fresh ginger",
      "2 cups hot vegetable broth or plain water",
      "1/4 tsp NaturesMud Himalayan Pink Salt & cracked black pepper",
      "1 tbsp NaturesMud Pumpkin Seeds (toasted topping)"
    ],
    "instructions": [
      "Warm ghee or Virgin Coconut Oil in a saucepan and saute garlic and ginger for 45 seconds until fragrant.",
      "Lower heat, stir in 2 tablespoons of Pumpkin Powder briefly, then whisk in warm water/broth gradually to avoid lumps.",
      "Simmer 3 minutes until naturally thick and restaurant-velvety; season with Himalayan Pink Salt and black pepper.",
      "Pour into warm bowls and crown with roasted crunchy Pumpkin Seeds for extra zinc and healthy fats."
    ],
    "tags": [
      "postpartum soup recipe nepal",
      "pumpkin soup mothers",
      "instant healthy soup nepal",
      "pharsi soup"
    ],
    "featured": true,
    "productSlugs": [
      "pumpkin-powder",
      "himalayan-pink-salt",
      "pumpkin-seeds",
      "virgin-coconut-oil-180ml"
    ]
  },
  {
    "id": "r-pumpkin-kids-fluffy-pancakes",
    "slug": "pumpkin-powder-kids-fluffy-tiffin-pancakes-nepal",
    "title": "Kids Golden Pharsi (Pumpkin) & Dates No-Sugar Tiffin Pancakes",
    "metaTitle": "Kids Pumpkin Pancakes No White Sugar Recipe Nepal | NaturesMud",
    "metaDescription": "Fluffy naturally golden pancakes made with NaturesMud Pumpkin Powder (Rs. 450), whole-wheat flour, and Dates Powder—packed fresh for Nepal school tiffins.",
    "excerpt": "Kids gobble up whole pumpkin nutrition disguised inside pillowy golden Sunday pancakes sweetened purely with unrefined dates.",
    "image": "/images/recipes/sweet-potato-stirred-smoothie.jpg",
    "category": "Kids & Tiffin",
    "prepTime": 5,
    "cookTime": 8,
    "servings": 6,
    "difficulty": "Easy",
    "calories": "195 kcal",
    "ingredients": [
      "2 tbsp NaturesMud Pumpkin Powder (Rs. 450 / 100 GM)",
      "1 cup whole-wheat atta or ground oat flour",
      "1.5 tbsp NaturesMud Dates Powder",
      "1 tsp NaturesMud Virgin Coconut Oil (for brushing pan)",
      "3/4 cup warm milk or buttermilk, plus 1 pinch cinnamon & baking powder"
    ],
    "instructions": [
      "Whisk whole-wheat flour, Pumpkin Powder, Dates Powder, baking powder, and cinnamon in a mixing bowl.",
      "Stir in milk gradually until a smooth, bright golden pourable batter forms.",
      "Lightly grease a tawa with Virgin Coconut Oil and cook silver-dollar pancakes 90 seconds per side until fluffy.",
      "Pack in school tiffin boxes with soaked or crispy Kiwi Chips and roasted almonds on the side."
    ],
    "tags": [
      "kids tiffin pancakes nepal",
      "pumpkin pancakes baby toddlers",
      "pharsi paratha recipe",
      "healthy school tiffin"
    ],
    "featured": true,
    "productSlugs": [
      "pumpkin-powder",
      "dates-powder",
      "virgin-coconut-oil-180ml"
    ]
  },
  {
    "id": "r-pumpkin-gym-recovery-oats",
    "slug": "pumpkin-powder-gym-recovery-spiced-protein-oats",
    "title": "Post-Workout Spiced Pumpkin, Chia & Seed-Crunch Recovery Oats",
    "metaTitle": "Post-Workout Pumpkin & Seed Oats Recipe Nepal | NaturesMud",
    "metaDescription": "Warm mineral-rich gym recovery oats blending NaturesMud Pumpkin Powder (Rs. 450), Pumpkin Seeds, Chia Seeds, and Roasted Almonds.",
    "excerpt": "Low-fat complex carbs and pro-vitamin A meet high-zinc green pepitas and soaked chia seeds for muscle glycogen replenishment without sugar crashes.",
    "image": "/images/recipes/oatmeal-bowl-daily-routine.jpg",
    "category": "Fitness & Gym",
    "prepTime": 3,
    "cookTime": 6,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "345 kcal",
    "ingredients": [
      "1.5 tbsp NaturesMud Pumpkin Powder (Rs. 450 / 100 GM)",
      "1/2 cup rolled oats & 1 cup milk or soy milk",
      "1 tbsp NaturesMud Pumpkin Seeds & 1 tsp NaturesMud Chia Seeds",
      "1 tbsp NaturesMud Dates Powder or sliced banana",
      "Pinch cinnamon & nutmeg"
    ],
    "instructions": [
      "Simmer rolled oats and chia seeds in milk over medium heat for 4–5 minutes until creamy.",
      "Whisk in 1.5 tablespoons Pumpkin Powder, Dates Powder, and cinnamon during the final minute.",
      "Transfer to a breakfast bowl and crown with crunchy green Pumpkin Seeds (zinc/magnesium) for post-gym recovery."
    ],
    "tags": [
      "gym recovery oats nepal",
      "pumpkin oatmeal bodybuilding",
      "post workout clean meal kathmandu",
      "pumpkin seeds protein"
    ],
    "featured": true,
    "productSlugs": [
      "pumpkin-powder",
      "pumpkin-seeds",
      "chia-seeds",
      "dates-powder"
    ]
  },
  {
    "id": "r-kiwi-chips-kids-tiffin-parfait",
    "slug": "kiwi-chips-kids-crunchy-school-tiffin-parfait-nepal",
    "title": "Kids 0%-Sugar Kiwi Chips & Almond Crunch Dahi Tiffin Jar",
    "metaTitle": "Kids Kiwi Chips & Yogurt Tiffin Parfait Recipe Nepal | NaturesMud",
    "metaDescription": "Colorful, tangy 3-minute school tiffin layered with NaturesMud Kiwi Chips (Rs. 550), Creamy Dahi, Dates Powder, and almonds—zero fried chips or candy.",
    "excerpt": "Swap oily potato chips and sugar-coated gummies for golden-tangy dehydrated Ilam kiwi rings layered over sweet creamy curd (for kids 4+ yrs crisp, or soaked smooth 12M+).",
    "image": "/images/recipes/kiwi-chips-tiffin-crunch.jpg",
    "category": "Kids & Tiffin",
    "prepTime": 4,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "225 kcal",
    "ingredients": [
      "4–5 crisp slices NaturesMud Kiwi Chips (Rs. 550 / 100 GM)",
      "1/2 cup thick drained homemade curd (dahi) or Greek yogurt",
      "1 tsp NaturesMud Dates Powder",
      "1 tbsp chopped NaturesMud Raw or Roasted Almonds (4+ yrs; or crushed smooth)",
      "2 tbsp puffed makhana (fox nuts)"
    ],
    "instructions": [
      "Whisk thick dahi with 1 teaspoon Dates Powder in a wide jar.",
      "For older kids (4+ years): Pack Kiwi Chips and Roasted Almonds/Makhana in the dry lid compartment so they stay crisp until tiffin break.",
      "SAFETY FOR TODDLERS UNDER 4 YEARS: Soak Kiwi Chips in 2 tbsp warm water for 15 minutes and mash smooth into the yogurt instead of serving dry crunchy slices."
    ],
    "tags": [
      "kiwi chips kids tiffin",
      "healthy kids snack nepal",
      "dehydrated kiwi yogurt parfait",
      "no sugar snacks kathmandu"
    ],
    "featured": true,
    "productSlugs": [
      "kiwi-chips",
      "dates-powder",
      "makhana-fox-nuts",
      "raw-himalayan-almonds"
    ]
  },
  {
    "id": "r-kiwi-mothers-trail-mix",
    "slug": "kiwi-chips-pregnant-mothers-tangy-vitamin-c-trail-mix",
    "title": "Expectant Mothers Tangy Kiwi, Cranberry & Seed Vitamin-C Trail Mix",
    "metaTitle": "Kiwi Chips Mothers Vitamin C & Iron-Pairing Snack | NaturesMud",
    "metaDescription": "Naturally tart-sweet pouch mix combining Vitamin C-rich Kiwi Chips (Rs. 550), Dried Cranberries, Walnut Kernels, and Pumpkin Seeds for mothers in Nepal.",
    "excerpt": "Beat pregnancy and nursing-mom afternoon fatigue & nausea cravings with tangy zero-sugar Vitamin C kiwi rings paired with plant omega walnuts and zinc seeds.",
    "image": "/products/kiwi-chips.jpg",
    "category": "Mother Care",
    "prepTime": 3,
    "cookTime": 0,
    "servings": 4,
    "difficulty": "Easy",
    "calories": "175 kcal",
    "ingredients": [
      "1/2 pouch (50g) NaturesMud Kiwi Chips (Rs. 550 / 100 GM)",
      "1/4 cup NaturesMud Dried Cranberries",
      "1/4 cup NaturesMud Green Pumpkin Seeds",
      "6–8 halves NaturesMud Walnut Kernels",
      "1/4 cup crunchy NaturesMud Roasted Makhana"
    ],
    "instructions": [
      "Chop crisp Kiwi Chips into bite-sized ribbons or keep as whole rings.",
      "Toss cleanly in an airtight glass jar with Dried Cranberries, Walnut Kernels, Pumpkin Seeds, and Makhana.",
      "Enjoy one 30g handful mid-afternoon alongside warm herbal tea or soaked dates for clean natural Vitamin C + omega balance."
    ],
    "tags": [
      "pregnancy craving tangy healthy snack nepal",
      "mothers vitamin c trail mix",
      "kiwi chips pregnancy snack",
      "healthy dry fruits for mothers"
    ],
    "featured": true,
    "productSlugs": [
      "kiwi-chips",
      "dried-cranberries",
      "walnut-kernels",
      "pumpkin-seeds"
    ]
  },
  {
    "id": "r-kiwi-gym-cardio-bowl",
    "slug": "kiwi-chips-gym-pre-workout-cardio-fuel-curd-bowl",
    "title": "Pre-Cardio Kiwi Chips, Chia & Protein Curd Energy Bowl",
    "metaTitle": "Gym Pre-Cardio Kiwi Chips & Chia Yogurt Bowl | NaturesMud Nepal",
    "metaDescription": "Light, fast-digesting 3-minute pre-run/pre-gym bowl with tangy Kiwi Chips (Rs. 550), hydrated Chia Seeds, and protein curd—zero heaviness.",
    "excerpt": "Naturally rich in fast fruit carbs, potassium, and actinidin enzyme to settle stomach heaviness before morning runs, cycling, or HIIT sessions.",
    "image": "/images/recipes/cranberries-yogurt-splash.jpg",
    "category": "Fitness & Gym",
    "prepTime": 5,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "215 kcal",
    "ingredients": [
      "5–6 slices NaturesMud Kiwi Chips (Rs. 550 / 100 GM)",
      "150g low-fat Greek yogurt or thick Nepali dahi",
      "1 tbsp pre-soaked NaturesMud Chia Seeds",
      "1 tbsp NaturesMud Dehydrated Coconut Chips",
      "1/2 tsp NaturesMud Black Salt (Bire Noon) optional for electrolytes"
    ],
    "instructions": [
      "Swirl soaked Chia Seeds through thick cold dahi/yogurt in a shallow bowl.",
      "Top with torn Kiwi Chips slices and crisp Coconut Chips for balanced Vitamin C + clean MCT energy.",
      "Eat 30–40 minutes prior to cardio or pack the dry toppings separately in a gym container."
    ],
    "tags": [
      "pre cardio healthy snack nepal",
      "kiwi chips gym",
      "light pre workout yogurt bowl",
      "dehydrated kiwi protein bowl"
    ],
    "featured": true,
    "productSlugs": [
      "kiwi-chips",
      "chia-seeds",
      "dehydrated-coconut-chips"
    ]
  },
  {
    "id": "r-kiwi-digestive-detox-pitcher",
    "slug": "kiwi-chips-actinidin-digestive-herbal-detox-water",
    "title": "Tangy Kiwi, Black Salt & Mint Digestive Infused Pitcher",
    "metaTitle": "Kiwi Chips & Bire Noon Digestive Detox Water Recipe | NaturesMud",
    "metaDescription": "Swap sugary canned sodas for zero-sugar dehydrated Kiwi Chips + Bire Noon mint infused water—refreshing Nepal office & summer digestive refresher.",
    "excerpt": "Infuse cool mountain water with sunlit Ilam kiwi rings, fresh pudina leaves, and a pinch of digestive Himalayan Black Salt for a tangy fizz-free cooler.",
    "image": "/products/posters/kiwi-chips-mountain-snack-2k.jpg",
    "category": "Healthy Snack",
    "prepTime": 10,
    "cookTime": 0,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "45 kcal",
    "ingredients": [
      "5 slices NaturesMud Kiwi Chips (Rs. 550 / 100 GM)",
      "600 ml cool filtered water",
      "6 fresh mint (pudina) leaves",
      "1/4 tsp NaturesMud Pure Himalayan Black Salt (Bire Noon)",
      "1 tbsp lemon juice"
    ],
    "instructions": [
      "Drop Kiwi Chips slices, gently crushed mint leaves, and lemon juice into a glass bottle or carafe.",
      "Add chilled water and a tiny pinch of Himalayan Black Salt (Bire Noon), stir well, and chill 15–20 minutes.",
      "Sip throughout your workday, then eat the plump rehydrated kiwi slices at the bottom!"
    ],
    "tags": [
      "digestive detox water nepal",
      "kiwi chips detox drink",
      "sugar free summer drink nepal",
      "bire noon drink"
    ],
    "featured": true,
    "productSlugs": [
      "kiwi-chips",
      "pure-himalayan-black-salt-bire-noon"
    ]
  },
  {
    "id": "r-mix-berries-yogurt-chia-bowl",
    "slug": "dried-mix-berries-yogurt-chia-antioxidant-breakfast-bowl",
    "title": "5-Berry Antioxidant Dahi & Chia Morning Breakfast Bowl",
    "metaTitle": "Dried Mix Berries & Chia Dahi Breakfast Bowl Recipe | NaturesMud",
    "metaDescription": "Wholesome 4-minute morning bowl combining NaturesMud Dried Mix Berries (Rs. 650), soaked Chia Seeds, fresh Nepali dahi, and natural Dates Powder.",
    "excerpt": "Five colorful berries meet omega-rich chia seeds and creamy dahi for a gut-friendly, 0%-white-sugar morning routine ready in 4 minutes.",
    "image": "/images/recipes/dried-mix-berries-parfait-bowl.jpg",
    "category": "Breakfast",
    "prepTime": 4,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "235 kcal",
    "ingredients": [
      "2 tbsp NaturesMud Dried Mix Berries (Rs. 650 / 100 GM)",
      "150g thick homemade Nepali dahi (curd) or Greek yogurt",
      "1 tbsp pre-soaked NaturesMud Chia Seeds",
      "1 tsp NaturesMud Dates Powder",
      "1 tbsp NaturesMud Pumpkin Seeds (for crunch)"
    ],
    "instructions": [
      "Whisk thick cold dahi with Dates Powder and pre-soaked Chia Seeds in a breakfast bowl.",
      "Scatter 2 tablespoons of NaturesMud Dried Mix Berries and crunchy green Pumpkin Seeds across the top.",
      "Enjoy immediately for natural berry sweetness, probiotics, and plant Omega-3 hydration."
    ],
    "tags": [
      "dried mix berries yogurt bowl",
      "antioxidant breakfast nepal",
      "chia berry bowl kathmandu",
      "sugar free dahi oats"
    ],
    "featured": true,
    "productSlugs": [
      "dried-mix-berries",
      "chia-seeds",
      "dates-powder",
      "pumpkin-seeds"
    ]
  },
  {
    "id": "r-mix-berries-mothers-trail-mix",
    "slug": "dried-mix-berries-mothers-iron-vitamin-c-trail-mix",
    "title": "Mothers Iron-Pairing Berry, Walnut & Pumpkin Seed Trail Mix",
    "metaTitle": "Mothers Dried Mix Berries & Seed Trail Mix Recipe | NaturesMud",
    "metaDescription": "Antioxidant afternoon energy jar for expectant and nursing mothers in Nepal combining Dried Mix Berries (Rs. 650), Pumpkin Seeds, Almonds & Makhana.",
    "excerpt": "Tangy Vitamin C berries paired alongside zinc-rich pumpkin seeds and whole almonds for busy mothers needing clean, sustained afternoon nourishment.",
    "image": "/products/dried-mix-berries.jpg",
    "category": "Mother Care",
    "prepTime": 3,
    "cookTime": 0,
    "servings": 4,
    "difficulty": "Easy",
    "calories": "190 kcal",
    "ingredients": [
      "1/2 jar (50g) NaturesMud Dried Mix Berries (Rs. 650 / 100 GM)",
      "1/4 cup NaturesMud Pumpkin Seeds",
      "1/4 cup NaturesMud Raw Himalayan Almonds",
      "1/4 cup roasted NaturesMud Makhana (Fox Nuts)"
    ],
    "instructions": [
      "Combine Dried Mix Berries, raw Pumpkin Seeds, Raw Almonds, and crunchy roasted Makhana in an airtight glass jar.",
      "Shake gently so the tangy strawberries, blueberries, raspberries, blackberries, and cranberries distribute evenly.",
      "Keep on your bedside or work desk for a zero-sugar 30g snack handful between meals."
    ],
    "tags": [
      "mothers healthy trail mix nepal",
      "pregnancy berry nut mix",
      "dried mix berries mothers",
      "sugar free dry fruit mix"
    ],
    "featured": true,
    "productSlugs": [
      "dried-mix-berries",
      "pumpkin-seeds",
      "raw-himalayan-almonds",
      "makhana-fox-nuts"
    ]
  },
  {
    "id": "r-mix-berries-gym-smoothie",
    "slug": "dried-mix-berries-post-workout-gym-protein-smoothie",
    "title": "Post-Workout Berry & Banana Polyphenol Recovery Smoothie",
    "metaTitle": "Post-Workout Dried Mix Berries Smoothie Recipe | NaturesMud Nepal",
    "metaDescription": "Blend a rich antioxidant gym recovery shake using NaturesMud Dried Mix Berries (Rs. 650), Banana Powder, and soaked Raw Almonds in 3 minutes.",
    "excerpt": "Replenish muscle glycogen and fight training oxidative stress with real dehydrated strawberries, blueberries, raspberries & potassium-rich banana.",
    "image": "/images/recipes/sprinkling-cranberries-yogurt.jpg",
    "category": "Fitness & Gym",
    "prepTime": 3,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "245 kcal",
    "ingredients": [
      "2 tbsp NaturesMud Dried Mix Berries (Rs. 650 / 100 GM)",
      "1 tbsp NaturesMud Banana Powder",
      "250 ml chilled milk, soy milk, or curd-water lassi",
      "6 soaked NaturesMud Raw Himalayan Almonds",
      "1/2 tsp NaturesMud Chia Seeds"
    ],
    "instructions": [
      "Soak Dried Mix Berries in 3 tbsp warm water for 3 minutes if using a compact blender so they puree ultra-smooth.",
      "Add milk or yogurt, Banana Powder, soaked almonds, and Chia Seeds to your blender.",
      "Blend 30–40 seconds until velvety deep purple-ruby and drink within 30 minutes after training."
    ],
    "tags": [
      "post workout berry smoothie nepal",
      "gym recovery shake kathmandu",
      "dried mix berries smoothie",
      "antioxidant gym shake"
    ],
    "featured": true,
    "productSlugs": [
      "dried-mix-berries",
      "banana-powder",
      "raw-himalayan-almonds",
      "chia-seeds"
    ]
  },
  {
    "id": "r-mix-berries-kids-pancakes",
    "slug": "dried-mix-berries-kids-oats-pancakes-no-sugar-nepal",
    "title": "Kids No-Sugar Berry Burst Whole-Wheat & Oat Pancakes",
    "metaTitle": "Kids Dried Mix Berries Oats Pancakes Recipe | NaturesMud Nepal",
    "metaDescription": "Fluffy school-tiffin pancakes studded with NaturesMud Dried Mix Berries (Rs. 650) and naturally sweetened with Dates Powder — 0% white sugar.",
    "excerpt": "Soft, naturally colorful berry pancakes made with whole wheat, oats, and Dates Powder so kids enjoy real strawberries & blueberries in every bite.",
    "image": "/images/blog/diabetes-low-gi-berries-avocado-almonds.jpg",
    "category": "Kids & Tiffin",
    "prepTime": 5,
    "cookTime": 8,
    "servings": 6,
    "difficulty": "Easy",
    "calories": "205 kcal",
    "ingredients": [
      "2 tbsp NaturesMud Dried Mix Berries (Rs. 650 / 100 GM, finely chopped for 4+ yrs; soaked & pureed for under-4s)",
      "1 cup whole-wheat atta or ground rolled oats",
      "1.5 tbsp NaturesMud Dates Powder",
      "1 tsp NaturesMud Virgin Coconut Oil (for pan)",
      "3/4 cup warm milk & 1/2 tsp baking powder"
    ],
    "instructions": [
      "Whisk flour, Dates Powder, baking powder, and warm milk into a smooth pancake batter.",
      "Fold in finely chopped Dried Mix Berries (or soak & mash smooth into batter for toddlers 12M–3Y).",
      "Cook silver-dollar pancakes on a Virgin Coconut Oil-brushed tawa 90 seconds per side until golden."
    ],
    "tags": [
      "kids berry pancakes nepal",
      "no sugar school tiffin pancakes",
      "dried mix berries kids recipe",
      "healthy breakfast kathmandu"
    ],
    "featured": true,
    "productSlugs": [
      "dried-mix-berries",
      "dates-powder",
      "virgin-coconut-oil-180ml"
    ]
  },
  {
    "id": "r-dry-figs-anjeer-kesar-milk",
    "slug": "dry-figs-anjeer-kesar-badam-golden-milk-recipe",
    "title": "Warm Saffron Anjeer Kesar-Badam Golden Night Milk (Zero Sugar)",
    "metaTitle": "Dry Figs Anjeer Saffron Milk Recipe Nepal | NaturesMud",
    "metaDescription": "Restorative zero-sugar Ayurvedic golden milk made by soaking NaturesMud Dry Figs Anjeer (Rs. 690 / 200 GM) with almonds, pistachios, cardamom & kesar.",
    "excerpt": "Soaking plump dried Turkish figs turns evening milk into caramel-rich saffron gold packed with dietary fiber, iron, and winter warmth without refined sugar.",
    "image": "/images/recipes/dry-figs-anjeer-saffron-milk.jpg",
    "category": "Nepali Heritage",
    "prepTime": 5,
    "cookTime": 5,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "235 kcal",
    "ingredients": [
      "4 NaturesMud Dry Figs Anjeer (Rs. 690 / 200 GM)",
      "2 cups whole A2 milk or almond/oat milk",
      "2 tbsp slivered NaturesMud Raw Himalayan Almonds (Rs. 750 / 200 GM)",
      "1 tbsp crushed NaturesMud Pistachio Roasted & Salted (Rs. 895 / 200 GM)",
      "4 saffron (kesar) strands & 1/4 tsp ground green cardamom"
    ],
    "instructions": [
      "Slice Dry Figs Anjeer in half and soak in 1/3 cup warm milk for 25 minutes until swollen and soft.",
      "Transfer soaked figs and soaking milk into a blender and pulse 20 seconds into a silky sweet caramel paste.",
      "Warm remaining milk in a small saucepan on low flame with crushed cardamom and saffron strands until aromatic.",
      "Whisk in the golden fig paste until completely creamy, pour into clay cups, and garnish with slivered almonds and crushed pistachios."
    ],
    "tags": [
      "anjeer milk recipe nepal",
      "dry figs saffron milk",
      "winter immunity drink kathmandu",
      "sutkeri golden milk"
    ],
    "featured": true,
    "productSlugs": [
      "dry-figs-anjeer",
      "raw-himalayan-almonds",
      "premium-pistachio-roasted-salted"
    ]
  },
  {
    "id": "r-shilajit-copper-mineral-ritual",
    "slug": "himalayan-shilajit-warm-copper-mineral-ritual-recipe",
    "title": "Pure Himalayan Shilajit Copper-Cup Mineral Hydration Elixir",
    "metaTitle": "How to Drink Pure Himalayan Shilajit Resin Safely Nepal | NaturesMud",
    "metaDescription": "Authentic lukewarm dissolution ritual for NaturesMud Pure Mountain Himalayan Shilajit Resin (Rs. 1,995 / 20 GM) with fulvic minerals in Nepal.",
    "excerpt": "Learn exact lukewarm temperatures (<60°C), clear dissolution purity cues, and mild cardamom/dates pairings for morning Himalayan Shilajit vitality.",
    "image": "/images/recipes/himalayan-shilajit-copper-tonic.jpg",
    "category": "Ayurvedic Ritual",
    "prepTime": 2,
    "cookTime": 1,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "5 kcal",
    "ingredients": [
      "1 pea-sized drop (250–350 mg) NaturesMud Pure Mountain Himalayan Shilajit Resin (Rs. 1,995 / 20 GM)",
      "200 ml lukewarm filtered water or warm milk (under 60°C, never boiling)",
      "Optional: 1/2 tsp NaturesMud Dates Powder (for milder taste)",
      "Optional: tiny pinch cracked black pepper"
    ],
    "instructions": [
      "Scoop a single pea-sized drop (250–350mg) of glossy dark Himalayan Shilajit Resin onto a clean spoon.",
      "Warm filtered water or milk to comfortable lukewarm sipping temperature (45–55°C; never rolling boil).",
      "Lower resin into your copper or ceramic cup and stir steadily 60 seconds until dissolved cleanly with zero grit.",
      "Drink in the morning on a light stomach or 30 minutes prior to active mountain trekking or gym sessions."
    ],
    "tags": [
      "how to take shilajit resin nepal",
      "himalayan shilajit ritual",
      "shilajit warm water",
      "fulvic acid mineral drink"
    ],
    "featured": true,
    "productSlugs": [
      "pure-mountain-himalayan-shilajit-resin",
      "dates-powder"
    ]
  },
  {
    "id": "r-makhana-spiced-chai-crunch",
    "slug": "crispy-turmeric-ghee-spiced-makhana-chai-crunch",
    "title": "Crispy 7-Min Turmeric Ghee & Bire Noon Spiced Makhana",
    "metaTitle": "Crispy Roasted Masala Makhana Recipe Nepal | NaturesMud",
    "metaDescription": "Stop making chewy fox nuts. Use the 7-minute dry-roast snap test with NaturesMud Himalayan Makhana (Rs. 390 / 50 GM), Pink Salt & Bire Noon.",
    "excerpt": "Dry-roast puffed lotus seeds oil-free first until they shatter crisp between fingers, then bloom golden turmeric, curry leaves, and black salt off heat.",
    "image": "/images/recipes/makhana-spiced-crunch-bowl.jpg",
    "category": "Healthy Snack",
    "prepTime": 2,
    "cookTime": 10,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "115 kcal",
    "ingredients": [
      "2 cups (50g Jar) NaturesMud Himalayan Makhana Fox Nuts (Rs. 390 / 50 GM)",
      "1 tsp pure cow ghee or NaturesMud Virgin Coconut Oil (Rs. 650 / 180 ML)",
      "1/4 tsp NaturesMud Pure Himalayan Black Salt (Bire Noon, Rs. 220 / 200 GM)",
      "1/4 tsp turmeric powder & cracked black pepper",
      "6 fresh curry leaves (optional)"
    ],
    "instructions": [
      "Place Makhana in a wide heavy skillet on LOW heat with ZERO oil and dry-toast continuously for 7–8 minutes.",
      "Test crispness: remove 1 seed, let cool 5 seconds, and press—it should shatter loud and crisp, not bend.",
      "Turn flame OFF completely, push seeds to the side, melt 1 tsp Virgin Coconut Oil or ghee with turmeric, black pepper, curry leaves, and Bire Noon.",
      "Toss Makhana cleanly through the warm spiced oil for 60 seconds, then cool spread flat before storing airtight."
    ],
    "tags": [
      "masala makhana recipe nepal",
      "crispy roasted fox nuts",
      "healthy chai snack kathmandu",
      "low calorie snack nepal"
    ],
    "featured": true,
    "productSlugs": [
      "makhana-fox-nuts",
      "pure-himalayan-black-salt-bire-noon",
      "virgin-coconut-oil-180ml"
    ]
  },
  {
    "id": "r-cashew-crema-alfredo-bowl",
    "slug": "silky-vegan-cashew-crema-alfredo-herb-bowl-recipe",
    "title": "60-Second Silky Vegan Cashew Crema Alfredo Pasta & Herb Bowl",
    "metaTitle": "Creamy Cashew Cream Alfredo Recipe Nepal | NaturesMud",
    "metaDescription": "Whip restaurant-velvet dairy-free Alfredo sauce from soaked NaturesMud Premium Cashewnuts (Rs. 750 / 150 GM), lemon, garlic, and Himalayan Pink Salt.",
    "excerpt": "No dairy cream or butter needed—hot-soaked jumbo cashews blitz in 60 seconds into luscious white cream for pasta, shahi gravies, or roasted veggie bowls.",
    "image": "/images/recipes/cashew-crema-alfredo-bowl.jpg",
    "category": "Breakfast",
    "prepTime": 10,
    "cookTime": 8,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "360 kcal",
    "ingredients": [
      "1 cup (150g Jar) NaturesMud Premium Cashewnuts (Rs. 750 / 150 GM)",
      "3/4 cup fresh filtered water or pasta cooking water",
      "1/2 tsp NaturesMud Himalayan Pink Salt (Rs. 250 / 200 GM)",
      "2 tbsp NaturesMud Roasted Cashewnuts (for crunchy garnish)",
      "2 garlic cloves, 1 tbsp lemon juice & 1/2 tsp cracked black pepper"
    ],
    "instructions": [
      "Soak NaturesMud Premium Cashewnuts in boiling water for 25–30 minutes until tender and plump, then drain.",
      "Blend drained cashews with 3/4 cup fresh water, garlic, lemon juice, Pink Salt, and black pepper for 60 seconds on high until mirror-silky.",
      "Toss over warm cooked pasta or steamed broccoli-mushroom bowls over low heat for 2 minutes until glossy sauce clings.",
      "Plate warm and top generously with crunchy chopped Roasted Cashewnuts and fresh coriander or parsley."
    ],
    "tags": [
      "vegan cashew cream recipe nepal",
      "dairy free alfredo sauce",
      "cashew crema bowl",
      "healthy pasta sauce nepal"
    ],
    "featured": true,
    "productSlugs": [
      "premium-cashewnuts",
      "roasted-cashewnuts",
      "himalayan-pink-salt"
    ]
  },
  {
    "id": "r-macadamia-pistachio-dark-bark",
    "slug": "macadamia-pistachio-cranberry-dark-chocolate-bark",
    "title": "Salted Macadamia, Pistachio & Ruby Cranberry Dark Cacao Bark",
    "metaTitle": "Macadamia Pistachio Cranberry Chocolate Bark | NaturesMud Nepal",
    "metaDescription": "15-minute luxury no-bake nut bark studded with NaturesMud Macadamia Nuts (Rs. 1,100), Roasted Pistachios (Rs. 895), Dried Cranberries & Pink Salt.",
    "excerpt": "Buttery golden macadamia halves meet emerald roasted pistachios, tart cranberries, and flaky Himalayan pink salt over glossy 70% dark chocolate.",
    "image": "/images/recipes/macadamia-pistachio-nut-bark.jpg",
    "category": "Healthy Snack",
    "prepTime": 10,
    "cookTime": 5,
    "servings": 8,
    "difficulty": "Easy",
    "calories": "190 kcal",
    "ingredients": [
      "1/2 cup NaturesMud Macadamia Nuts (Rs. 1,100 / 200 GM, halved)",
      "1/4 cup shelled NaturesMud Pistachio Roasted & Salted (Rs. 895 / 200 GM)",
      "1/3 cup NaturesMud Dried Cranberries (Rs. 415 / 100 GM)",
      "1/2 tsp flaky NaturesMud Himalayan Pink Salt",
      "200g 70% dark chocolate + 1/2 tsp NaturesMud Virgin Coconut Oil"
    ],
    "instructions": [
      "Line a flat baking tray with parchment paper and briefly warm-toast macadamia halves 3 minutes in a dry pan until aromatic.",
      "Melt 70% dark chocolate with 1/2 tsp Virgin Coconut Oil gently over warm water bath until satin glossy, then spread 1/4-inch thick.",
      "Press macadamia halves, bright green pistachios, and ruby dried cranberries generously across the melted cacao.",
      "Dust sparingly with flaky Himalayan Pink Salt, chill 35 minutes until crisp, and snap into bold artisan bark shards."
    ],
    "tags": [
      "macadamia chocolate bark nepal",
      "pistachio cranberry bark",
      "keto healthy chocolate gift",
      "artisan nut bark"
    ],
    "featured": true,
    "productSlugs": [
      "macadamia-nuts",
      "premium-pistachio-roasted-salted",
      "dried-cranberries",
      "himalayan-pink-salt"
    ]
  },
  {
    "id": "r-pistachio-kulfi-yogurt-bark",
    "slug": "pistachio-rose-cardamom-yogurt-bark-recipe",
    "title": "Shahi Pista-Cardamom Dates Frozen Yogurt Bark (No Ice-Cream Maker)",
    "metaTitle": "Pistachio Cardamom Yogurt Bark Recipe Nepal | NaturesMud",
    "metaDescription": "No-sugar Kesar-Pista Kulfi inspired frozen bark made with thick curd, NaturesMud Dates Powder, and Jumbo Roasted Pistachios (Rs. 895).",
    "excerpt": "Strain simple Nepali dahi thick, sweeten naturally with caramelized Dates Powder & cardamom, stud with bright pistachios, freeze 2 hours and snap crisp.",
    "image": "/images/recipes/macadamia-pistachio-nut-bark.jpg",
    "category": "Healthy Snack",
    "prepTime": 8,
    "cookTime": 0,
    "servings": 6,
    "difficulty": "Easy",
    "calories": "130 kcal",
    "ingredients": [
      "1/2 cup shelled NaturesMud Pistachio Roasted & Salted (Rs. 895 / 200 GM)",
      "3 tbsp NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "2 tbsp NaturesMud Dried Mix Berries or Dried Cranberries",
      "1.5 cups strained thick Greek yogurt / Nepali chakka curd",
      "1/4 tsp ground cardamom & pinch saffron strands"
    ],
    "instructions": [
      "Whisk thick strained curd cleanly with Dates Powder, cardamom, and crushed saffron until smooth golden cream.",
      "Spread evenly onto parchment-lined tray about 1/3 inch thick.",
      "Scatter emerald chopped Pistachios and ruby Dried Mix Berries brightly across top and press lightly.",
      "Freeze flat 2 hours until solid crisp, then break into frosty kulfi-flavored bark shards."
    ],
    "tags": [
      "pistachio yogurt bark nepal",
      "healthy kulfi dessert",
      "no sugar frozen snack",
      "roasted pistachio recipe"
    ],
    "featured": true,
    "productSlugs": [
      "premium-pistachio-roasted-salted",
      "dates-powder",
      "dried-mix-berries"
    ]
  },
  {
    "id": "r-pineapple-mango-coconut-granola",
    "slug": "tropical-pineapple-coconut-mango-granola-clusters",
    "title": "No-Scorch Golden Pineapple, Coconut Chips & Mango Granola Clusters",
    "metaTitle": "Dehydrated Pineapple Coconut Granola Recipe | NaturesMud Nepal",
    "metaDescription": "Crisp bakery granola folding NaturesMud Dehydrated Pineapple (Rs. 590), Mango (Rs. 595) & Coconut Chips (Rs. 475) cleanly after oven baking.",
    "excerpt": "Never burn dried tropical fruit in the oven again: press oats and Coconut Chips golden first, then fold tangy Pineapple & Mango in while hot.",
    "image": "/images/recipes/dehydrated-fruits-grazing-board.jpg",
    "category": "Breakfast",
    "prepTime": 10,
    "cookTime": 20,
    "servings": 8,
    "difficulty": "Easy",
    "calories": "210 kcal",
    "ingredients": [
      "1/2 cup chopped NaturesMud Dehydrated Pineapple (Rs. 590 / 100 GM)",
      "1/3 cup diced NaturesMud Dehydrated Mango (Rs. 595 / 100 GM)",
      "1/2 cup NaturesMud Dehydrated Coconut Chips (Rs. 475 / 100 GM)",
      "2 tbsp NaturesMud Virgin Coconut Oil & 1/3 cup Raw Almonds",
      "2 cups rolled oats, 3 tbsp honey/Dates syrup & pinch Pink Salt"
    ],
    "instructions": [
      "Toss rolled oats, Coconut Chips, chopped almonds, melted Coconut Oil, sweetener, and Pink Salt evenly.",
      "Press mixture firmly onto parchment tray and bake 18–20 minutes at 165°C (325°F) without stirring until golden brown.",
      "Remove pan hot and IMMEDIATELY fold diced Dehydrated Pineapple and Mango over top so residual warmth softens fruit slightly without burning.",
      "Cool untouched 25 minutes before snapping into crisp cluster chunks for jars."
    ],
    "tags": [
      "dried pineapple granola nepal",
      "coconut chips cluster recipe",
      "homemade healthy granola kathmandu",
      "zero refined sugar cereal"
    ],
    "featured": true,
    "productSlugs": [
      "dehydrated-pineapple",
      "dehydrated-mango",
      "dehydrated-coconut-chips",
      "raw-himalayan-almonds"
    ]
  },
  {
    "id": "r-mango-coconut-chili-lime-bites",
    "slug": "sun-dried-mango-coconut-chili-lime-energy-clusters",
    "title": "No-Bake Mango, Coconut Chips & Lime Energy Truffles (Plus Piro Style)",
    "metaTitle": "Dehydrated Mango Coconut Energy Balls Recipe | NaturesMud Nepal",
    "metaDescription": "4-ingredient 5-minute truffles blending NaturesMud Dehydrated Mango (Rs. 595), Raw Cashews & Coconut Chips—plus Nepali chili-lime snack twist.",
    "excerpt": "Vibrant tropical bites that harness the concentrated fruit sweetness of sun-dried Himalayan mango with cashews and lime—zero sugar syrup needed.",
    "image": "/images/recipes/dehydrated-fruits-grazing-board.jpg",
    "category": "Kids & Tiffin",
    "prepTime": 6,
    "cookTime": 0,
    "servings": 8,
    "difficulty": "Easy",
    "calories": "115 kcal",
    "ingredients": [
      "1/2 cup chopped NaturesMud Dehydrated Mango (Rs. 595 / 100 GM)",
      "1/2 cup NaturesMud Premium Cashewnuts (Rs. 750 / 150 GM)",
      "1/3 cup NaturesMud Dehydrated Coconut Chips (Rs. 475 / 100 GM)",
      "1/4 tsp NaturesMud Himalayan Pink Salt",
      "1 fresh lime (juice & aromatic zest)"
    ],
    "instructions": [
      "Pulse raw cashews and Coconut Chips 15 seconds in food processor into coarse nutty crumb.",
      "Add diced Dehydrated Mango, lime zest, 1 tbsp lime juice, and Pink Salt pinch.",
      "Blend 30 seconds until bright golden dough clumps firmly when pressed between fingers.",
      "Roll into 8 bite-sized balls and coat in extra coconut flakes (or dust dry strips with chili & Bire Noon for Nepali snack!)."
    ],
    "tags": [
      "dried mango bites nepal",
      "mango coconut truffles",
      "healthy kids tiffin snack",
      "no sugar mango treat"
    ],
    "featured": true,
    "productSlugs": [
      "dehydrated-mango",
      "premium-cashewnuts",
      "dehydrated-coconut-chips"
    ]
  },
  {
    "id": "r-apple-cinnamon-skillet-crisp",
    "slug": "himalayan-dehydrated-apple-cinnamon-skillet-oat-crisp",
    "title": "10-Min Jumla Dehydrated Apple Cinnamon Skillet Oat Crisp",
    "metaTitle": "Dehydrated Apple Cinnamon Skillet Crisp Recipe | NaturesMud Nepal",
    "metaDescription": "Warm, bubbling cinnamon apple dessert made in 10 minutes with NaturesMud Dehydrated Apple (Rs. 510), Dates Powder, Oats & Raw Almonds.",
    "excerpt": "Simmering sun-dried Himalayan apple rings briefly in cinnamon water turns crisp dry slices into glossy baked-apple-pie skillet bliss in 10 minutes.",
    "image": "/images/recipes/dehydrated-fruits-grazing-board.jpg",
    "category": "Breakfast",
    "prepTime": 4,
    "cookTime": 10,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "220 kcal",
    "ingredients": [
      "1 cup (50g) broken NaturesMud Dehydrated Apple (Rs. 510 / 100 GM)",
      "1 tbsp NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "1/4 cup crushed NaturesMud Raw Himalayan Almonds",
      "1 tbsp NaturesMud Virgin Coconut Oil",
      "1/2 cup rolled oats, 3/4 cup water & 1/2 tsp ground cinnamon"
    ],
    "instructions": [
      "Simmer Dehydrated Apple quarters in a small skillet with 3/4 cup water, Dates Powder, and cinnamon for 5 minutes until glossy and plump.",
      "Mix rolled oats, crushed Raw Almonds, and melted Virgin Coconut Oil into crumbly streusel in a small bowl.",
      "Scatter oat-almond crumble across top of warm simmering apples, cover 2 minutes, then uncover 3 minutes until crispy golden on top.",
      "Serve piping warm directly from skillet with a dollop of cool thick Nepali dahi."
    ],
    "tags": [
      "dried apple crisp nepal",
      "dehydrated apple recipe",
      "apple cinnamon breakfast",
      "sugar free fruit crisp"
    ],
    "featured": true,
    "productSlugs": [
      "dehydrated-apple",
      "dates-powder",
      "raw-himalayan-almonds",
      "virgin-coconut-oil-180ml"
    ]
  },
  {
    "id": "r-toasted-coconut-savory-sweet",
    "slug": "toasted-coconut-chips-mango-cardamom-trail-granola",
    "title": "3-Min Skillet Toasted Coconut Chips (Sweet Granola OR Savory Croutons)",
    "metaTitle": "Toasted Coconut Chips Sweet & Savory Recipe | NaturesMud Nepal",
    "metaDescription": "Learn the 3-minute skillet golden rim toast using NaturesMud Dehydrated Coconut Chips (Rs. 475 / 100 GM) for parfaits or smoky vegan salad crunch.",
    "excerpt": "Slow-toast pure coconut ribbons in 3 minutes flat, then customize into cardamom-mango trail crunch OR smoky paprika savory soup toppers.",
    "image": "/images/recipes/dehydrated-fruits-grazing-board.jpg",
    "category": "Healthy Snack",
    "prepTime": 2,
    "cookTime": 4,
    "servings": 4,
    "difficulty": "Easy",
    "calories": "185 kcal",
    "ingredients": [
      "1 cup (60g) NaturesMud Dehydrated Coconut Chips (Rs. 475 / 100 GM)",
      "1/4 cup diced NaturesMud Dehydrated Mango",
      "1/4 tsp NaturesMud Himalayan Pink Salt",
      "Optional sweet: 1 tsp NaturesMud Dates Powder & cardamom | Optional savory: 1/2 tsp smoked paprika & garlic"
    ],
    "instructions": [
      "Spread Coconut Chips evenly across a wide dry skillet over medium-low heat.",
      "Toss nonstop 2.5–3.5 minutes ONLY until curls just catch light golden amber rims (residual pan heat continues toasting after removal).",
      "While warm, toss with either Dates Powder + cardamom + Dried Mango (Sweet) OR Pink Salt + smoked paprika (Savory Croutons).",
      "Cool wide on a clean plate 5 minutes until shatter-crisp."
    ],
    "tags": [
      "toasted coconut chips recipe",
      "coconut bacon vegan nepal",
      "coconut granola kathmandu",
      "healthy keto chips"
    ],
    "featured": true,
    "productSlugs": [
      "dehydrated-coconut-chips",
      "dehydrated-mango",
      "dates-powder",
      "himalayan-pink-salt"
    ]
  },
  {
    "id": "r-papaya-enzyme-energy-bites",
    "slug": "dehydrated-papaya-lime-cashew-enzyme-energy-bites",
    "title": "Zesty Dried Papaya, Lime & Cashew Digestive Bliss Bites",
    "metaTitle": "Dehydrated Papaya Energy Bites Recipe | NaturesMud Nepal",
    "metaDescription": "Light digestive 5-minute energy truffles pulsing NaturesMud Dehydrated Sweet Papaya (Rs. 450), Raw Cashews, Coconut Chips & lime zest.",
    "excerpt": "Natural papain fruit sweetness blends with buttery raw cashews and crisp lime zest into vibrant coral energy bites.",
    "image": "/products/posters/papaya-pouch-fruit-2k.jpg",
    "category": "Healthy Snack",
    "prepTime": 6,
    "cookTime": 0,
    "servings": 8,
    "difficulty": "Easy",
    "calories": "105 kcal",
    "ingredients": [
      "1/2 cup (50g) NaturesMud Dehydrated Sweet Papaya (Rs. 450 / 80 GM)",
      "1/2 cup NaturesMud Premium Cashewnuts (Rs. 750 / 150 GM)",
      "1/4 cup NaturesMud Dehydrated Coconut Chips",
      "Zest & 1 tbsp juice of 1 fresh lime + tiny pinch ginger"
    ],
    "instructions": [
      "Snip Dehydrated Papaya into small dice with clean kitchen scissors.",
      "Process raw cashews and Coconut Chips 15 seconds until nutty sand forms.",
      "Add papaya pieces, lime juice, lime zest, and ginger pinch; pulse 30 seconds until smooth coral paste forms.",
      "Roll into 8 bite-sized balls and chill 15 minutes until firm."
    ],
    "tags": [
      "dehydrated papaya recipe",
      "papaya enzyme bites",
      "healthy digestive dessert",
      "no sugar snacks nepal"
    ],
    "featured": true,
    "productSlugs": [
      "dehydrated-papaya",
      "premium-cashewnuts",
      "dehydrated-coconut-chips"
    ]
  },
  {
    "id": "r-wild-blueberry-brain-parfait",
    "slug": "wild-blueberry-chia-brain-boost-overnight-parfait",
    "title": "Midnight-Soaked Wild Blueberry & Chia Study-Focus Overnight Oats",
    "metaTitle": "Dried Blueberries & Chia Overnight Oats Recipe | NaturesMud Nepal",
    "metaDescription": "Purple-swirled brain-food breakfast soaking NaturesMud Dried Blueberries (Rs. 650), Chia Seeds & Raw Almonds overnight for instant zero-cook mornings.",
    "excerpt": "Letting whole wild dried blueberries plump overnight softens skins into violet swirls through chilled chia oats without bleeding watery mush.",
    "image": "/images/recipes/dried-mix-berries-parfait-bowl.jpg",
    "category": "Breakfast",
    "prepTime": 4,
    "cookTime": 0,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "295 kcal",
    "ingredients": [
      "2 heaping tbsp NaturesMud Dried Blueberries (Rs. 650 / 100 GM)",
      "1 tbsp NaturesMud Chia Seeds (Rs. 495 / 300 GM)",
      "1 tsp NaturesMud Dates Powder & 1 tbsp crushed NaturesMud Raw Almonds",
      "1/2 cup rolled oats & 3/4 cup chilled milk or oat milk",
      "1/4 tsp ground cinnamon"
    ],
    "instructions": [
      "In a 350ml jar, mix rolled oats, Chia Seeds, Dried Blueberries, Dates Powder, and cinnamon.",
      "Pour in chilled milk, stir briskly, wait 5 minutes and stir once more so chia never clumps.",
      "Refrigerate overnight (or 2+ hours) so dried wild blueberries absorb creamy indigo juice swirls.",
      "Open at dawn and top crisp Raw Almonds for focused student/work fuel."
    ],
    "tags": [
      "dried blueberries overnight oats nepal",
      "student study breakfast",
      "chia blueberry parfait",
      "antioxidant oats recipe"
    ],
    "featured": true,
    "productSlugs": [
      "dried-blueberries",
      "chia-seeds",
      "dates-powder",
      "raw-himalayan-almonds"
    ]
  },
  {
    "id": "r-cranberry-dark-cacao-bark",
    "slug": "ruby-cranberry-dark-cacao-almond-tiffin-bark",
    "title": "Ruby Cranberry, Roasted Almond & 70% Cacao Pocket Squares",
    "metaTitle": "Dried Cranberries Almond Dark Chocolate Bark | NaturesMud Nepal",
    "metaDescription": "Quick ruby antioxidant squares pairing NaturesMud Dried Cranberries (Rs. 415), Oil-Free Roasted Almonds (Rs. 750) & dark chocolate.",
    "excerpt": "Tart whole ruby cranberries slice seamlessly through bittersweet 70% dark chocolate and pink-salted roasted almonds in a 10-minute home snack.",
    "image": "/images/recipes/cranberries-yogurt-splash.jpg",
    "category": "Healthy Snack",
    "prepTime": 8,
    "cookTime": 4,
    "servings": 6,
    "difficulty": "Easy",
    "calories": "170 kcal",
    "ingredients": [
      "1/3 cup NaturesMud Dried Cranberries (Rs. 415 / 100 GM)",
      "1/3 cup chopped NaturesMud Roasted Almonds (Rs. 750 / 200 GM)",
      "1 tbsp NaturesMud Pumpkin Seeds",
      "180g melted 70% dark chocolate & pinch Himalayan Pink Salt"
    ],
    "instructions": [
      "Melt dark chocolate gently over warm steam until smooth and spread thin on parchment sheet.",
      "Scatter whole Dried Cranberries, crisp chopped Roasted Almonds, and green Pumpkin Seeds evenly over warm chocolate.",
      "Lightly sprinkle a tiny pinch Himalayan Pink Salt crystals.",
      "Refrigerate 30 minutes and crack into portable square snacks."
    ],
    "tags": [
      "dried cranberries chocolate bark",
      "women antioxidant snack nepal",
      "roasted almond dark chocolate",
      "healthy chocolate recipe"
    ],
    "featured": true,
    "productSlugs": [
      "dried-cranberries",
      "roasted-almonds",
      "pumpkin-seeds",
      "himalayan-pink-salt"
    ]
  },
  {
    "id": "r-prune-puree-brownies",
    "slug": "prune-puree-swap-fudgy-dates-cacao-skillet-brownie",
    "title": "Fudgy Low-Oil Dark Cacao Brownies (1:1 Prune Puree Butter Swap)",
    "metaTitle": "Healthy Prune Puree Fudgy Brownies Recipe | NaturesMud Nepal",
    "metaDescription": "Replace half the butter and white sugar cleanly using pureed NaturesMud Dried Prunes (Rs. 495 / 100 GM), Dates Powder & Flax Egg in fudgy brownies.",
    "excerpt": "Pastry bakers’ best kept moisture hack: naturally pectin-dense Dried Prunes blend with warm water into glossy puree replacing butter & refined sugar cleanly.",
    "image": "/products/dried-prunes.jpg",
    "category": "Healthy Snack",
    "prepTime": 10,
    "cookTime": 22,
    "servings": 9,
    "difficulty": "Medium",
    "calories": "135 kcal",
    "ingredients": [
      "1 cup pitted NaturesMud Dried Prunes (Rs. 495 / 100 GM)",
      "1/4 cup NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "1 tbsp ground NaturesMud Flax Seeds + 3 tbsp water (1 Flax Egg)",
      "2 tbsp melted NaturesMud Virgin Coconut Oil",
      "1/3 cup cacao powder, 3/4 cup wheat/oat flour, 1/2 tsp espresso pinch & 1/2 tsp baking powder"
    ],
    "instructions": [
      "Soak Dried Prunes in 1/3 cup hot water 10 minutes, then blend smooth into thick glossy Prune Puree.",
      "Whisk Prune Puree with prepared Flax Egg, melted Virgin Coconut Oil, Dates Powder, and espresso pinch.",
      "Fold in cacao powder, whole wheat/oat flour, and baking powder until thick brownie batter forms.",
      "Bake in oiled parchment 8-inch pan at 175°C (350°F) for 20–24 minutes; cool 15 minutes before slicing fudgy squares."
    ],
    "tags": [
      "prune puree brownies nepal",
      "low oil healthy brownie",
      "dried prunes baking swap",
      "no white sugar dessert"
    ],
    "featured": true,
    "productSlugs": [
      "dried-prunes",
      "dates-powder",
      "flax-seeds",
      "virgin-coconut-oil-180ml"
    ]
  },
  {
    "id": "r-dates-powder-caramel-latte-oats",
    "slug": "dates-powder-1-to-1-caramel-spiced-almond-latte-bowl",
    "title": "1:1 Caramel Dates Powder Spiced Almond Latte & Warm Oat Bowl",
    "metaTitle": "Dates Powder Caramel Latte & Oats Recipe | NaturesMud Nepal",
    "metaDescription": "Use the 1:1 refined sugar swap cleanly with NaturesMud Dates Powder (Rs. 400 / 100 GM) in creamy warm spiced almond milk oats & espresso lattes.",
    "excerpt": "Unlike empty white sugar, Dates Powder whisks rich toffee-caramel flavor, potassium, and iron straight into steaming morning lattes and bowls.",
    "image": "/images/recipes/dates-powder-latte-porridge.jpg",
    "category": "Breakfast",
    "prepTime": 3,
    "cookTime": 5,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "265 kcal",
    "ingredients": [
      "2 tbsp NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "1/4 cup chopped NaturesMud Roasted Almonds (Rs. 750 / 200 GM)",
      "1/2 cup rolled oats & 1.5 cups dairy or almond milk",
      "1/2 tsp ground cardamom & cinnamon + pinch Pink Salt"
    ],
    "instructions": [
      "Warm milk gently with cardamom, cinnamon, and Pink Salt pinch in a small saucepan.",
      "Stir 1.5 tbsp Dates Powder into warm milk until deep caramel color froths (and reserve 1/2 tbsp for warm latte mug!).",
      "Add rolled oats and simmer 4 minutes stirring frequently until silky creamy.",
      "Serve oats alongside frothy Dates Almond Latte crowned with crunchy chopped Roasted Almonds."
    ],
    "tags": [
      "dates powder latte nepal",
      "sugar free porridge recipe",
      "khajoor ko dhulo breakfast",
      "natural sugar replacement"
    ],
    "featured": true,
    "productSlugs": [
      "dates-powder",
      "roasted-almonds",
      "himalayan-pink-salt"
    ]
  },
  {
    "id": "r-carrot-golden-paratha-jaulo",
    "slug": "golden-carrot-powder-butter-paratha-and-baby-jaulo",
    "title": "Fat-Activated Golden Carrot Powder Paratha & 6M+ Baby Jaulo",
    "metaTitle": "Carrot Powder Jaulo & Paratha Recipe Nepal | NaturesMud",
    "metaDescription": "Unlock fat-soluble beta-carotene cleanly using food-grade NaturesMud Carrot Powder (Rs. 490 / 80 GM) paired with ghee or Coconut Oil.",
    "excerpt": "Why a tiny drop of ghee/coconut oil makes all the difference: fold vibrant culinary Carrot Powder into soft kids parathas or comforting baby jaulo.",
    "image": "/images/recipes/baby-carrot-powder-social.jpg",
    "category": "Baby Food",
    "prepTime": 5,
    "cookTime": 8,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "190 kcal",
    "ingredients": [
      "2 tbsp NaturesMud Carrot Powder (Rs. 490 / 80 GM)",
      "1 tsp melted cow ghee or NaturesMud Virgin Coconut Oil (essential fat for Vit-A absorption)",
      "1 cup chakki atta (for parathas) OR 1 cup soft cooked baby dal-rice jaulo",
      "Optional (adults/kids 12m+): 1/4 tsp Himalayan Pink Salt & jeera"
    ],
    "instructions": [
      "For Baby Weaning Jaulo (6+ months, per pediatrician): Cook soft moong-dal rice porridge slightly warm (never high boil), then stir in 1 tsp Carrot Powder + 1/4 tsp pure ghee/Virgin Coconut Oil (0% salt).",
      "For School Paratha Wraps: Knead 1 cup wheat atta with 2 tbsp Carrot Powder, warm water, and 1 tsp ghee/Virgin Coconut Oil into vibrant bright-orange dough.",
      "Roll thin and cook on hot tawa 2 minutes per side until lightly blistered and soft."
    ],
    "tags": [
      "carrot powder baby food nepal",
      "gajar ko dhulo jaulo",
      "carrot paratha kids lunch",
      "beta carotene absorption"
    ],
    "featured": true,
    "productSlugs": [
      "carrot-powder",
      "virgin-coconut-oil-180ml",
      "himalayan-pink-salt"
    ]
  },
  {
    "id": "r-avocado-1-to-1-guacamole-puree",
    "slug": "instant-avocado-powder-1-to-1-guacamole-and-puree",
    "title": "2-Min 1:1 Freeze-Dried Avocado Guacamole Dip & Infant Omega Puree",
    "metaTitle": "Freeze Dried Avocado Powder Guacamole Recipe | NaturesMud Nepal",
    "metaDescription": "Zero browning, zero waste: mix 1:1 cold water with NaturesMud Freeze Dried Avocado Powder (Rs. 790 / 80 GM) for creamy guacamole or infant puree.",
    "excerpt": "Whisk 1 part Freeze-Dried Avocado Powder with 1 part cool water, rest 90 seconds, and whip up instant green guacamole toast or baby omega puree.",
    "image": "/images/lifestyle/avocado-powder-holding-jar.jpg",
    "category": "Baby Food",
    "prepTime": 3,
    "cookTime": 0,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "145 kcal",
    "ingredients": [
      "3 tbsp NaturesMud Freeze Dried Avocado Powder (Rs. 790 / 80 GM)",
      "3 tbsp cool filtered water (or warm milk/water for baby mode)",
      "Optional Cafe Guacamole: 1 tbsp lime juice, 2 tbsp diced tomato/onion, fresh cilantro & 1/4 tsp Pink Salt"
    ],
    "instructions": [
      "Place Freeze Dried Avocado Powder in a bowl and whisk gently with equal part cool filtered water (1:1 ratio).",
      "Let stand undisturbed for 90 seconds so natural freeze-dried cellular fibers swell into smooth avocado butter.",
      "Infant Mode (6m+, pediatrician guided): Serve silky pure green puree plain alongside Sweet Potato or Banana Powder.",
      "Cafe Guacamole Mode: Fold lime juice, diced tomato, cilantro, garlic, and Himalayan Pink Salt and spread over toast or flax crackers."
    ],
    "tags": [
      "freeze dried avocado powder nepal",
      "instant guacamole recipe",
      "avocado baby food nepal",
      "healthy fats avocado powder"
    ],
    "featured": true,
    "productSlugs": [
      "freeze-dried-avocado-powder",
      "himalayan-pink-salt"
    ]
  },
  {
    "id": "r-strawberry-pink-cheesecake-jars",
    "slug": "freeze-dried-strawberry-powder-pink-velvet-cheesecake-jar",
    "title": "No-Bake Pink Velvet Strawberry Cashew Cheesecake Parfait Jars",
    "metaTitle": "Strawberry Powder No-Bake Cheesecake Jar Recipe | NaturesMud Nepal",
    "metaDescription": "Whip luminous rose-pink no-bake cheesecake jars tinted 100% naturally with NaturesMud Strawberry Powder (Rs. 1,395), Cashews & Dates Powder.",
    "excerpt": "Fresh strawberries make frosting watery—concentrated pure Strawberry Powder tints creamy cashews or hung curd bright bakery pink cleanly.",
    "image": "/products/posters/strawberry-powder-berries-2k.jpg",
    "category": "Breakfast",
    "prepTime": 12,
    "cookTime": 0,
    "servings": 2,
    "difficulty": "Easy",
    "calories": "260 kcal",
    "ingredients": [
      "2 tbsp NaturesMud Natural Strawberry Powder (Rs. 1,395 / 80 GM)",
      "1 cup hot-soaked NaturesMud Premium Cashewnuts (Rs. 750 / 150 GM)",
      "1/2 cup NaturesMud Raw Almonds + 2 tbsp Dates Powder (crust base)",
      "2 tbsp NaturesMud Dried Mix Berries & 1 tbsp Virgin Coconut Oil",
      "1 tbsp fresh lemon juice & 1/2 tsp vanilla"
    ],
    "instructions": [
      "Pulse Raw Almonds, Dates Powder, and melted Coconut Oil into coarse biscuit crumb; press evenly into bottom of 2 glass jars.",
      "Blend drained soaked Cashews with 1 tbsp Dates Powder, lemon juice, and vanilla for 60 seconds until whip-smooth.",
      "Fold in Natural Strawberry Powder and pulse 15 seconds until vibrant pastel pink velvet forms with zero excess water.",
      "Spoon cream cleanly over nut crust, chill 45 minutes, and garnish with whole Dried Mix Berries."
    ],
    "tags": [
      "strawberry powder cheesecake nepal",
      "natural pink dessert",
      "no bake vegan jar dessert",
      "strawberry yogurt parfait"
    ],
    "featured": true,
    "productSlugs": [
      "strawberry-powder",
      "premium-cashewnuts",
      "raw-himalayan-almonds",
      "dried-mix-berries"
    ]
  },
  {
    "id": "r-pumpkin-seeds-gomasio-pop",
    "slug": "high-zinc-toasted-pumpkin-seed-herbal-gomasio-bowl",
    "title": "3-Min Puffed Zinc Pumpkin Seeds & Nut-Free Emerald Seed Butter",
    "metaTitle": "Toasted Pumpkin Seeds & Seed Butter Recipe | NaturesMud Nepal",
    "metaDescription": "Toast green NaturesMud Pumpkin Seeds (Rs. 650 / 300 GM) 3 min until puffy-crisp for high-zinc bowls OR blend into silky nut-free pepita butter.",
    "excerpt": "Unlock double nutty aroma and crisp pop in 3 minutes on a dry pan—perfect crunchy toppers for gym rice bowls, pumpkin soup, or allergen-safe school spreads.",
    "image": "/images/lifestyle/pumpkin-seeds-power-poster.jpg",
    "category": "Fitness & Gym",
    "prepTime": 3,
    "cookTime": 4,
    "servings": 4,
    "difficulty": "Easy",
    "calories": "170 kcal",
    "ingredients": [
      "1 cup NaturesMud Raw Green Pumpkin Seeds (Rs. 650 / 300 GM)",
      "1/2 tsp NaturesMud Himalayan Pink Salt",
      "Optional Seed Butter: 1 tsp NaturesMud Virgin Coconut Oil",
      "1/2 tsp garlic powder or roasted cumin + 1 tsp fresh lime juice"
    ],
    "instructions": [
      "Spread raw green Pumpkin Seeds evenly in a dry heavy pan over medium-low heat.",
      "Stir continuously 3–4 minutes until seeds turn plump-rounded and pop lightly with roasted aroma.",
      "Toss immediately off-heat with lime spritz, Pink Salt, and cumin for crispy Zinc Snack Bowl.",
      "Or blend 2 cups warm toasted seeds in a food processor 5 min with 1 tsp Coconut Oil into emerald Pumpkin Seed Butter!"
    ],
    "tags": [
      "roasted pumpkin seeds recipe nepal",
      "pepita butter nut free",
      "zinc snack gym nepal",
      "pharsi ko biya"
    ],
    "featured": true,
    "productSlugs": [
      "pumpkin-seeds",
      "himalayan-pink-salt",
      "virgin-coconut-oil-180ml"
    ]
  },
  {
    "id": "r-soaked-almond-milk-pulp",
    "slug": "2-minute-soaked-raw-almond-badam-milk-and-lito",
    "title": "Zero-Gums 2-Min Saffron Badam Milk & Zero-Waste Almond Pulp Cookies",
    "metaTitle": "Homemade Raw Almond Milk Recipe Nepal | NaturesMud",
    "metaDescription": "Slip skins cleanly and blend NaturesMud Raw Himalayan Almonds (Rs. 750 / 200 GM) into frothy additive-free badam milk with Dates Powder & saffron.",
    "excerpt": "Skip pricey carton milks loaded with seed gums—1 cup overnight-soaked peeled almonds transforms into fresh creamy milk plus zero-waste baking meal.",
    "image": "/images/lifestyle/raw-almonds-holding-jar.jpg",
    "category": "Breakfast",
    "prepTime": 5,
    "cookTime": 0,
    "servings": 3,
    "difficulty": "Easy",
    "calories": "130 kcal",
    "ingredients": [
      "1 cup overnight-soaked NaturesMud Raw Himalayan Almonds (Rs. 750 / 200 GM, skins peeled)",
      "3.5 cups fresh filtered drinking water",
      "1.5 tbsp NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "Pinch saffron strands, 1/4 tsp cardamom & tiny pinch Himalayan Pink Salt"
    ],
    "instructions": [
      "Slip brown skins easily off overnight-soaked almonds and rinse clean.",
      "Blend peeled white almonds with 3.5 cups water, Dates Powder, cardamom, saffron, and Pink Salt pinches for 90 seconds on high.",
      "Strain cleanly through muslin cloth or nut milk bag into glass bottle; refrigerate up to 4 days.",
      "Stir leftover fiber-rich almond pulp straight into morning porridge or banana-oat muffins for zero kitchen waste."
    ],
    "tags": [
      "homemade almond milk nepal",
      "badam milk dates powder",
      "lactose free milk kathmandu",
      "soaked almonds recipe"
    ],
    "featured": true,
    "productSlugs": [
      "raw-himalayan-almonds",
      "dates-powder",
      "himalayan-pink-salt"
    ]
  },
  {
    "id": "r-roasted-almond-mocha-oats",
    "slug": "crunchy-pink-salt-roasted-almond-espresso-oat-bowl",
    "title": "Oil-Free Salted Roasted Almond Espresso Morning Oat Bowl",
    "metaTitle": "Salted Roasted Almond Mocha Oats Recipe | NaturesMud Nepal",
    "metaDescription": "Creamy Dates-sweetened mocha oats crowned with crisp oil-free Himalayan Pink Salt NaturesMud Roasted Almonds (Rs. 750 / 200 GM).",
    "excerpt": "Clean salted-caramel cafe morning comfort—warm cacao espresso oats contrasted against crunchy oil-free roasted almonds with Himalayan Pink Salt.",
    "image": "/images/recipes/dates-powder-latte-porridge.jpg",
    "category": "Breakfast",
    "prepTime": 2,
    "cookTime": 5,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "310 kcal",
    "ingredients": [
      "1/4 cup chopped NaturesMud Roasted Almonds (Rs. 750 / 200 GM)",
      "1 tbsp NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "1/2 cup rolled oats & 1 cup milk or oat milk",
      "1 tsp dark cacao + 1/2 tsp instant espresso (optional)"
    ],
    "instructions": [
      "Cook rolled oats in milk on medium-low flame 4 minutes until velvety creamy.",
      "Stir in Dates Powder, cacao, and optional espresso shot until caramel mocha color forms.",
      "Pour steaming into bowl and crown generously with crisp oil-free Pink Salt Roasted Almonds right at service."
    ],
    "tags": [
      "roasted almonds oatmeal nepal",
      "salted almond breakfast bowl",
      "oil free roasted almonds recipe",
      "mocha oats nepal"
    ],
    "featured": true,
    "productSlugs": [
      "roasted-almonds",
      "dates-powder"
    ]
  },
  {
    "id": "r-pepper-lime-roasted-cashews",
    "slug": "pepper-lime-roasted-cashew-nepal-tea-time-mix",
    "title": "90-Second Warm Cracked-Pepper Lime Chai-Time Cashews",
    "metaTitle": "Spiced Pepper Lime Roasted Cashews Recipe | NaturesMud Nepal",
    "metaDescription": "Wake up dry-roasted NaturesMud Roasted Cashewnuts (Rs. 750 / 200 GM) in 90 seconds with cracked black pepper, roasted cumin, lime zest & Bire Noon.",
    "excerpt": "Healthy zero-deep-fry Nepali hospitality platter: gently warm dry-roasted cashews for 90 seconds so fresh black pepper and lime oils bloom cleanly.",
    "image": "/images/recipes/cashew-crema-alfredo-bowl.jpg",
    "category": "Healthy Snack",
    "prepTime": 2,
    "cookTime": 2,
    "servings": 4,
    "difficulty": "Easy",
    "calories": "175 kcal",
    "ingredients": [
      "1 cup (100g) NaturesMud Roasted Cashewnuts (Rs. 750 / 200 GM)",
      "1/4 tsp NaturesMud Pure Himalayan Black Salt (Bire Noon)",
      "1/2 tsp NaturesMud Virgin Coconut Oil (optional mist/glaze)",
      "1/2 tsp fresh cracked black pepper & grated zest of 1/2 lime"
    ],
    "instructions": [
      "Heat a dry skillet on low flame and warm Roasted Cashewnuts 60–90 seconds until aromatic.",
      "Switch flame OFF cleanly, drizzle 1/2 tsp Coconut Oil (or tiny lime squeeze), then toss cracked pepper, Bire Noon, and roasted jeera.",
      "Fold fresh lime zest over warm kernels and cool spread on a plate 3 minutes for crisp masala chiya hosting."
    ],
    "tags": [
      "spiced roasted cashews nepal",
      "healthy festival snack kathmandu",
      "pepper lime cashews",
      "tea snack recipes"
    ],
    "featured": true,
    "productSlugs": [
      "roasted-cashewnuts",
      "pure-himalayan-black-salt-bire-noon",
      "virgin-coconut-oil-180ml"
    ]
  },
  {
    "id": "r-evco-cacao-fat-bombs",
    "slug": "cold-pressed-virgin-coconut-oil-herbal-tadka-fat-bombs",
    "title": "3-Ingredient Virgin Coconut Oil Cacao Keto Bites & Herbal Tadka Guide",
    "metaTitle": "Cold Pressed Virgin Coconut Oil Recipes | NaturesMud Nepal",
    "metaDescription": "Make silky zero-sugar cacao fat bombs in 20 minutes with NaturesMud Extra Virgin Coconut Oil (Rs. 1,750 / 500 ML), Dates Powder & Raw Almonds.",
    "excerpt": "Cold-pressed lauric MCT oil whisks smoothly with pure dark cacao and Dates Powder into freezer ganache bites—or heats clean for fragrant curry tempering.",
    "image": "/images/recipes/coconut-oil-jasmine-bowl.jpg",
    "category": "Healthy Snack",
    "prepTime": 5,
    "cookTime": 2,
    "servings": 10,
    "difficulty": "Easy",
    "calories": "115 kcal",
    "ingredients": [
      "1/2 cup NaturesMud Extra Virgin Coconut Oil (Rs. 1,750 / 500 ML)",
      "3 tbsp NaturesMud Dates Powder (Rs. 400 / 100 GM)",
      "1/4 cup crushed NaturesMud Raw Himalayan Almonds or Coconut Chips",
      "1/3 cup unsweetened dark cacao powder & pinch Himalayan Pink Salt"
    ],
    "instructions": [
      "Scoop solid/clear Virgin Coconut Oil from the wide-mouth glass jar and warm gently in a small bowl over warm water until liquid.",
      "Whisk in dark cacao powder, Dates Powder, and a pinch Himalayan Pink Salt until glossy chocolate glaze forms.",
      "Fold in crushed Raw Almonds or Coconut Chips, pour into mini paper cups, and chill 20 minutes in freezer until crisp.",
      "Store in chilled airtight box—keeps 1 month for instant clean ketogenic chocolate energy."
    ],
    "tags": [
      "virgin coconut oil fat bombs nepal",
      "keto coconut cacao bites",
      "extra virgin coconut oil cooking",
      "sugar free fudge"
    ],
    "featured": true,
    "productSlugs": [
      "virgin-coconut-oil-500ml",
      "dates-powder",
      "raw-himalayan-almonds",
      "himalayan-pink-salt"
    ]
  },
  {
    "id": "r-baby-evco-180ml-care",
    "slug": "baby-safe-virgin-coconut-oil-porridge-and-care-guide",
    "title": "180 ML Food-Grade Baby Porridge Lauric Oil Drop & Massage Ritual",
    "metaTitle": "Baby Safe Cold Pressed Coconut Oil Uses Nepal | NaturesMud",
    "metaDescription": "How Nepali parents use unrefined NaturesMud Virgin Coconut Oil 180 ML (Rs. 650) safely for baby weaning porridge fats and gentle massage.",
    "excerpt": "100% hexane-free cold-centrifuged coconut oil in a compact glass jar—one clean dry spoon works in lukewarm weaning bowls AND newborn winter skin care.",
    "image": "/images/mother-care/baby-weaning-6-to-24-months-ors.jpg",
    "category": "Baby Food",
    "prepTime": 2,
    "cookTime": 2,
    "servings": 1,
    "difficulty": "Easy",
    "calories": "35 kcal",
    "ingredients": [
      "1/4 tsp NaturesMud Virgin Coconut Oil 180 ML (Rs. 650 / 180 ML)",
      "1 tbsp NaturesMud Carrot Powder or Sweet Potato Powder",
      "1/2 cup warm boiled drinking water, formula or expressed breast milk"
    ],
    "instructions": [
      "Pediatric Note: Begin complementary solid foods from 6 months alongside breastmilk/formula, as advised by your pediatrician.",
      "Whisk Sweet Potato or Carrot Powder into warm water/milk until smooth cooked puree.",
      "Remove from heat and stir 1/4 teaspoon pure cold-pressed Virgin Coconut Oil into the lukewarm bowl to support fat-soluble Vitamin A uptake.",
      "For gentle winter infant massage instead, melt a pea scoop between clean warm palms first and patch-test softly."
    ],
    "tags": [
      "baby coconut oil nepal",
      "weaning healthy fats 6 months",
      "pure cold pressed baby massage oil",
      "virgin coconut oil 180ml"
    ],
    "featured": true,
    "productSlugs": [
      "virgin-coconut-oil-180ml",
      "carrot-powder",
      "sweet-potato-powder"
    ]
  },
  {
    "id": "r-pink-salt-sole-hydration",
    "slug": "himalayan-pink-salt-26-percent-sole-mineral-hydration",
    "title": "26% Himalayan Pink Salt Sole Mineral Water & Post-Workout Hydration",
    "metaTitle": "Himalayan Pink Salt Sole Water Recipe Nepal | NaturesMud",
    "metaDescription": "Prepare clean 26% mineral Sole hydration using NaturesMud Himalayan Pink Salt (Rs. 250 / 200 GM) with proper non-metal lid and safe daily dosage.",
    "excerpt": "Dissolve coarse Himalayan rock crystals into saturated brine once inside a non-metal lidded glass jar, then dose 1/2 tsp cleanly into lemon water.",
    "image": "/products/posters/pink-salt-crystals-roses-2k.jpg",
    "category": "Ayurvedic Ritual",
    "prepTime": 2,
    "cookTime": 0,
    "servings": 20,
    "difficulty": "Easy",
    "calories": "0 kcal",
    "ingredients": [
      "4–5 tbsp (1/4 jar) NaturesMud Himalayan Pink Salt (Rs. 250 / 200 GM)",
      "Filtered drinking water inside a glass jar with PLASTIC or CORK lid (never metal)",
      "To serve 1 glass: 1/2 tsp prepared Sole liquid + 250 ml cool water + 1/2 lemon squeeze"
    ],
    "instructions": [
      "Pour Pink Salt 1/4 high into a clean glass mason bottle, fill 3/4 with filtered water, and cap using a plastic/cork non-corrosive lid.",
      "Wait 24 hours; if tiny un-dissolved pink salt crystals rest at bottom, saturation has reached equilibrium (~26%).",
      "Daily Hydration: Stir just 1/2 teaspoon of the crystal-clear brine liquid into 250ml room-temp water + fresh lemon juice.",
      "Note: Account cleanly for daily dietary sodium; Pink Salt is unrefined & non-iodized, so maintain balanced dietary iodine."
    ],
    "tags": [
      "sole water recipe nepal",
      "himalayan pink salt hydration",
      "siddhe noon mineral drink",
      "natural electrolytes"
    ],
    "featured": true,
    "productSlugs": [
      "himalayan-pink-salt",
      "abc-powder"
    ]
  },
  {
    "id": "r-pumpkin-skillet-flatbread-hybrid",
    "slug": "5-minute-pumpkin-powder-puree-skillet-flatbread",
    "title": "5-Minute Pumpkin Powder Puree & Skillet Flatbread (Homestead Hybrid)",
    "metaTitle": "5-Minute Pumpkin Powder Skillet Flatbread Recipe | NaturesMud Nepal",
    "metaDescription": "Inspired by start-to-finish pumpkin powder tutorials: rehydrate 3 tbsp NaturesMud Pumpkin Powder (Rs. 450) in 1 cup water and griddle 4 warm flatbreads!",
    "excerpt": "Skip peeling, pressure-steaming & 12-hour dehydration. Reconstitute 3 tbsp NaturesMud Pumpkin Powder into velvety puree in 60 seconds and griddle 4 golden flatbreads in one skillet.",
    "image": "/images/recipes/pumpkin-skillet-flatbread-hero.jpg",
    "category": "Homestead & Bakery",
    "prepTime": 5,
    "cookTime": 8,
    "servings": 4,
    "difficulty": "Easy",
    "calories": "185 kcal",
    "ingredients": [
      "3 tbsp (25g) NaturesMud Pumpkin Powder (Rs. 450 / 100 GM Glass Jar)",
      "1 cup (240 ml) warm filtered drinking water (rehydrates to 1 cup silky puree)",
      "1 cup (125g) wheat atta, unbleached flour, or oat-besan gym blend",
      "1/2 tsp NaturesMud Himalayan Pink Salt (Rs. 250 / 200 GM)",
      "1/2 tsp warm cinnamon spice OR roasted cumin/ajwain for Nepali Paratha mode",
      "1 tsp melted butter, ghee, or NaturesMud Virgin Coconut Oil (optional brush)"
    ],
    "instructions": [
      "In a glass measuring cup, whisk 3 tablespoons NaturesMud Pumpkin Powder gradually into 1 cup warm water for 45 seconds until thick and velvety like roasted squash puree.",
      "Add flour, Himalayan Pink Salt, and cinnamon (or Nepali roasted cumin + ajwain) to a mixing bowl, then pour in your silky reconstituted pumpkin puree.",
      "Fold and lightly knead on a floured wooden board for 1–2 minutes until smooth, pliable golden dough stops sticking to your fingers.",
      "Divide into 4 balls, press/roll into 5-inch pancake-sized discs, and griddle on a medium cast-iron skillet or tawa for 3–4 minutes per side until lightly blistered golden brown with warm steam rising."
    ],
    "tags": [
      "pumpkin powder skillet flatbread",
      "pumpkin puree from powder ratio",
      "pharsi ko roti nepal",
      "5 minute pumpkin flatbread"
    ],
    "featured": true,
    "productSlugs": [
      "pumpkin-powder",
      "himalayan-pink-salt",
      "virgin-coconut-oil-180ml"
    ]
  }
];

export const RECIPE_REDIRECT_MAP: Record<string, string> = {
  "6-month-baby-sweet-potato-porridge-nepal": "/recipes/5-minute-sweet-potato-dates-baby-porridge-100g",
  "pre-workout-beetroot-nitric-oxide-energy-elixir-100g": "/recipes/high-nitrate-beetroot-smoothie-powder-recipe",
  "wild-blueberry-chia-antioxidant-overnight-jar-100g": "/recipes/creamy-chia-seed-overnight-oats-recipe-nepal",
  "himalayan-superfood-breakfast-bowl": "/recipes/creamy-caramel-dates-powder-smoothie-recipe",
  "sweet-potato-dates-baby-weaning-porridge": "/recipes/5-minute-sweet-potato-dates-baby-porridge-100g",
  "pre-workout-beetroot-sweet-potato-pump-shake": "/recipes/high-nitrate-beetroot-smoothie-powder-recipe",
  "raw-honey-roasted-almond-energy-bites": "/recipes/no-bake-healthy-energy-balls-dates-powder-recipe",
  "sun-dried-mango-coconut-chia-parfait": "/recipes/chia-seed-pudding-recipe",
  "ayurvedic-golden-turmeric-raw-honey-elixir": "/recipes/natural-dates-powder-himalayan-masala-chai",
  "brain-boosting-walnut-wild-blueberry-oatmeal": "/recipes/creamy-chia-seed-overnight-oats-recipe-nepal",
  "roasted-pumpkin-sunflower-seed-trail-salad": "/recipes/healthy-trail-mix-recipe-for-hiking-nepal",
  "dehydrated-papaya-digestive-fruit-salad": "/recipes/himalayan-seasonal-fruit-chaat-dates-bire-noon",
  "sweet-potato-dates-fluffy-banana-pancakes": "/recipes/fluffy-sweet-potato-pancakes-powder-recipe",
  "virgin-coconut-oil-superfood-granola-bark": "/recipes/homemade-superfood-granola-nuts-seeds-nepal",
  "himalayan-beetroot-berry-radiance-bowl": "/recipes/high-nitrate-beetroot-smoothie-powder-recipe",
  "dehydrated-apple-cinnamon-warm-quinoa-porridge": "/recipes/creamy-chia-seed-overnight-oats-recipe-nepal",
  "traditional-sutkeri-himalayan-nut-laddu": "/recipes/no-bake-healthy-energy-balls-dates-powder-recipe",
  "anti-inflammatory-pineapple-ginger-recovery-tea": "/recipes/natural-dates-powder-himalayan-masala-chai",
  "baby-first-weaning-carrot-sweetpotato-mash": "/recipes/sweet-potato-puree-for-babies-simple-recipe-nepal",
  "baby-iron-rich-ragi-dates-powder-sheera": "/recipes/5-minute-sweet-potato-dates-baby-porridge-100g",
  "gentle-chia-seed-mountain-apple-puree": "/recipes/chia-seed-pudding-recipe",
  "pink-himalayan-beetroot-baby-rice-cereal": "/recipes/5-minute-sweet-potato-dates-baby-porridge-100g",
  "baby-brain-fuel-pumpkin-seed-yellow-moong-khichdi": "/recipes/5-minute-sweet-potato-dates-baby-porridge-100g",
  "toddler-dates-powder-banana-oat-finger-pancakes": "/recipes/5-minute-sweet-potato-dates-baby-porridge-100g",
  "toddler-sweet-potato-dates-ghee-halwa": "/recipes/5-minute-sweet-potato-dates-baby-porridge-100g",
  "baby-digestive-papaya-avocado-puree": "/recipes/sweet-potato-puree-for-babies-simple-recipe-nepal",
  "flourless-sweet-potato-powder-banana-walnut-muffins": "/recipes/fluffy-sweet-potato-pancakes-powder-recipe",
  "beta-carotene-sweet-potato-carrot-toddler-soup": "/recipes/5-minute-sweet-potato-dates-baby-porridge-100g",
  "concentrated-himalayan-nitric-oxide-preworkout-shot": "/recipes/high-nitrate-beetroot-smoothie-powder-recipe",
  "sweet-potato-powder-clean-glycogen-protein-waffles": "/recipes/fluffy-sweet-potato-pancakes-powder-recipe",
  "natural-himalayan-chia-pink-salt-trekking-gel": "/recipes/chia-seed-pudding-recipe",
  "beetroot-orange-vasodilator-endurance-slushie": "/recipes/high-nitrate-beetroot-smoothie-powder-recipe",
  "homemade-high-zinc-pumpkin-seed-date-energy-bars": "/recipes/no-bake-healthy-energy-balls-dates-powder-recipe",
  "muscle-glycogen-reload-sweet-potato-almond-shake": "/recipes/creamy-caramel-dates-powder-smoothie-recipe",
  "brain-muscle-raw-walnut-cacao-power-bites": "/recipes/no-bake-healthy-energy-balls-dates-powder-recipe",
  "green-himalayan-moringa-coconut-clean-pump": "/recipes/moringa-green-smoothie",
  "anti-inflammatory-pineapple-turmeric-recovery-shot": "/recipes/natural-dates-powder-himalayan-masala-chai",
  "sugar-free-himalayan-suji-halwa-dates-powder": "/recipes/sugar-free-dates-powder-makhana-kheer-100g",
  "traditional-sugar-free-besan-laddoo-dates-powder": "/recipes/no-bake-healthy-energy-balls-dates-powder-recipe",
  "crimson-beetroot-dates-coconut-energy-laddoos": "/recipes/high-nitrate-beetroot-smoothie-powder-recipe",
  "sugar-free-dates-walnut-pumpkin-seed-barfi": "/recipes/sugar-free-dates-powder-makhana-kheer-100g",
  "traditional-nepali-sugar-free-dates-powder-kheer": "/recipes/sugar-free-dates-powder-makhana-kheer-100g",
  "mountain-apple-raw-walnut-dates-baked-crisp": "/recipes/creamy-chia-seed-overnight-oats-recipe-nepal",
  "rich-avocado-dates-dark-chocolate-mousse": "/recipes/high-chlorophyll-himalayan-moringa-avocado-guacamole",
  "sun-dried-mango-vanilla-chia-coconut-parfait": "/recipes/chia-seed-pudding-recipe",
  "dates-powder-frozen-banana-nice-cream": "/recipes/creamy-caramel-dates-powder-smoothie-recipe",
  "raw-dates-powder-dark-chocolate-peanut-butter-cups": "/recipes/no-bake-healthy-energy-balls-dates-powder-recipe",
  "crimson-dark-chocolate-beetroot-fluffy-pancakes": "/recipes/fluffy-sweet-potato-pancakes-powder-recipe",
  "wild-himalayan-blueberry-sprouted-oats-antioxidant-bowl": "/recipes/creamy-chia-seed-overnight-oats-recipe-nepal",
  "fluffy-organic-carrot-powder-cinnamon-pancakes": "/recipes/fluffy-sweet-potato-pancakes-powder-recipe",
  "hormone-balancing-golden-flax-chia-bircher-muesli": "/recipes/creamy-chia-seed-overnight-oats-recipe-nepal",
  "high-fibre-pink-beetroot-wild-blueberry-warm-porridge": "/recipes/high-nitrate-beetroot-smoothie-powder-recipe",
  "sweet-potato-powder-cinnamon-french-toast": "/recipes/fluffy-sweet-potato-pancakes-powder-recipe",
  "warm-breakfast-quinoa-cranberries-toasted-walnuts": "/recipes/creamy-chia-seed-overnight-oats-recipe-nepal",
  "ketogenic-virgin-coconut-oil-green-tea-latte": "/recipes/natural-dates-powder-himalayan-masala-chai",
  "toasted-sourdough-smashed-avocado-pepitas-pink-salt": "/recipes/himalayan-seasonal-fruit-chaat-dates-bire-noon",
  "anti-inflammatory-turmeric-coconut-oil-chia-pudding": "/recipes/chia-seed-pudding-recipe",
  "baked-apple-pie-spiced-oatmeal-dates-walnuts": "/recipes/creamy-chia-seed-overnight-oats-recipe-nepal",
  "ancient-himalayan-pink-salt-ionic-sole-water-drink": "/recipes/himalayan-seasonal-fruit-chaat-dates-bire-noon",
  "ayurvedic-himalayan-black-salt-mint-digestive-chaas": "/recipes/himalayan-seasonal-fruit-chaat-dates-bire-noon",
  "wild-mustang-raw-honey-ginger-immunity-tonic": "/recipes/natural-dates-powder-himalayan-masala-chai",
  "papain-bromelain-dehydrated-papaya-pineapple-gut-tea": "/recipes/natural-dates-powder-himalayan-masala-chai",
  "ayurvedic-haldi-doodh-cold-pressed-coconut-oil": "/recipes/natural-dates-powder-himalayan-masala-chai",
  "morning-alkaline-detox-barley-grass-lime-tonic": "/recipes/himalayan-barley-grass-morning-detox-water",
  "himalayan-moringa-leaf-vegetable-healing-broth": "/recipes/moringa-green-smoothie",
  "himalayan-shilajit-spiced-warm-almond-milk": "/recipes/natural-dates-powder-himalayan-masala-chai",
  "himalayan-shilajit-mustang-honey-tulsi-tea": "/recipes/natural-dates-powder-himalayan-masala-chai",
  "traditional-himalayan-salted-butter-tea-po-cha": "/recipes/natural-dates-powder-himalayan-masala-chai",
  "traditional-nepali-sutkeri-gundpak-dates-walnuts": "/recipes/no-bake-healthy-energy-balls-dates-powder-recipe",
  "phase-1-follicular-seed-cycling-flax-berry-smoothie": "/recipes/flaxseed-chia-omega-mountain-crackers",
  "phase-2-luteal-seed-cycling-roasted-pumpkin-seed-crunch": "/recipes/flaxseed-chia-omega-mountain-crackers",
  "uti-defense-dried-cranberry-mountain-hibiscus-tea": "/recipes/natural-dates-powder-himalayan-masala-chai",
  "hemoglobin-restorative-beetroot-dates-pomegranate-elixir": "/recipes/high-nitrate-beetroot-smoothie-powder-recipe",
  "nursing-mothers-galactagogue-dates-walnut-fenugreek-laddoos": "/recipes/no-bake-healthy-energy-balls-dates-powder-recipe",
  "high-fiber-golden-flax-dates-digestive-laddoos": "/recipes/no-bake-healthy-energy-balls-dates-powder-recipe",
  "low-carb-golden-flax-black-chia-mountain-roti": "/recipes/chia-seed-pudding-recipe",
  "nut-free-basil-himalayan-pumpkin-seed-superfood-pesto": "/recipes/flaxseed-chia-omega-mountain-crackers",
  "mountain-herb-pink-rock-salt-crusted-root-vegetables": "/recipes/creamy-caramel-dates-powder-smoothie-recipe",
  "raw-cacao-virgin-coconut-oil-chia-keto-energy-bombs": "/recipes/no-bake-healthy-energy-balls-dates-powder-recipe",
  "high-protein-mountain-trail-mix-oat-granola-clusters": "/recipes/homemade-superfood-granola-nuts-seeds-nepal",
  "crispy-roasted-himalayan-chickpeas-pungent-bire-noon": "/recipes/creamy-chia-seed-overnight-oats-recipe-nepal",
  "himalayan-pineapple-sesame-glazed-pan-seared-tofu": "/recipes/traditional-nepali-aloo-dum-cold-pressed-mustard-oil",
  "anti-aging-wild-blueberry-cold-pressed-salad-dressing": "/recipes/himalayan-seasonal-fruit-chaat-dates-bire-noon",
  "ruby-red-himalayan-beetroot-superfood-hummus": "/recipes/high-nitrate-beetroot-smoothie-powder-recipe",
  "10-minute-wild-blueberry-chia-refrigerator-jam": "/recipes/chia-seed-pudding-recipe",
  "homemade-raw-himalayan-roasted-almond-vanilla-milk": "/recipes/natural-dates-powder-himalayan-masala-chai",
  "3-ingredient-creamy-himalayan-pumpkin-seed-butter": "/recipes/flaxseed-chia-omega-mountain-crackers",
  "whole-dried-cranberry-orange-zest-coconut-energy-balls": "/recipes/no-bake-healthy-energy-balls-dates-powder-recipe",
  "electrolyte-packed-himalayan-pink-salt-cucumber-hydrator": "/recipes/himalayan-seasonal-fruit-chaat-dates-bire-noon",
  "probiotic-sun-dried-mango-cardamom-dahi-lassi": "/recipes/creamy-caramel-dates-powder-smoothie-recipe",
  "crunchy-rosemary-golden-flax-pink-salt-keto-crackers": "/recipes/flaxseed-chia-omega-mountain-crackers",
  "creamy-steamed-beetroot-dates-red-velvet-latte": "/recipes/high-nitrate-beetroot-smoothie-powder-recipe",
  "hydrating-barley-grass-fresh-mint-pink-salt-lemonade": "/recipes/himalayan-barley-grass-morning-detox-water",
  "festive-himalayan-wild-rice-pilaf-cranberries-almonds": "/recipes/healthy-trail-mix-recipe-for-hiking-nepal",
  "crisp-garden-kachumber-salad-bire-noon-dressing": "/recipes/creamy-chia-seed-overnight-oats-recipe-nepal",
  "vibrant-pink-beetroot-whole-wheat-festive-puris": "/recipes/high-nitrate-beetroot-smoothie-powder-recipe",
  "georgian-style-himalayan-walnut-garlic-satsivi-dip": "/recipes/high-chlorophyll-himalayan-moringa-avocado-guacamole",
  "tropical-dehydrated-papaya-coconut-chia-smoothie-bowl": "/recipes/chia-seed-pudding-recipe",
  "2-ingredient-sweet-potato-powder-soft-tortillas": "/recipes/fluffy-sweet-potato-pancakes-powder-recipe",
  "fragrant-himalayan-moringa-lemon-basmati-rice": "/recipes/moringa-green-smoothie",
  "smoky-paprika-mustang-honey-roasted-almonds": "/recipes/natural-dates-powder-himalayan-masala-chai",
  "creamy-roasted-pumpkin-seed-mountain-herb-soup": "/recipes/flaxseed-chia-omega-mountain-crackers",
  "cooling-probiotic-cucumber-mint-black-salt-raita": "/recipes/himalayan-seasonal-fruit-chaat-dates-bire-noon",
  "tart-cranberry-toasted-almond-no-bake-granola-bars": "/recipes/no-bake-healthy-energy-balls-dates-powder-recipe",
  "creamy-green-goddess-tahini-barley-grass-dressing": "/recipes/himalayan-barley-grass-morning-detox-water",
  "10-minute-no-sugar-wild-blueberry-chia-refrigerator-jam": "/recipes/chia-seed-pudding-recipe",
  "himalayan-trail-mix-energy-bites": "/recipes/no-bake-healthy-energy-balls-dates-powder-recipe",
  "golden-turmeric-smoothie": "/recipes/natural-dates-powder-himalayan-masala-chai",
  "creamy-chia-seed-pudding": "/recipes/chia-seed-pudding-recipe"
};

export function getRecipeBySlug(slug: string): ExtendedRecipe | undefined {
  return recipes.find((r) => r.slug === slug || r.id === slug);
}
