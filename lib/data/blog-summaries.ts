export interface HomeBlogSummary {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
  rawDate: string;
  readTime: number;
  author: string;
}

export const HOME_LATEST_BLOG_SUMMARIES: HomeBlogSummary[] = [
  {
    id: 'vblog-38',
    slug: 'pumpkin-powder-video-blog-skillet-flatbread-script-recipe',
    title: "How to Make & Use Pumpkin Powder: YouTube (0:45) Script & 5-Min Hybrid Skillet Flatbread",
    excerpt:
      "Full analysis of Food Prep Guide's pumpkin powder tutorial (t=45): 125°F snap dehydration findings, refined 35s creator script & 3 tbsp:1 cup customizable skillet flatbread.",
    image: '/images/recipes/pumpkin-skillet-flatbread-hero.jpg',
    category: 'Vblog · Homestead & Preservation',
    author: 'NaturesMud Studio & Kitchen Lab',
    date: 'Dec 8, 2026',
    rawDate: '2026-12-08',
    readTime: 12,
  },
  {
    id: 'pillar-120',
    slug: 'dried-mix-berries-in-nepal-benefits-uses-price',
    title: 'Dried Mix Berries in Nepal (Rs. 650): 5-Berry Antioxidant Benefits & Dahi Oats Guide',
    excerpt:
      'Strawberries, blueberries, raspberries, blackberries & cranberries gently dried in one 100 GM Glass Jar (Rs. 650) with 0% preservatives.',
    image: '/products/dried-mix-berries-clean.jpg',
    category: 'Healthy Snacking & Pantry',
    author: 'NaturesMud Editorial & Kitchen Team',
    date: 'Dec 7, 2026',
    rawDate: '2026-12-07',
    readTime: 10,
  },
  {
    id: 'pillar-114',
    slug: 'abc-powder-in-nepal-benefits-uses-gym-skin-mothers-price',
    title: 'ABC Powder in Nepal (Rs. 795): Apple, Beetroot & Carrot Guide for Gym, Skin Glow & Mothers',
    excerpt:
      'Skip daily juicer cleanup. Discover NaturesMud ABC Powder (90 GM Glass Jar at Rs. 795) — benefits for pre-workout stamina, morning radiance, mothers nutrition, and pink kids smoothies.',
    image: '/products/abc-powder.jpg',
    category: 'Superfood Science',
    author: 'NaturesMud Editorial & Kitchen Team',
    date: 'Dec 6, 2026',
    rawDate: '2026-12-06',
    readTime: 11,
  },
  {
    id: 'pillar-115',
    slug: 'kiwi-chips-in-nepal-dehydrated-kiwi-benefits-digestion-price',
    title: 'Kiwi Chips in Nepal (Rs. 550): 0%-Sugar Dehydrated Kiwi Benefits, Kids Tiffin & Digestion',
    excerpt:
      'Why pure Ilam & Mustang air-dehydrated Kiwi Chips (Rs. 550 / 100 GM) beat sugary neon-green imports for natural Vitamin C, actinidin digestion, and school/gym snacking.',
    image: '/products/posters/kiwi-chips-mountain-snack-2k.jpg',
    category: 'Healthy Snacking & Pantry',
    author: 'NaturesMud Editorial & Kitchen Team',
    date: 'Dec 6, 2026',
    rawDate: '2026-12-06',
    readTime: 10,
  },
  {
    id: 'pillar-116',
    slug: 'pumpkin-powder-in-nepal-baby-food-mother-care-benefits-price',
    title: 'Pumpkin Powder in Nepal (Rs. 450): 6M+ Baby Lito, Mothers Creamy Soup & Pancake Guide',
    excerpt:
      'Pure Nepali Pharsi ko Dhulo (Rs. 450 / 100 GM) packed with beta-carotene for gentle baby weaning (from 6 months, as advised by your pediatrician), postpartum soups, and fluffy kids tiffins.',
    image: '/products/posters/pumpkin-powder-baby-kitchen-2k.jpg',
    category: 'Infant & Maternal Nutrition',
    author: 'NaturesMud Editorial & Kitchen Team',
    date: 'Dec 6, 2026',
    rawDate: '2026-12-06',
    readTime: 10,
  },
  {
    id: 'pillar-01',
    slug: 'baby-food-nepal-6-months-chart-weaning-guide',
    title: 'Baby First Foods in Nepal (6–12 Months): Sweet Potato, Banana, Carrot and Dates Powder Guide',
    excerpt:
      'A practical month-by-month weaning guide for Nepali parents introducing single-ingredient Sweet Potato Powder, Banana Powder, Carrot Powder, and Dates Powder from 6 months, as advised by your pediatrician.',
    image: '/images/blog/himalayan-baby-nutrition-sweet-potato.jpg',
    category: 'Infant & Maternal Nutrition',
    author: 'NaturesMud Editorial & Kitchen Team',
    date: 'Oct 1, 2026',
    rawDate: '2026-10-01',
    readTime: 14,
  },
  {
    id: 'pillar-02',
    slug: 'dates-powder-price-in-nepal-natural-sugar-substitute-guide',
    title: 'Dates Powder in Nepal (Khajur Powder): Price, Uses, Baby Porridge and Sugar-Free Baking Guide',
    excerpt:
      'Compare Dates Powder (Rs. 400 / 100 GM) vs white sugar, jaggery, and honey in Nepal, with exact conversion ratios for tea, baking, and baby porridge (from 6 months, as advised by your pediatrician).',
    image: '/products/dates-powder-100g.jpg',
    category: 'Superfood Powders',
    author: 'NaturesMud Editorial & Kitchen Team',
    date: 'Sep 29, 2026',
    rawDate: '2026-09-29',
    readTime: 13,
  },
  {
    id: 'pillar-06',
    slug: 'dry-fruits-price-in-nepal-2026-wholesale-retail-guide',
    title: 'Dry Fruits Price in Nepal (2026 Guide): Almonds, Cashews, Pistachios, Figs, Dates and Berries',
    excerpt:
      'Updated 2026 retail price list and quality grading guide for Raw Almonds, Roasted Cashews, Pistachios, Macadamia Nuts, Dry Figs (Anjeer), Khajoor, and Dehydrated Fruits across Kathmandu and Nepal.',
    image: '/products/nm-almond-jar-v2.jpg',
    category: 'Nuts & Dry Fruits',
    author: 'NaturesMud Editorial & Kitchen Team',
    date: 'Sep 25, 2026',
    rawDate: '2026-09-25',
    readTime: 15,
  },
];
