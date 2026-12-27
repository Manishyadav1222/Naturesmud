import { Metadata } from 'next';
import { siteConfig } from '@/lib/site';

export type SeoIntentKey = 'price-in-nepal' | 'in-kathmandu' | 'near-me-kathmandu';
export type TargetProductSlug =
  | 'kiwi-chips'
  | 'pumpkin-powder'
  | 'abc-powder'
  | 'dried-mix-berries'
  | 'dates-powder'
  | 'dried-blueberries'
  | 'dried-prunes'
  | 'moringa-leaf-powder'
  | 'pure-mountain-himalayan-shilajit-resin';

export interface ProductLocalSeoVariant {
  slug: TargetProductSlug;
  intent: SeoIntentKey;
  routeSlug: string;
  productName: string;
  nepaliName: string;
  price: number;
  compareAtPrice: number;
  weight: string;
  packing: string;
  posterImage: string;
  productImage: string;
  badgeText: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  heroSummary: string;
  localDeliveryPitch: string;
  benefitCards: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

export const PRODUCT_LOCAL_SEO_VARIANTS: ProductLocalSeoVariant[] = [
  // =========================================================================
  // KIWI CHIPS (Rs. 550 / 100 GM) — 3 SEO INTENTS
  // =========================================================================
  {
    slug: 'kiwi-chips',
    intent: 'price-in-nepal',
    routeSlug: 'kiwi-chips-price-in-nepal',
    productName: 'Kiwi Chips',
    nepaliName: 'किवि चिप्स (सुकाएको किवि)',
    price: 550,
    compareAtPrice: 650,
    weight: '100 GM',
    packing: 'Standup Ziplock Pouch',
    posterImage: '/products/posters/kiwi-chips-mountain-snack-2k.jpg',
    productImage: '/products/kiwi-chips.jpg',
    badgeText: 'Official 2026 Price List · 0% Added Sugar',
    metaTitle: 'Kiwi Chips Price in Nepal (Rs. 550 / 100g) | Dried Kiwi | NaturesMud',
    metaDescription:
      'Latest 2026 Kiwi Chips price in Nepal: Rs. 550 for 100 GM Standup Ziplock Pouch (MRP Rs. 650). 100% pure dehydrated Nepali kiwifruit with 0% added sugar or dye.',
    keywords: [
      'kiwi chips price in nepal',
      'dehydrated kiwi price nepal',
      'dried kiwi price in nepal',
      'sukako kiwi price kathmandu',
      'kiwi chips rs 550 nepal',
      'no sugar dried kiwi nepal',
    ],
    h1: 'Kiwi Chips Price in Nepal (2026): Rs. 550 for 100 GM Pure Dehydrated Kiwi',
    heroSummary:
      'Check the updated 2026 NaturesMud Kiwi Chips price in Nepal: Rs. 550 per 100 GM Standup Ziplock Pouch (compared to Rs. 650 MRP). Each 100g pack concentrates ~750g–850g of ripe Ilam, Kavre & Mustang kiwifruit slices without sugar syrup glazing or synthetic green dye.',
    localDeliveryPitch:
      'Nationwide COD courier across all 77 districts of Nepal (Rs. 100 in Kathmandu Valley, Rs. 150 major cities, FREE above Rs. 3,000).',
    benefitCards: [
      { title: 'Concentrated Vitamin C (~Rs. 5.50/g)', desc: 'Natural golden-olive dehydrated rings deliver crisp antioxidant crunch without artificial preservatives.' },
      { title: 'Actinidin Enzyme & Fiber', desc: 'Gentle low-heat air dehydration retains natural kiwifruit enzyme actinidin for lighter digestion.' },
      { title: '0% Syrup Glaze Guarantee', desc: 'Unlike bulk neon-green candied slabs weighed down by heavy sugar syrup, every gram is pure fruit.' },
      { title: 'Kids, Mothers & Gym Friendly', desc: '4+ yrs school tiffins, pre-cardio energy & mothers snacks (soak & puree smooth for toddlers 12M+).' },
    ],
    faqs: [
      {
        q: 'What is the exact price of NaturesMud Kiwi Chips in Nepal?',
        a: 'NaturesMud Kiwi Chips (100 GM Standup Ziplock Pouch) costs Rs. 550 (discounted from Rs. 650 MRP). Bulk/family packs cross Rs. 3,000 for FREE nationwide Nepal delivery.',
      },
      {
        q: 'Why is 100g pure Kiwi Chips priced at Rs. 550 instead of cheap loose Rs. 250 packs?',
        a: 'Fresh Nepali kiwi is ~83% water. Dehydrating 100g of completely sugar-free, moisture-free rings consumes ~800g of ripe orchard kiwis—whereas cheap neon packs soak slices in 40% sugar syrup to inflate weight.',
      },
      {
        q: 'Do you deliver Kiwi Chips outside Kathmandu (Pokhara, Chitwan, Butwal, Biratnagar)?',
        a: 'Yes! We ship Cash on Delivery to Pokhara, Chitwan, Butwal, Biratnagar, Dharan, Hetauda, Surkhet, Nepalgunj, and all 77 districts within 2–4 business days.',
      },
    ],
  },
  {
    slug: 'kiwi-chips',
    intent: 'in-kathmandu',
    routeSlug: 'kiwi-chips-in-kathmandu',
    productName: 'Kiwi Chips',
    nepaliName: 'किवि चिप्स (सुकाएको किवि)',
    price: 550,
    compareAtPrice: 650,
    weight: '100 GM',
    packing: 'Standup Ziplock Pouch',
    posterImage: '/products/posters/kiwi-chips-mountain-snack-2k.jpg',
    productImage: '/products/kiwi-chips.jpg',
    badgeText: 'Kathmandu Valley 24h Home Dispatch',
    metaTitle: 'Kiwi Chips in Kathmandu (Rs. 550) | 24h Delivery | NaturesMud Nepal',
    metaDescription:
      'Order fresh 100% pure Kiwi Chips in Kathmandu at Rs. 550 (100 GM). Dispatched daily from Sitapaila HQ across Lalitpur, Bhaktapur, Baneshwor, Patan & Kapan.',
    keywords: [
      'kiwi chips in kathmandu',
      'dried kiwi in kathmandu',
      'buy kiwi chips kathmandu',
      'dehydrated kiwi lalitpur bhaktapur',
      'no sugar kids snack kathmandu',
    ],
    h1: 'Buy Kiwi Chips in Kathmandu, Lalitpur & Bhaktapur — Rs. 550 (24h Delivery)',
    heroSummary:
      'Get 100% pure NaturesMud Dehydrated Kiwi Chips delivered straight from our Sitapaila, Nagarjun-4 Kathmandu packing hub within 24–48 hours across Kathmandu, Patan/Lalitpur, and Bhaktapur for Rs. 550 (100 GM Standup Ziplock).',
    localDeliveryPitch:
      'Direct valley dispatch across Sitapaila, Kalanki, Baneshwor, Maharajgunj, Chabahil, Bouddha, Kapan, Kupondol, Sanepa & Bhaktapur — or pick up via partner Kids & Family outlets.',
    benefitCards: [
      { title: '24–48h Kathmandu Rider Delivery', desc: 'Packed in small moisture-locked batches in Sitapaila so pouches reach Baneshwor, Patan & Bhaktapur ultra-crisp.' },
      { title: 'Traffic-Commute & Office Crunch', desc: 'Resealable standup ziplock fits neatly in handbags, school backpacks & corporate desk drawers.' },
      { title: 'Dahi & Morning Smoothie Bowl', desc: 'Tangy golden rings elevate morning Nepali curd, overnight oats & pre-gym yogurt bowls.' },
      { title: 'Zero Sulphur or Food Coloring', desc: 'Natural golden color free from artificial green dyes commonly spotted in Kathmandu dry-fruit markets.' },
    ],
    faqs: [
      {
        q: 'How fast is Kiwi Chips delivery inside Kathmandu Valley?',
        a: 'Orders placed before 2 PM are typically dispatched from Sitapaila for 24–48 hour delivery across Kathmandu, Lalitpur, and Bhaktapur (Rs. 100 delivery fee, or FREE over Rs. 3,000).',
      },
      {
        q: 'Can I pick up Kiwi Chips directly in Kathmandu or Lalitpur?',
        a: 'Yes! Visit NaturesMud HQ in Sitapaila, Nagarjun-4 (+977-9713888002) or check partner outlets including Kids Kottage (Arya Complex, Kupondol, Kapan) and Zero to Ten (Chabahil) — call +977-9713888002 before visiting to confirm fresh batch stock.',
      },
    ],
  },
  {
    slug: 'kiwi-chips',
    intent: 'near-me-kathmandu',
    routeSlug: 'kiwi-chips-near-me-kathmandu',
    productName: 'Kiwi Chips',
    nepaliName: 'किवि चिप्स (सुकाएको किवि)',
    price: 550,
    compareAtPrice: 650,
    weight: '100 GM',
    packing: 'Standup Ziplock Pouch',
    posterImage: '/products/posters/kiwi-chips-mountain-snack-2k.jpg',
    productImage: '/products/kiwi-chips.jpg',
    badgeText: 'Stores & Courier Near Me · Kathmandu & Nepal',
    metaTitle: 'Kiwi Chips Near Me Kathmandu (Rs. 550) | Pickup & Delivery | NaturesMud',
    metaDescription:
      'Searching for Kiwi Chips near me in Kathmandu? Pick up near Sitapaila, Arya Complex, Kupondol, Kapan, Chabahil or get doorstep 24h courier at Rs. 550.',
    keywords: [
      'kiwi chips near me',
      'kiwi chips near me kathmandu',
      'dried kiwi near me',
      'dehydrated fruits near me lalitpur',
      'naturesmud outlets kathmandu',
    ],
    h1: 'Kiwi Chips Near Me in Kathmandu & Lalitpur — Partner Stores & Same-Day Dispatch',
    heroSummary:
      'Searching for pure, sugar-free Kiwi Chips near you in Kathmandu Valley or major cities? Grab NaturesMud Kiwi Chips (100 GM at Rs. 550) via our Sitapaila HQ, Valley partner stores, or fast doorstep Cash on Delivery.',
    localDeliveryPitch:
      'Active dispatch near Kalanki/Sitapaila, New Road/Arya Complex, Kupondol/Patan, Kapan, Chabahil, Pokhara, Surkhet & Hetauda outlets.',
    benefitCards: [
      { title: 'Verified Store Network Near You', desc: 'Avoid unsealed Asan bulk bins; get factory-zipped NaturesMud pouches through verified outlets & direct WhatsApp dispatch.' },
      { title: 'Kids School & Mother Care Favorite', desc: 'Partner baby/family stores stocked alongside Baby Weaning Powders (soak & puree for toddlers 12M+).' },
      { title: 'Fresh Batch Date Guarantee', desc: 'Small-run dehydration batches rotate weekly from Sitapaila HQ with zero humid shelf sit.' },
      { title: 'Cash on Delivery & eSewa / Fonepay', desc: 'Order in 30 seconds online or via WhatsApp +977-9713888002 to any Kathmandu Chowk or outside-valley city.' },
    ],
    faqs: [
      {
        q: 'Where can I find NaturesMud Kiwi Chips near me in Kathmandu today?',
        a: 'Message +977-9713888002 for instant dispatch from Sitapaila, Nagarjun-4, or check availability at Kids Kottage (Arya Complex, Kupondol, Kapan) and Zero to Ten (Chabahil). Outside valley partners also operate in Pokhara, Surkhet & Hetauda.',
      },
      {
        q: 'How can I make sure the Kiwi Chips near me have 0% added sugar?',
        a: 'Always check the matte black NaturesMud Standup Ziplock Pouch reading 100% Pure Dehydrated Kiwifruit with golden-olive natural rings (not neon green glazed slabs).',
      },
    ],
  },

  // =========================================================================
  // PUMPKIN POWDER (Rs. 450 / 100 GM) — 3 SEO INTENTS
  // =========================================================================
  {
    slug: 'pumpkin-powder',
    intent: 'price-in-nepal',
    routeSlug: 'pumpkin-powder-price-in-nepal',
    productName: 'Pumpkin Powder',
    nepaliName: 'फर्सी पाउडर (शुद्ध फर्सीको धुलो)',
    price: 450,
    compareAtPrice: 550,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/posters/pumpkin-powder-baby-kitchen-2k.jpg',
    productImage: '/products/pumpkin-powder.jpg',
    badgeText: 'Official 2026 Nepal Price · ~1.1kg Fresh Pharsi',
    metaTitle: 'Pumpkin Powder Price in Nepal (Rs. 450 / 100g) | Pharsi Dhulo | NaturesMud',
    metaDescription:
      'Updated 2026 Pumpkin Powder price in Nepal: Rs. 450 for 100 GM Glass Jar (MRP Rs. 550). Pure Nepali Pharsi ko Dhulo for 6M+ baby lito, mothers soup & pancakes.',
    keywords: [
      'pumpkin powder price in nepal',
      'pharsi powder price nepal',
      'pharsi ko dhulo baby food price',
      'pumpkin flour price kathmandu',
      'baby pumpkin powder rs 450 nepal',
    ],
    h1: 'Pumpkin Powder Price in Nepal (2026): Rs. 450 for 100 GM Glass Jar',
    heroSummary:
      'Order 100% pure NaturesMud Pumpkin Powder (Pharsi ko Dhulo) in Nepal for Rs. 450 per 100 GM airtight glass jar (MRP Rs. 550). Because fresh orange pumpkin is ~90% water, one Rs. 450 jar packs roughly 1 kg–1.1 kg of peeled Pharsi nutrition—costing around Rs. 22 per 5g baby jaulo or mothers soup serving.',
    localDeliveryPitch:
      'Shipped cleanly in bubble-cushioned glass jars across all 77 districts of Nepal — Rs. 100 Valley, Rs. 150 Major Cities, FREE over Rs. 3,000.',
    benefitCards: [
      { title: 'Zero Fresh-Veggie Waste (~Rs. 22/serving)', desc: 'Avoid cutting a giant 3kg pumpkin only to throw away leftovers—stores shelf-stable for 12 months.' },
      { title: 'Stage 1 Baby Weaning Safe (6M+)', desc: 'Single-ingredient Pharsi flour with 0% salt & 0% sugar for first rice jaulo (from 6 months, as advised by your pediatrician).' },
      { title: 'Postpartum Mothers Golden Soup', desc: 'Simmer 2 tbsp into garlic broth for creamy hotel-style golden Pharsi soup in 3 minutes without cream.' },
      { title: 'Kids Fluffy Pancakes & Gym Oats', desc: 'Boost whole-wheat Sunday pancakes, pharsi paratha & post-workout spice oatmeal naturally.' },
    ],
    faqs: [
      {
        q: 'What is the price of Pumpkin Powder (फर्सी पाउडर) in Nepal?',
        a: 'One 100 GM Airtight Glass Jar of NaturesMud Pumpkin Powder costs Rs. 450 (save Rs. 100 off Rs. 550 MRP). Orders above Rs. 3,000 get FREE shipping Nepal-wide.',
      },
      {
        q: 'Can NaturesMud Pumpkin Powder replace commercial baby cereals for 6-month infants?',
        a: 'Parents introduce single-ingredient Pumpkin Powder mixed into homemade rice jaulo or moong dal lito from 6 months (as advised by your pediatrician) to avoid added sugar, refined maltodextrin, and synthetic stabilizers.',
      },
      {
        q: 'How much fresh pumpkin equals 100g NaturesMud Pumpkin Powder?',
        a: 'Approximately 1 kg to 1.1 kg of peeled, deseeded ripe orange Nepali Pharsi, gently dehydrated without scorching vitamins.',
      },
    ],
  },
  {
    slug: 'pumpkin-powder',
    intent: 'in-kathmandu',
    routeSlug: 'pumpkin-powder-in-kathmandu',
    productName: 'Pumpkin Powder',
    nepaliName: 'फर्सी पाउडर (शुद्ध फर्सीको धुलो)',
    price: 450,
    compareAtPrice: 550,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/posters/pumpkin-powder-baby-kitchen-2k.jpg',
    productImage: '/products/pumpkin-powder.jpg',
    badgeText: 'Kathmandu Valley 24h Delivery',
    metaTitle: 'Pumpkin Powder in Kathmandu (Rs. 450) | Baby & Mothers Soup | NaturesMud',
    metaDescription:
      'Buy 100% pure Pumpkin Powder in Kathmandu at Rs. 450 (100 GM Glass Jar). Same/next-day delivery to Patan, Lalitpur, Bhaktapur & Ring Road.',
    keywords: [
      'pumpkin powder in kathmandu',
      'baby pumpkin powder kathmandu',
      'pharsi ko dhulo kathmandu',
      '6 month baby food powder kathmandu',
      'pumpkin powder lalitpur bhaktapur',
    ],
    h1: 'Buy Pumpkin Powder in Kathmandu, Lalitpur & Bhaktapur — Rs. 450 (Glass Jar)',
    heroSummary:
      'Fresh-batch NaturesMud Pumpkin Powder (Pharsi ko Dhulo — Rs. 450 / 100 GM Glass Jar) delivered across Kathmandu, Lalitpur, and Bhaktapur within 24–48 hours from Sitapaila. Perfect for busy Kathmandu parents making instant baby jaulo and warm postpartum soups.',
    localDeliveryPitch:
      'Trusted by working parents in Baneshwor, Patan, Jhamsikhel, Lazimpat, Maharajgunj, Chabahil, Kalanki & Suryabinayak.',
    benefitCards: [
      { title: 'Parent-Trusted Baby Lito Base', desc: 'Mixes effortlessly with Sweet Potato Powder, Banana Powder & Dates Powder for colorful Stage-1/2 meals.' },
      { title: 'Monsoon-Safe Reusable Glass Jar', desc: 'Airtight gold metal lid protects pure Pharsi flour against Kathmandu’s humid monsoon air without clumping.' },
      { title: 'Postpartum Warmth in 3 Mins', desc: 'Ideal evening soup bowl for nursing & recovering Kathmandu mothers during chilly winter nights.' },
      { title: '100% Traceable Nepali Produce', desc: 'Sun-ripened orange pumpkins sourced cleanly from Kavre, Dhading & Chitwan farms.' },
    ],
    faqs: [
      {
        q: 'Can I bundle Pumpkin Powder with Sweet Potato & Banana Powder in Kathmandu?',
        a: 'Yes! Parents frequently combine Pumpkin Powder (Rs. 450), Sweet Potato Powder (Rs. 450), Banana Powder (Rs. 650), and Dates Powder (Rs. 400) for variety-rich home baby weaning delivered in one 24h Kathmandu rider drop.',
      },
      {
        q: 'Is it available at Kathmandu baby outlets like Kids Kottage?',
        a: 'Yes — contact +977-9713888002 or order online for immediate rider dispatch across Kathmandu & Lalitpur.',
      },
    ],
  },
  {
    slug: 'pumpkin-powder',
    intent: 'near-me-kathmandu',
    routeSlug: 'pumpkin-powder-near-me-kathmandu',
    productName: 'Pumpkin Powder',
    nepaliName: 'फर्सी पाउडर (शुद्ध फर्सीको धुलो)',
    price: 450,
    compareAtPrice: 550,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/posters/pumpkin-powder-baby-kitchen-2k.jpg',
    productImage: '/products/pumpkin-powder.jpg',
    badgeText: 'Outlets & Fast COD Near Me · Kathmandu & Nepal',
    metaTitle: 'Pumpkin Powder Near Me Kathmandu (Rs. 450) | Baby Store Locator | NaturesMud',
    metaDescription:
      'Looking for pure Pumpkin Powder near me in Kathmandu? Visit NaturesMud Sitapaila HQ, Kids Kottage (Arya Complex, Kupondol, Kapan) or Zero to Ten Chabahil.',
    keywords: [
      'pumpkin powder near me',
      'pumpkin powder near me kathmandu',
      'baby food powder store near me kathmandu',
      'pharsi ko dhulo near me',
      'kids kottage naturesmud kathmandu',
    ],
    h1: 'Pumpkin Powder Near Me in Kathmandu — Stores & 24h Doorstep Delivery (Rs. 450)',
    heroSummary:
      'Find 100% pure NaturesMud Pumpkin Powder (Rs. 450 / 100 GM) close to your neighborhood in Kathmandu, Lalitpur, Chabahil, Pokhara, Hetauda & Surkhet — or book a 24-hour COD doorstep drop direct from our Sitapaila packing studio.',
    localDeliveryPitch:
      'Available via Sitapaila HQ + baby/mother partner shops in Arya Complex, Kupondol, Kapan, Chabahil, Pokhara, Hetauda & Surkhet.',
    benefitCards: [
      { title: 'Zero Unhygienic Chakki Milling', desc: 'Every jar is cold-dehydrated and finely sieved in dedicated sanitary batches—never mixed on spicy masala mills.' },
      { title: '6-Month Baby Ready Near You', desc: 'Single-ingredient label with clear batch freshness and usage instructions for Nepali parents.' },
      { title: 'Order Near Me With Zero Surge', desc: 'Flat Rs. 100 Kathmandu delivery right to your gate or FREE delivery when your pantry basket reaches Rs. 3,000.' },
      { title: 'WhatsApp Rapid Dispatch', desc: 'Send your ward/location pin to +977-9713888002 for quick coordination.' },
    ],
    faqs: [
      {
        q: 'Which baby stores near me in Kathmandu carry NaturesMud Pumpkin Powder?',
        a: 'Partner outlets include Kids Kottage (Arya Complex New Road Ph: 9802323451, Kupondol Lalitpur, Kapan Kathmandu) and Zero to Ten (Chabahil), plus Sitapaila HQ (+977-9713888002).',
      },
      {
        q: 'Do you also deliver outside Kathmandu Valley to Pokhara, Chitwan or Biratnagar?',
        a: 'Yes! Kids Kottage Pokhara, Kids Kottage Surkhet, and Baby Love Hetauda also partner with NaturesMud, plus nationwide courier reaches all 77 districts.',
      },
    ],
  },

  // =========================================================================
  // ABC POWDER (Rs. 795 / 90 GM) — 3 SEO INTENTS
  // =========================================================================
  {
    slug: 'abc-powder',
    intent: 'price-in-nepal',
    routeSlug: 'abc-powder-price-in-nepal',
    productName: 'ABC Powder',
    nepaliName: 'एबिसी पाउडर (स्याउ | चुकन्दर | गाजर)',
    price: 795,
    compareAtPrice: 895,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/abc-powder.jpg',
    productImage: '/products/abc-powder.jpg',
    badgeText: 'Official 2026 Price · ~Rs. 39/Glass Miracle Trio',
    metaTitle: 'ABC Powder Price in Nepal (Rs. 795 / 90g) | Apple Beetroot Carrot | NaturesMud',
    metaDescription:
      'Latest 2026 ABC Powder price in Nepal: Rs. 795 per 90 GM Glass Jar (MRP Rs. 895). 100% pure Apple, Beetroot & Carrot triple superfood for gym, glow & mothers.',
    keywords: [
      'abc powder price in nepal',
      'apple beetroot carrot powder price nepal',
      'abc juice powder nepal rs 795',
      'abc drink mix kathmandu price',
      'pure abc powder nepal',
    ],
    h1: 'ABC Powder Price in Nepal (2026): Rs. 795 for 90 GM Pure Apple, Beetroot & Carrot',
    heroSummary:
      'Get NaturesMud ABC Powder (100% Apple, Beetroot & Carrot in a 90 GM airtight Glass Jar) in Nepal for Rs. 795 (MRP Rs. 895). One jar yields 18 instant 5g glasses (~Rs. 44 per serving)—less than half the daily cost of buying 3 organic produce items and scrubbing a juicer.',
    localDeliveryPitch:
      'Fast Cash on Delivery across Kathmandu, Pokhara, Chitwan, Butwal, Biratnagar & all 77 districts (FREE shipping > Rs. 3,000).',
    benefitCards: [
      { title: 'Whole Fiber Saved vs Juicing (~Rs. 39/Glass)', desc: 'Retains all soluble Himalayan apple pectin and carrot/beetroot fiber usually thrown away in juicer pulp bins.' },
      { title: 'Caffeine-Free Gym Stamina & Pump', desc: 'Beetroot dietary nitrates support healthy blood flow and muscular endurance for morning or late-evening workouts.' },
      { title: 'Morning Skin Radiance & Mothers Fuel', desc: 'Pair polyphenols, beta-carotene & carotenoids with lemon water or milk for natural daily radiance.' },
      { title: '0% Maltodextrin or Artificial Sweetener', desc: 'Zero fillers, zero synthetic flavors, zero sugar glazing—pure micro-milled fruit and roots only.' },
    ],
    faqs: [
      {
        q: 'What is the official price of NaturesMud ABC Powder in Nepal?',
        a: 'NaturesMud ABC Powder (90 GM Glass Jar) is priced at Rs. 795 in Nepal (discounted from Rs. 895 MRP), providing ~18 servings at ~Rs. 44 per glass.',
      },
      {
        q: 'Why does pure ABC Powder cost Rs. 795 when sugary drink mixes are cheaper?',
        a: 'Sugary flavored powders dilute nutrition with 60–75% maltodextrin or cane sugar. Dehydrating real Mustang/Jumla Apples, Terai Beetroot, and Valley Carrots requires roughly 1.1 kg of fresh produce per 100g jar.',
      },
      {
        q: 'How is ABC Powder packed for shipping across Nepal?',
        a: 'Each batch is vacuum-sealed in an airtight gold-capped Glass Jar and foam-wrapped inside thick corrugated boxes for break-free delivery nationwide.',
      },
    ],
  },
  {
    slug: 'abc-powder',
    intent: 'in-kathmandu',
    routeSlug: 'abc-powder-in-kathmandu',
    productName: 'ABC Powder',
    nepaliName: 'एबिसी पाउडर (स्याउ | चुकन्दर | गाजर)',
    price: 795,
    compareAtPrice: 895,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/abc-powder.jpg',
    productImage: '/products/abc-powder.jpg',
    badgeText: 'Kathmandu Valley 24h Express Dispatch',
    metaTitle: 'ABC Powder in Kathmandu (Rs. 795) | Apple Beetroot Carrot | NaturesMud',
    metaDescription:
      'Order 100% pure ABC Powder (Apple, Beetroot, Carrot) in Kathmandu at Rs. 795. 24h home delivery across Lalitpur, Bhaktapur, Lazimpat, Patan & Baneshwor.',
    keywords: [
      'abc powder in kathmandu',
      'apple beetroot carrot powder kathmandu',
      'abc juice powder lalitpur bhaktapur',
      'gym beetroot apple carrot drink kathmandu',
    ],
    h1: 'Buy ABC Powder in Kathmandu, Lalitpur & Bhaktapur — Rs. 795 (24h Delivery)',
    heroSummary:
      'Skip morning juice-bar queues across Kathmandu! Order 100% pure NaturesMud ABC Powder (90 GM Glass Jar — Rs. 795) with 24–48 hour rider delivery from Sitapaila HQ directly to offices, gyms, and homes in Kathmandu, Lalitpur & Bhaktapur.',
    localDeliveryPitch:
      'Popular among Thamel/Lazimpat professionals, Patan/Jhamsikhel mothers & gym athletes across Kathmandu Valley.',
    benefitCards: [
      { title: '15-Second Office & Gym Mix', desc: 'Stir into a tumbler at your Durbar Marg desk or shake in chilled water outside any Kathmandu gym.' },
      { title: 'Natural Morning Skin Glow Ritual', desc: 'Combines perfectly with NaturesMud Amla Powder + kagati lemon juice to pair Vitamin C with carotenoids.' },
      { title: 'Kids Pink Milkshake & Paratha Mix', desc: 'Parents turn plain atta or warm milk rosy-crimson without artificial food dyes or syrups.' },
      { title: 'Direct Sitapaila Batch Freshness', desc: 'Airtight glass jar seals preserve deep ruby color and fruity aroma even through monsoon humidity.' },
    ],
    faqs: [
      {
        q: 'How do Kathmandu gym-goers take ABC Powder before training?',
        a: 'Mix 1 tablespoon (8–10g) of ABC Powder + 1/4 tsp Himalayan Pink Salt + lemon juice in 300ml chilled water 40 minutes before workouts for zero-caffeine endurance.',
      },
      {
        q: 'Can I pick up ABC Powder on the same day in Kathmandu?',
        a: 'Yes, contact +977-9713888002 for same-day Sitapaila dispatch or local Kathmandu rider coordination across Valley wards.',
      },
    ],
  },
  {
    slug: 'abc-powder',
    intent: 'near-me-kathmandu',
    routeSlug: 'abc-powder-near-me-kathmandu',
    productName: 'ABC Powder',
    nepaliName: 'एबिसी पाउडर (स्याउ | चुकन्दर | गाजर)',
    price: 795,
    compareAtPrice: 895,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/abc-powder.jpg',
    productImage: '/products/abc-powder.jpg',
    badgeText: 'Outlets & Fast Courier Near Me · Kathmandu & Nepal',
    metaTitle: 'ABC Powder Near Me Kathmandu (Rs. 795) | Apple Beetroot Carrot | NaturesMud',
    metaDescription:
      'Looking for ABC Powder near me in Kathmandu or Nepal? Order Rs. 795 90g Glass Jar direct from Sitapaila HQ, Valley outlets & 24h Cash on Delivery.',
    keywords: [
      'abc powder near me',
      'abc powder near me kathmandu',
      'apple beetroot carrot powder near me',
      'abc miracle juice powder kathmandu',
    ],
    h1: 'ABC Powder Near Me in Kathmandu & Major Cities — Rs. 795 (90 GM Glass Jar)',
    heroSummary:
      'Searching for authentic Apple-Beetroot-Carrot (ABC) Powder near you with zero sugar or maltodextrin fillers? Order directly from NaturesMud Sitapaila HQ or verified partner outlets across Kathmandu, Lalitpur, Pokhara, Hetauda & Surkhet at Rs. 795.',
    localDeliveryPitch:
      'Fast dispatch to Kathmandu, Lalitpur, Bhaktapur, Pokhara, Chitwan, Butwal & Biratnagar — COD & Fonepay/eSewa ready.',
    benefitCards: [
      { title: 'Clean Label Verified Locally', desc: '100% pure Nepali Apple, Beetroot & Carrot—compare against artificial flavor mixes before buying near you.' },
      { title: 'Whole Family Multi-Use Jar', desc: 'One jar serves dad’s gym pre-workout, mom’s morning glow elixir, and kids’ pink banana shake.' },
      { title: 'Free Nepal Delivery Above Rs. 3,000', desc: 'Pair ABC Powder (Rs. 795) with Kiwi Chips (Rs. 550), Pumpkin Powder (Rs. 450) & Raw Almonds to unlock free shipping.' },
      { title: 'Instant WhatsApp Assistance', desc: 'Message +977-9713888002 with your exact chowk/landmark for nearest pickup or fastest rider ETAs.' },
    ],
    faqs: [
      {
        q: 'Where can I buy genuine ABC Powder near me in Kathmandu or outside the valley?',
        a: 'Direct online/WhatsApp (+977-9713888002) orders ship from Sitapaila HQ in 24h (Kathmandu Valley) and 2–4 days nationwide; also call ahead to check shelf stock at Kids Kottage (Arya Complex, Kupondol, Kapan, Pokhara, Surkhet), Zero to Ten (Chabahil) & Baby Love (Hetauda).',
      },
      {
        q: 'Is ABC Powder safe for 8-month+ babies as well as mothers and gym athletes?',
        a: 'Yes! Once single foods (apple, carrot, beetroot) are individually tolerated, introduce 1/2 tsp from 8+ months as advised by your pediatrician—while mothers and athletes take 1 tsp to 1 tbsp daily.',
      },
    ],
  },

  // =========================================================================
  // DRIED MIX BERRIES (Rs. 650 / 100 GM) — 3 SEO INTENTS
  // =========================================================================
  {
    slug: 'dried-mix-berries',
    intent: 'price-in-nepal',
    routeSlug: 'dried-mix-berries-price-in-nepal',
    productName: 'Dried Mix Berries',
    nepaliName: 'सुकाएको मिक्स बेरी (मिश्रित बेरी)',
    price: 650,
    compareAtPrice: 750,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/dried-mix-berries-clean.jpg',
    productImage: '/products/dried-mix-berries-clean.jpg',
    badgeText: 'Official 2026 Price List · 5-Berry Blend · 0% Sugar',
    metaTitle: 'Dried Mix Berries Price in Nepal (Rs. 650 / 100g) | NaturesMud',
    metaDescription:
      'Updated 2026 Dried Mix Berries price in Nepal: Rs. 650 per 100 GM Glass Jar (MRP Rs. 750). Gently dried 5-berry blend with 0% preservatives.',
    keywords: [
      'dried mix berries price in nepal',
      'mixed berries price nepal',
      'dried berries price kathmandu',
            'dried mix berries rs 650 nepal',
    ],
    h1: 'Dried Mix Berries Price in Nepal (2026): Rs. 650 for 100 GM Glass Jar',
    heroSummary:
      'Check the verified 2026 NaturesMud Dried Mix Berries price in Nepal: Rs. 650 for a 100 GM airtight Glass Jar (compared to Rs. 750 MRP). Each jar packs a vibrant blend of gently dried strawberries, blueberries, raspberries, blackberries, and cranberries with 0% preservatives.',
    localDeliveryPitch:
      'Nationwide Cash on Delivery across all 77 districts of Nepal (Rs. 100 Kathmandu Valley, Rs. 150 major cities, FREE above Rs. 3,000).',
    benefitCards: [
      { title: '5 Whole Berries in 1 Jar (Rs. 650)', desc: 'Strawberries, blueberries, raspberries, blackberries & cranberries — broad anthocyanin & polyphenol spectrum.' },
      { title: '0% Added Sugar & 0% Preservatives', desc: 'Gently low-temperature dried (<45°C) with zero cane syrup glaze, zero oil coating, and zero sulphites.' },
      { title: 'Reusable Airtight Glass Jar', desc: 'Protects delicate berry crunch and flavor against Nepal monsoon humidity far better than thin pouches.' },
      { title: 'Oats, Dahi, Gym & Mothers Favorite', desc: 'Ready-to-eat natural fruit snack for breakfast bowls, postpartum trail mix & kids tiffins (4+ yrs).' },
    ],
    faqs: [
      {
        q: 'What is the exact price of NaturesMud Dried Mix Berries in Nepal?',
        a: 'NaturesMud Dried Mix Berries (100 GM Airtight Glass Jar) costs Rs. 650 in Nepal (discounted from Rs. 750 MRP). Orders above Rs. 3,000 qualify for FREE shipping across all 77 districts.',
      },
      {
        q: 'Which berries are inside the Rs. 650 Dried Mix Berries jar?',
        a: 'Each 100 GM jar combines gently dehydrated strawberries, blueberries, raspberries, blackberries, and cranberries — 100% pure fruit blend with no artificial preservatives.',
      },
      {
        q: 'Do you deliver Dried Mix Berries to Pokhara, Chitwan, Butwal & Biratnagar?',
        a: 'Yes! We offer 24–48 hour delivery across Kathmandu Valley and 2–5 business day Cash on Delivery courier to Pokhara, Chitwan, Butwal, Biratnagar, Dharan, Hetauda, Nepalgunj & all 77 districts.',
      },
    ],
  },
  {
    slug: 'dried-mix-berries',
    intent: 'in-kathmandu',
    routeSlug: 'dried-mix-berries-in-kathmandu',
    productName: 'Dried Mix Berries',
    nepaliName: 'सुकाएको मिक्स बेरी (मिश्रित बेरी)',
    price: 650,
    compareAtPrice: 750,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/dried-mix-berries-clean.jpg',
    productImage: '/products/dried-mix-berries-clean.jpg',
    badgeText: 'Kathmandu Valley 24h Home Dispatch',
    metaTitle: 'Dried Mix Berries in Kathmandu (Rs. 650) | 24h Delivery | NaturesMud',
    metaDescription:
      'Buy 100% pure Dried Mix Berries in Kathmandu at Rs. 650 (100 GM Glass Jar). Same/next-day dispatch from Sitapaila across Lalitpur, Bhaktapur, Patan & Baneshwor.',
    keywords: [
      'dried mix berries in kathmandu',
      'mixed berries kathmandu',
      'buy dried berries kathmandu',
      'dried berries lalitpur bhaktapur',
      'sugar free dried berries kathmandu',
    ],
    h1: 'Buy Dried Mix Berries in Kathmandu, Lalitpur & Bhaktapur — Rs. 650 (Glass Jar)',
    heroSummary:
      'Order pure NaturesMud Dried Mix Berries (100 GM Glass Jar — Rs. 650) delivered straight from our Sitapaila, Nagarjun-4 Kathmandu dispatch hub within 24–48 hours across Kathmandu, Patan/Lalitpur, and Bhaktapur.',
    localDeliveryPitch:
      '24–48h express rider drop across Sitapaila, Baneshwor, Lazimpat, Maharajgunj, Kupondol, Jhamsikhel, Kapan, Chabahil & Suryabinayak.',
    benefitCards: [
      { title: '24–48h Kathmandu Rider Delivery', desc: 'Foam-protected 100 GM Glass Jar dispatched fresh from Sitapaila HQ to homes, gyms & offices.' },
      { title: 'Morning Dahi & Overnight Oats', desc: 'Elevates Kathmandu breakfast curd bowls, chia pudding & smoothies with zero refined cane sugar.' },
      { title: 'Desk & Study Screen-Focus Snack', desc: 'Antioxidant-rich wild berry blend prized by IT professionals, students & busy parents.' },
      { title: '0% Artificial Color or Syrup', desc: 'Honest gently dried berries free from sugary candying or synthetic dyes.' },
    ],
    faqs: [
      {
        q: 'How quickly can I get Dried Mix Berries delivered in Kathmandu?',
        a: 'Orders across Kathmandu, Lalitpur, and Bhaktapur arrive within 24–48 hours from Sitapaila HQ (Rs. 100 valley delivery fee, or FREE when your cart totals Rs. 3,000+).',
      },
      {
        q: 'Can I pair Dried Mix Berries with Chia Seeds or Pumpkin Seeds for my Kathmandu order?',
        a: 'Yes! Pairing Dried Mix Berries (Rs. 650) with Chia Seeds (Rs. 495), Raw Almonds (Rs. 750), ABC Powder (Rs. 795), and Kiwi Chips (Rs. 550) unlocks FREE Nepal-wide delivery above Rs. 3,000.',
      },
    ],
  },
  {
    slug: 'dried-mix-berries',
    intent: 'near-me-kathmandu',
    routeSlug: 'dried-mix-berries-near-me-kathmandu',
    productName: 'Dried Mix Berries',
    nepaliName: 'सुकाएको मिक्स बेरी (मिश्रित बेरी)',
    price: 650,
    compareAtPrice: 750,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/dried-mix-berries-clean.jpg',
    productImage: '/products/dried-mix-berries-clean.jpg',
    badgeText: 'Outlets & Fast Courier Near Me · Kathmandu & Nepal',
    metaTitle: 'Dried Mix Berries Near Me Kathmandu (Rs. 650) | NaturesMud Nepal',
    metaDescription:
      'Searching for Dried Mix Berries near me in Kathmandu? Order Rs. 650 100g Glass Jar direct from Sitapaila HQ, Valley outlets & 24h Cash on Delivery.',
    keywords: [
      'dried mix berries near me',
      'dried mix berries near me kathmandu',
      'mixed berries store near me kathmandu',
      'dried berries near me lalitpur',
    ],
    h1: 'Dried Mix Berries Near Me in Kathmandu & Nepal — Stores & 24h Dispatch (Rs. 650)',
    heroSummary:
      'Looking for authentic, pure Dried Mix Berries near you in Kathmandu Valley or major Nepal cities? Grab NaturesMud Dried Mix Berries (100 GM Glass Jar at Rs. 650) via Sitapaila HQ, partner outlets, or fast 24h doorstep Cash on Delivery.',
    localDeliveryPitch:
      'Direct dispatch near Sitapaila, Kalanki, Gongabu Arya Complex, Kupondol, Kapan, Chabahil, Pokhara, Hetauda & Surkhet.',
    benefitCards: [
      { title: 'Sealed Glass Jar vs Loose Market Bins', desc: 'Avoid damp, sugar-glazed loose market berries; get tamper-sealed glass jar freshness near you.' },
      { title: 'Verified Store & WhatsApp Dispatch', desc: 'Message +977-9713888002 with your ward or landmark for same/next-day Kathmandu rider delivery.' },
      { title: 'Multi-Use Family Berry Blend', desc: 'One jar covers kids tiffins (4+ yrs), mothers trail mix, gym smoothies & festive gifting.' },
      { title: 'COD, eSewa & Fonepay Ready', desc: 'Pay conveniently on delivery across Kathmandu, Lalitpur, Bhaktapur & all 77 Nepal districts.' },
    ],
    faqs: [
      {
        q: 'Where can I buy NaturesMud Dried Mix Berries near me in Kathmandu?',
        a: 'Order online or message +977-9713888002 for direct 24–48h dispatch from Sitapaila, Nagarjun-4 HQ, or check availability at partner outlets including Kids Kottage (Arya Complex, Kupondol, Kapan, Pokhara, Surkhet), Zero to Ten (Chabahil) & Baby Love (Hetauda).',
      },
      {
        q: 'Are Dried Mix Berries safe for toddlers under 4 years?',
        a: 'Whole dried berries can be a choking hazard for children under 4 years. For toddlers 12+ months (as advised by your pediatrician), soak 1 tbsp in warm water for 15 minutes and blend completely smooth into yogurt or porridge.',
      },
    ],
  },
  {
    slug: 'dates-powder',
    intent: 'price-in-nepal',
    routeSlug: 'dates-powder-price-in-nepal',
    productName: 'Dates Powder',
    nepaliName: 'खजुरको धुलो (छोहडा पाउडर)',
    price: 400,
    compareAtPrice: 400,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/nm-dates-jar.jpeg',
    productImage: '/products/nm-dates-jar.jpeg',
    badgeText: '#1 Bestseller · 0% Refined Sugar',
    metaTitle: 'Dates Powder Price in Nepal (Rs. 400 / 100g) | NatureMud',
    metaDescription:
      'Buy 100% pure Dates Powder (Khajur ko Dhulo) at Rs. 400 per 100g Glass Jar in Nepal. 0% white sugar sweetener for baby lito, kheer & milk. COD.',
    keywords: [
      'dates powder price in nepal',
      'khajur ko dhulo price nepal',
      'natural sweetener for baby lito nepal',
      'chhokada powder nepal',
      'dates powder 100g nepal',
    ],
    h1: 'Dates Powder Price in Nepal (Rs. 400 / 100 GM Glass Jar) — Khajur ko Dhulo',
    heroSummary:
      'Order NatureMud 100% pure Dates Powder (100 GM Glass Jar — Rs. 400), finely cold-milled from whole pitted dates with zero cane sugar, zero jaggery dilution, and zero preservatives — dispatched nationwide across all 77 districts of Nepal.',
    localDeliveryPitch:
      'Fast 24–48h dispatch from Sitapaila HQ across Kathmandu Valley (Rs. 100) and 2–4 day express courier across Pokhara, Chitwan, Butwal, Biratnagar & all 77 districts (FREE over Rs. 3,000).',
    benefitCards: [
      { title: 'True Rs. 400 / 100 GM Value', desc: 'Finely milled from whole seedless dates with 0% palm jaggery fillers or synthetic maltodextrin.' },
      { title: 'Cane-Sugar Replacement for Lito & Kheer', desc: 'Stirs smoothly into hot milk, suji lito, jaulo, oats, and tea without crystallizing or clumping.' },
      { title: 'Naturally Occurring Potassium & Fiber', desc: 'Whole-fruit nutrition retaining iron, magnesium, and natural caramel sweetness.' },
      { title: 'Airtight Food-Grade Glass Jar', desc: 'Protects moisture-sensitive dates powder during humid monsoon months in Nepal.' },
    ],
    faqs: [
      {
        q: 'What is the price of Dates Powder in Nepal?',
        a: 'NatureMud 100% pure Dates Powder (100 GM Airtight Glass Jar) costs Rs. 400 in Nepal, with Rs. 100 delivery inside Kathmandu Valley, Rs. 150 outside Valley, and FREE nationwide delivery on orders of Rs. 3,000+.',
      },
      {
        q: 'From what age can I add Dates Powder to baby food in Nepal?',
        a: 'Once a baby is ready for natural fruit sweetness alongside complementary foods (typically 8+ months, as advised by your pediatrician), a 1/2 teaspoon stirs into warm lito, suji kheer, or mashed banana — never use raw honey under 12 months.',
      },
    ],
  },
  {
    slug: 'dates-powder',
    intent: 'in-kathmandu',
    routeSlug: 'dates-powder-in-kathmandu',
    productName: 'Dates Powder',
    nepaliName: 'खजुरको धुलो (छोहडा पाउडर)',
    price: 400,
    compareAtPrice: 400,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/nm-dates-jar.jpeg',
    productImage: '/products/nm-dates-jar.jpeg',
    badgeText: 'Kathmandu Valley 24h Home Dispatch',
    metaTitle: 'Dates Powder in Kathmandu (Rs. 400) | 24h COD | NatureMud',
    metaDescription:
      'Buy 100% pure Dates Powder (Khajur ko Dhulo) in Kathmandu at Rs. 400 (100g Glass Jar). 24–48h dispatch from Sitapaila HQ across Valley with COD.',
    keywords: [
      'dates powder in kathmandu',
      'buy khajur powder kathmandu',
      'dates powder price lalitpur bhaktapur',
      'sugar free baby sweetener kathmandu',
    ],
    h1: 'Buy Dates Powder in Kathmandu, Lalitpur & Bhaktapur — Rs. 400 (Glass Jar)',
    heroSummary:
      'Get 100% pure NatureMud Dates Powder (100 GM Glass Jar — Rs. 400) delivered within 24–48 hours from our Sitapaila, Nagarjun-4 Kathmandu dispatch center to homes across Kathmandu, Lalitpur, and Bhaktapur.',
    localDeliveryPitch:
      'Same/next-day Kathmandu Valley delivery across Sitapaila, Swayambhu, Kalanki, Gongabu, Lazimpat, New Baneshwor, Patan, Kupondole & Bhaktapur.',
    benefitCards: [
      { title: '24–48h Kathmandu Dispatch', desc: 'Delivered directly from Sitapaila HQ or stocked via partner outlets across Kathmandu Valley.' },
      { title: 'Zero White Sugar & Zero Flow Agents', desc: 'Ideal daily sugar swap for morning coffee, milk, homemade cookies, and toddler kheer.' },
      { title: 'WhatsApp & QR Ordering', desc: 'Pay via Cash on Delivery (COD), FonePay QR, eSewa, Khalti, or WhatsApp (+977-9713888002).' },
      { title: 'Pairs Perfectly with Banana & Potato Powders', desc: 'Combine Dates Powder with Banana, Sweet Potato & Almonds to qualify for FREE Rs. 3,000+ delivery.' },
    ],
    faqs: [
      {
        q: 'How fast is Dates Powder delivery inside Kathmandu Valley?',
        a: 'Orders across Kathmandu, Lalitpur, and Bhaktapur ship from Sitapaila, Nagarjun-4 and arrive within 24–48 hours (Rs. 100 fee, or FREE when your cart totals Rs. 3,000+).',
      },
      {
        q: 'Why does pure Dates Powder clump slightly if exposed to humid air?',
        a: 'Because we add zero anti-caking silicon dioxide or wheat starch fillers, pure fruit sugars absorb kitchen steam if left open — simply seal the glass jar tightly and use a dry spoon.',
      },
    ],
  },
  {
    slug: 'dried-blueberries',
    intent: 'price-in-nepal',
    routeSlug: 'dried-blueberries-price-in-nepal',
    productName: 'Dried Blueberries',
    nepaliName: 'सुकाएको निलो ऐँसेलु (ब्लुबेरी)',
    price: 650,
    compareAtPrice: 650,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/nm-blueberry-jar.jpeg',
    productImage: '/products/nm-blueberry-jar.jpeg',
    badgeText: 'Top Revenue Bestseller · Whole Plump Berries',
    metaTitle: 'Dried Blueberries Price in Nepal (Rs. 650) | NatureMud',
    metaDescription:
      'Buy whole Dried Blueberries at Rs. 650 per 100g Glass Jar in Nepal. antioxidant-rich whole berry snack for yogurt, oats & smoothies. 77-district COD.',
    keywords: [
      'dried blueberries price in nepal',
      'buy blueberries in kathmandu',
            'dried blueberries 100g nepal',
    ],
    h1: 'Dried Blueberries Price in Nepal (Rs. 650 / 100 GM Glass Jar) — Whole Pure Berries',
    heroSummary:
      'Shop NatureMud plump Dried Blueberries (100 GM Glass Jar — Rs. 650) with zero high-fructose corn syrup and zero sulfites. Popular across Kathmandu, Pokhara, and nationwide Nepal for overnight oats, baking, and antioxidant snacking.',
    localDeliveryPitch:
      '24–48h Kathmandu Valley dispatch (Rs. 100) and 2–4 day express courier across Pokhara, Chitwan, Butwal, Biratnagar & all 77 districts (FREE over Rs. 3,000).',
    benefitCards: [
      { title: 'Whole Deep-Purple Berries (Rs. 650)', desc: 'Naturally rich in dietary anthocyanins without artificial purple dyes or sugar glazes.' },
      { title: 'Zero High-Fructose Syrup Coating', desc: 'Honest whole blueberries suited for clean snacking, muesli, yogurt bowls, and pancakes.' },
      { title: 'Airtight Glass Jar Protection', desc: 'Keeps berries chewy, aromatic, and protected from transit crushing or humidity.' },
      { title: 'Nationwide COD & FonePay QR', desc: 'Pay comfortably with Cash on Delivery, eSewa, Khalti, or FonePay anywhere in Nepal.' },
    ],
    faqs: [
      {
        q: 'What is the price of Dried Blueberries in Nepal?',
        a: 'NatureMud Dried Blueberries (100 GM Glass Jar) is priced at Rs. 650 in Nepal, delivered across Kathmandu Valley in 24–48 hours and outside Valley in 2–4 business days.',
      },
      {
        q: 'How do people use Dried Blueberries in everyday Nepali breakfasts?',
        a: 'Stir them directly into plain dahi/curd, overnight chia oats, suji halwa, homemade muffins, or soak briefly in warm water to mash into toddler pancakes.',
      },
    ],
  },
  {
    slug: 'dried-prunes',
    intent: 'price-in-nepal',
    routeSlug: 'dried-prunes-price-in-nepal',
    productName: 'Premium Dried Prunes',
    nepaliName: 'सुकेको आरुबखडा (प्रुन्स)',
    price: 495,
    compareAtPrice: 595,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/dried-prunes.jpg',
    productImage: '/products/dried-prunes.jpg',
    badgeText: 'Natural Fiber Support · Pitted & Tender',
    metaTitle: 'Dried Prunes Price in Nepal (Rs. 495 / 100g) | NatureMud',
    metaDescription:
      'Buy pitted Premium Dried Prunes at Rs. 495 per 100g Glass Jar in Nepal. 0% added sugar, rich in soluble fiber & sorbitol for gentle digestive regularity.',
    keywords: [
      'dried prunes price in nepal',
      'prunes for constipation kathmandu',
      'buy pitted prunes online nepal',
      'dried plums nepal 100g',
    ],
    h1: 'Premium Dried Prunes Price in Nepal (Rs. 495 / 100 GM Glass Jar)',
    heroSummary:
      'Order tender, pitted NatureMud Premium Dried Prunes (100 GM Glass Jar — Rs. 495, MRP Rs. 595) in Nepal. Naturally rich in soluble fiber, prebiotic sorbitol, and vitamin K for gentle everyday digestive comfort across all ages.',
    localDeliveryPitch:
      '24–48h Kathmandu Valley dispatch from Sitapaila HQ (Rs. 100) and 2–4 day express delivery nationwide with Cash on Delivery.',
    benefitCards: [
      { title: 'Whole Pitted Prunes (Rs. 495 / 100 GM)', desc: 'Naturally sweet dried plums with zero potassium sorbate or sulfur preservatives.' },
      { title: 'Gentle Digestive Regularity', desc: 'Soluble fruit fiber plus natural sorbitol support comfortable digestion for adults, seniors, and expecting moms.' },
      { title: 'Baby & Toddler Puree Friendly (8M+)', desc: 'Soak 2 pitted prunes in warm water for 15 mins and puree smooth as advised by your pediatrician.' },
      { title: 'Resealed Glass Jar Hygiene', desc: 'Preserves soft chewy texture without sticky sugar coating.' },
    ],
    faqs: [
      {
        q: 'What is the price of Dried Prunes in Nepal?',
        a: 'NatureMud Premium Dried Prunes (100 GM Glass Jar) costs Rs. 495 in Nepal (compare-at price Rs. 595) with fast delivery in Kathmandu and all 77 districts.',
      },
      {
        q: 'Can pregnant women or elders eat Dried Prunes daily?',
        a: 'Yes, whole prunes are widely favored as a gentle fiber-rich fruit snack (start with 2–4 prunes alongside plenty of drinking water); consult your clinician for individualized dietary advice.',
      },
    ],
  },
  {
    slug: 'moringa-leaf-powder',
    intent: 'price-in-nepal',
    routeSlug: 'moringa-powder-price-in-nepal',
    productName: 'Moringa Leaf Powder',
    nepaliName: 'सजिवन पातको पाउडर (मोरिङ्गा)',
    price: 690,
    compareAtPrice: 750,
    weight: '200 GM',
    packing: 'Glass Jar',
    posterImage: '/products/moringa-leaf-powder.jpg',
    productImage: '/products/moringa-leaf-powder.jpg',
    badgeText: 'Shade-Dried Terai Greens · 200 GM Jar',
    metaTitle: 'Moringa Powder Price in Nepal (Rs. 690 / 200g) | NatureMud',
    metaDescription:
      'Buy 100% pure shade-dried Moringa Leaf Powder (Sajiwan Patta) at Rs. 690 per 200g Glass Jar in Nepal. Zero stem fillers, rich in plant iron & calcium.',
    keywords: [
      'moringa powder price in nepal',
      'sajiwan patta powder kathmandu',
      'organic moringa leaf powder 200g nepal',
      'moringa oleifera nepal',
    ],
    h1: 'Moringa Leaf Powder Price in Nepal (Rs. 690 / 200 GM Glass Jar) — Sajiwan Patta',
    heroSummary:
      'Get vibrant shade-dried NatureMud Moringa Leaf Powder (200 GM Glass Jar — Rs. 690) sourced from Chitwan & Terai harvests. 100% de-stemmed leaf flour with zero cheap stem bulking or synthetic chlorophyll dyes.',
    localDeliveryPitch:
      '24–48h dispatch across Kathmandu Valley (Rs. 100) and 2–4 day delivery across Pokhara, Chitwan, Butwal, Biratnagar & 77 districts.',
    benefitCards: [
      { title: 'Double Pack Value (200 GM / Rs. 690)', desc: 'Just Rs. 345 per 100g of shade-dried Nepali Moringa oleifera leaves packed in glass.' },
      { title: 'Shade-Dried to Protect Chlorophyll', desc: 'No harsh sun-bleaching — bright earthy green leaf aroma for morning detox shots, dal & smoothies.' },
      { title: 'Zero Stem Dilution or Fillers', desc: 'Sieved finely from clean Sajiwan leaves so every half-teaspoon dissolves cleanly in warm water or lemon juice.' },
      { title: 'Plant Iron, Calcium & Antioxidant Density', desc: 'Daily green scoop favored by families, fitness enthusiasts, and plant-based households.' },
    ],
    faqs: [
      {
        q: 'What is the price of Moringa Powder in Nepal?',
        a: 'NatureMud shade-dried Moringa Leaf Powder comes in a large 200 GM Glass Jar priced at Rs. 690 (Rs. 345 per 100g), shipped nationwide across Nepal.',
      },
      {
        q: 'How should I consume Moringa Leaf Powder daily?',
        a: 'Mix 1/2 to 1 teaspoon into warm lemon water, morning green smoothies, dal, soup, or fresh roti atta dough — never expose dry powder directly to dry heat frying.',
      },
    ],
  },
  {
    slug: 'pure-mountain-himalayan-shilajit-resin',
    intent: 'price-in-nepal',
    routeSlug: 'shilajit-price-in-nepal',
    productName: 'Pure Himalayan Shilajit Resin',
    nepaliName: 'शुद्ध हिमालयन शिलाजित रेजिन',
    price: 1995,
    compareAtPrice: 1995,
    weight: '20 GM',
    packing: 'Glass Jar',
    posterImage: '/products/nm-shilajit-jar.jpeg',
    productImage: '/products/nm-shilajit-jar.jpeg',
    badgeText: 'High-Altitude Resin · Adults Only (80 Servings)',
    metaTitle: 'Pure Shilajit Price in Nepal (Rs. 1,995 / 20g) | NatureMud',
    metaDescription:
      'Buy original purified Himalayan Shilajit Resin at Rs. 1,995 per 20g Glass Jar in Nepal (~80 adult servings). Zero fillers or starch. 77-district COD.',
    keywords: [
      'shilajit price in nepal',
      'original himalayan shilajit resin kathmandu',
      'pure salajit price nepal 20g',
      'himalayan shilajit nepal',
    ],
    h1: 'Pure Himalayan Shilajit Resin Price in Nepal (Rs. 1,995 / 20 GM UV Glass Jar)',
    heroSummary:
      'Order authentic, water-purified NatureMud Pure Himalayan Shilajit Resin (20 GM Glass Jar — Rs. 1,995) harvested from high-altitude rock crevices in Nepal. Strictly for non-pregnant, non-lactating adults (~80 daily servings).',
    localDeliveryPitch:
      '24–48h discreet dispatch inside Kathmandu Valley (Rs. 100) and 2–4 day express courier across Nepal with Cash on Delivery & FonePay QR.',
    benefitCards: [
      { title: 'Approx. 80 Daily Adult Servings', desc: 'At a pea-sized 250mg serving per day, one 20 GM glass jar delivers ~80 servings (approx. Rs. 25/day).' },
      { title: 'Home Solubility & Flame Checks', desc: 'Dissolves cleanly in warm water or milk with zero sandy residue and never ignites like wax or caramel.' },
      { title: 'True Sticky Rock Resin Form', desc: 'No cheap brown starch capsules or diluted dropper tinctures — firm glossy tar texture softening in warmth.' },
      { title: 'Clear Adult-Only Safety Boundaries', desc: 'Strictly for non-pregnant, non-lactating adults; avoid in children, pregnancy, breastfeeding, or gout/high uric acid.' },
    ],
    faqs: [
      {
        q: 'What is the price of original Himalayan Shilajit Resin in Nepal?',
        a: 'NatureMud Pure Himalayan Shilajit Resin (20 GM Glass Jar) is priced at Rs. 1,995 in Nepal, providing approximately 80 pea-sized adult servings with fast 77-district COD.',
      },
      {
        q: 'Who should avoid consuming Himalayan Shilajit Resin?',
        a: 'Children, teenagers under 18, pregnant women, breastfeeding/nursing mothers, and individuals with gout, high uric acid, or iron overload conditions must avoid Shilajit.',
      },
    ],
  },
];

export function getProductLocalSeoVariant(
  slug: TargetProductSlug,
  intent: SeoIntentKey
): ProductLocalSeoVariant {
  const found = PRODUCT_LOCAL_SEO_VARIANTS.find(
    (v) => v.slug === slug && v.intent === intent
  );
  if (!found) {
    throw new Error(`Missing SEO config for ${slug} / ${intent}`);
  }
  return found;
}

export function buildLocalSeoMetadata(variant: ProductLocalSeoVariant): Metadata {
  const canonicalUrl = `${siteConfig.url}/${variant.routeSlug}`;
  const absoluteImg = variant.posterImage.startsWith('http')
    ? variant.posterImage
    : `${siteConfig.url}${variant.posterImage}`;
  const rawTitle = variant.metaTitle.replace(/\|\s*Natures?Mud(?:\s+Nepal)?/gi, '| NatureMud');
  const finalTitle =
    rawTitle.length <= 60
      ? rawTitle
      : `${variant.productName} | ${
          variant.intent === 'in-kathmandu'
            ? 'Kathmandu'
            : variant.intent === 'near-me-kathmandu'
              ? 'Near Me Kathmandu'
              : 'Price in Nepal'
        } | NatureMud`.slice(0, 60);
  const rawDesc = variant.metaDescription;
  const finalDesc = rawDesc.length <= 155 ? rawDesc : `${rawDesc.slice(0, 152).trim()}...`;

  return {
    title: {
      absolute: finalTitle,
    },
    description: finalDesc,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en-NP': canonicalUrl,
        'ne-NP': canonicalUrl,
        'x-default': canonicalUrl,
      },
    },
    openGraph: {
      title: finalTitle,
      description: finalDesc,
      url: canonicalUrl,
      type: 'website',
      siteName: 'NatureMud',
      locale: 'en_NP',
      images: [{ url: absoluteImg, width: 1200, height: 900, alt: variant.h1 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: finalTitle,
      description: finalDesc,
      images: [absoluteImg],
    },
  };
}
