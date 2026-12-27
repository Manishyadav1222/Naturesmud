import { products } from '@/lib/data/products';
import { PRODUCT_SEO_DOSSIERS } from '@/lib/data/product-seo-dossier';

export const DARAZ_STORE_CONFIG = {
  sellerId: '900349696215',
  shortCode: 'NPDZSE4TUP',
  storeUrl: 'https://www.daraz.com.np/shop/gj2hnpg4',
  markupMultiplier: 1.2, // +20% above direct website pricing
};

export interface DarazFullSkuListing {
  skuIndex: number;
  slug: string;
  sellerSku: string;
  sellerId: string;
  shortCode: string;
  storeUrl: string;
  officialLabelName: string;
  cleanProductName: string;
  nepaliNameDevanagari: string;
  nepaliNameRoman: string;
  darazTitle: string;
  darazCategoryPath: string;
  brandName: string;
  websitePriceNpr: number;
  retailPriceNpr: number;
  compareAtPriceNpr: number;
  netWeight: string;
  packingType: string;
  shelfLife: string;
  originBelt: string;
  shippingPackageWeightKg: number;
  packageDimensionsCm: string;
  financialBreakdown: {
    websitePriceNpr: number;
    retailPriceNpr: number;
    darazCommissionRatePct: number;
    darazCommissionNpr: number;
    vatOnCommissionNpr: number;
    paymentFeeNpr: number;
    packagingCostNpr: number;
    totalDeductionsNpr: number;
    netEstimatedPayoutNpr: number;
    estimatedNetMarginPercent: number;
  };
  shortHighlights: string[];
  searchKeywords: string[];
  primaryImageUrl: string;
  galleryImageUrls: string[];
  htmlDescription: string;
  canonicalStorefrontUrl: string;
  isBabyWeaning: boolean;
}

const BASE_URL = 'https://naturesmud.com';

const DARAZ_CATEGORY_PATHS: Record<string, string> = {
  powders: 'Groceries > Breakfast, Choco & Snacks > Superfoods & Nutritional Powders',
  'baby-powders': 'Mother & Baby > Feeding > Baby & Toddler Food > Cereal & Porridge',
  'dried-fruits': 'Groceries > Canned, Dry & Packaged Foods > Dried Fruits & Raisins',
  nuts: 'Groceries > Canned, Dry & Packaged Foods > Nuts & Seeds',
  seeds: 'Groceries > Canned, Dry & Packaged Foods > Nuts & Seeds',
  oils: 'Groceries > Cooking Ingredients > Cooking Oils > Coconut Oil',
  'salts-spices': 'Groceries > Cooking Ingredients > Salt & Spices > Rock Salt',
  supplements: 'Health & Beauty > Food Supplements > Well Being > Herbal Supplements',
};

/**
 * Clean, search-first product naming per owner instruction:
 * Do NOT start titles with "NaturesMud" or filler adjectives like "Premium" / "Pure Mountain Himalayan".
 * Lead directly with searchable keywords (e.g., Dried Blueberries, Raw Almonds, Dried Prunes, Amla Powder).
 */
const DARAZ_SEO_PROFILES: Record<
  string,
  { cleanName: string; dev: string; rom: string; usp: string; extraKeywords?: string[] }
> = {
  'dried-prunes': {
    cleanName: 'Dried Prunes',
    dev: 'सुकेको आलुबखडा / प्रुन्स',
    rom: 'Sukeko Alubukhara',
    usp: 'Seedless Sun-Dried Plums for Digestion & Constipation Relief (0% Added Sugar)',
    extraKeywords: ['prunes', 'dried prunes', 'alubukhara', 'constipation relief food nepal', 'pitted prunes 100g'],
  },
  'amla-powder': {
    cleanName: 'Amla Powder',
    dev: 'अमला पाउडर / अमलाको धुलो',
    rom: 'Amala ko Dhulo',
    usp: '100% Pure Indian Gooseberry Vitamin C Powder for Immunity, Hair & Skin',
    extraKeywords: ['amla powder', 'amala', 'indian gooseberry powder', 'hair fall amla powder', 'vitamin c powder'],
  },
  'dried-blueberries': {
    cleanName: 'Dried Blueberries',
    dev: 'सुकाएको ब्लुबेरी',
    rom: 'Blueberries',
    usp: 'Sun-Dried Whole Berries Rich in Antioxidants',
    extraKeywords: ['blueberries', 'dried blueberries', 'blueberry price in nepal', 'antioxidant berries'],
  },
  'raw-himalayan-almonds': {
    cleanName: 'Raw Almonds',
    dev: 'काँचो बदाम',
    rom: 'Kacho Badam',
    usp: 'Whole Sweet Unroasted Almond Kernels in Glass Jar',
    extraKeywords: ['almonds', 'raw almonds', 'badam', 'kagaji badam', 'almond 200g'],
  },
  'roasted-almonds': {
    cleanName: 'Roasted Almonds',
    dev: 'भुटेको बदाम',
    rom: 'Bhuteko Badam',
    usp: 'Dry-Roasted Crunchy Salted Almonds in Glass Jar',
    extraKeywords: ['almonds', 'roasted almonds', 'bhuteko badam', 'salted almonds'],
  },
  'premium-cashewnuts': {
    cleanName: 'Raw Cashew Nuts',
    dev: 'काँचो काजु',
    rom: 'Kacho Kaju',
    usp: 'Whole Jumbo W240 Grade Unsalted Cashews in Glass Jar',
    extraKeywords: ['cashew nuts', 'kaju', 'raw cashew w240', 'kaju price in nepal'],
  },
  'roasted-cashewnuts': {
    cleanName: 'Roasted Cashew Nuts',
    dev: 'भुटेको काजु',
    rom: 'Bhuteko Kaju',
    usp: 'Oil-Free Dry-Roasted & Lightly Salted Whole Cashews in Glass Jar',
    extraKeywords: ['roasted cashew', 'bhuteko kaju', 'salted kaju', 'cashew nuts'],
  },
  'premium-pistachio-roasted-salted': {
    cleanName: 'Roasted & Salted Pistachios',
    dev: 'भुटेको नुनिलो पिस्ता',
    rom: 'Bhuteko Pista',
    usp: 'Jumbo Naturally Open Roasted Pista with Pink Salt in Glass Jar',
    extraKeywords: ['pistachio', 'pista', 'roasted pista', 'salted pistachios 200g'],
  },
  'macadamia-nuts': {
    cleanName: 'Macadamia Nuts',
    dev: 'म्याकाडामिया नट्स',
    rom: 'Whole Macadamia Kernels',
    usp: 'Raw Creamy Whole Macadamia Nuts for Keto & Healthy Snacking',
    extraKeywords: ['macadamia nuts', 'keto nuts nepal', 'whole macadamia 200g'],
  },
  'superfood-trail-mix': {
    cleanName: 'Mixed Dry Fruits & Nuts Trail Mix',
    dev: 'मिक्स ड्राइ नट्स',
    rom: 'Mix Dry Nuts & Seeds',
    usp: 'Almonds, Cashews, Pistachios, Seeds & Berries Daily Energy Blend',
    extraKeywords: ['mixed dry fruits', 'trail mix', 'mix nuts', 'dry fruits mix nepal'],
  },
  'banana-powder': {
    cleanName: 'Banana Powder',
    dev: 'केराको धुलो',
    rom: 'Kera ko Dhulo',
    usp: 'Dehydrated Raw Banana Powder for Baby Lito, Porridge & Smoothies (0% Sugar)',
    extraKeywords: ['banana powder', 'kera ko dhulo', 'baby lito powder', 'raw banana powder'],
  },
  'moringa-leaf-powder': {
    cleanName: 'Moringa Leaf Powder',
    dev: 'शीतलचिनी (सजिवन) पातको धुलो',
    rom: 'Shitalchini / Sajyun ko Dhulo',
    usp: 'Shade-Dried Green Superfood Leaf Powder in Glass Jar',
    extraKeywords: ['moringa powder', 'shitalchini powder', 'sajyun powder', 'moringa leaf'],
  },
  'freeze-dried-avocado-powder': {
    cleanName: 'Avocado Powder',
    dev: 'एभोकाडो पाउडर',
    rom: 'Freeze Dried Avocado Powder',
    usp: 'Real Fruit Avocado Powder Rich in Healthy Fats & Fiber',
    extraKeywords: ['avocado powder', 'freeze dried avocado', 'ghiufal powder'],
  },
  'strawberry-powder': {
    cleanName: 'Strawberry Powder',
    dev: 'स्ट्रबेरी पाउडर',
    rom: 'Freeze Dried Strawberry Powder',
    usp: '100% Real Fruit Powder for Smoothies, Milkshakes & Baking',
    extraKeywords: ['strawberry powder', 'freeze dried strawberry', 'fruit baking powder'],
  },
  'dry-figs-anjeer': {
    cleanName: 'Dry Figs (Anjeer)',
    dev: 'सुकाएको अन्जीर',
    rom: 'Sukeko Anjeer',
    usp: 'Whole Sun-Dried Sweet Figs High in Fiber & Iron in Glass Jar',
    extraKeywords: ['dry figs', 'anjeer', 'sukeko anjeer', 'dried figs 200g'],
  },
  'makhana-fox-nuts': {
    cleanName: 'Makhana (Fox Nuts)',
    dev: 'हिमाली मखाना',
    rom: 'Phool Makhana',
    usp: 'Lightweight Roasted Puffed Lotus Seeds High in Calcium & Protein',
    extraKeywords: ['makhana', 'fox nuts', 'phool makhana', 'lotus seeds'],
  },
  'dehydrated-mango': {
    cleanName: 'Dried Mango Slices',
    dev: 'सुकाएको आँप',
    rom: 'Sukako Aap (Dehydrated Mango)',
    usp: 'Naturally Sweet Mango Slices with 0% Added Sugar & No Preservatives',
    extraKeywords: ['dried mango', 'dehydrated mango', 'sukako aap', 'mango slices'],
  },
  'dehydrated-pineapple': {
    cleanName: 'Dried Pineapple Rings',
    dev: 'सुकाएको भुइँकटहर',
    rom: 'Sukako Bhuikatahar (Dehydrated Pineapple)',
    usp: 'Sun-Dried Chewy Pineapple Rings (0% Added Sugar)',
    extraKeywords: ['dried pineapple', 'dehydrated pineapple', 'pineapple rings'],
  },
  'dehydrated-apple': {
    cleanName: 'Dried Apple Rings',
    dev: 'सुकाएको हिमाली स्याउ',
    rom: 'Sukako Syau (Dehydrated Apple)',
    usp: 'Mustang & Jumla Crispy Dehydrated Apple Rings (0% Sugar)',
    extraKeywords: ['dried apple', 'dehydrated apple', 'apple chips', 'syau ko sukuti'],
  },
  'dehydrated-coconut-chips': {
    cleanName: 'Dehydrated Coconut Chips',
    dev: 'सुकाएको नरिवल चिप्स',
    rom: 'Nariwal Chips (Coconut Flakes)',
    usp: 'Crispy Natural Coconut Flakes Healthy Tiffin Snack',
    extraKeywords: ['coconut chips', 'dried coconut flakes', 'nariwal chips'],
  },
  'dehydrated-papaya': {
    cleanName: 'Dried Papaya Slices',
    dev: 'सुकाएको मेवा',
    rom: 'Sukako Mewa (Dehydrated Papaya)',
    usp: 'Solar-Dehydrated Sweet Papaya Digestive Fruit Snack (0% Sugar)',
    extraKeywords: ['dried papaya', 'dehydrated papaya', 'sukako mewa'],
  },
  'dried-cranberries': {
    cleanName: 'Dried Cranberries',
    dev: 'सुकाएको क्र्यानबेरी',
    rom: 'Whole Cranberries',
    usp: 'Sun-Dried Whole Berries Rich in Vitamin C & Antioxidants in Glass Jar',
    extraKeywords: ['cranberries', 'dried cranberries', 'cranberry 100g'],
  },
  'dates-powder': {
    cleanName: 'Dates Powder',
    dev: 'खजुरको धुलो',
    rom: 'Khajoor ko Dhulo',
    usp: 'Unrefined Natural Date Sugar Substitute for Baby Lito, Porridge & Milk',
    extraKeywords: ['dates powder', 'khajoor ko dhulo', 'baby sugar substitute', 'dry dates powder'],
  },
  'beetroot-powder': {
    cleanName: 'Beetroot Powder',
    dev: 'चुकन्दरको धुलो',
    rom: 'Chukandar ko Dhulo',
    usp: '100% Pure Dehydrated Red Beetroot Powder for Drinks, Roti & Smoothies',
    extraKeywords: ['beetroot powder', 'chukandar ko dhulo', 'chukandar powder'],
  },
  'himalayan-pink-salt': {
    cleanName: 'Himalayan Pink Salt',
    dev: 'हिमाली गुलाबी नुन (सिधे नुन)',
    rom: 'Sidhe Noon / Sendha Namak',
    usp: 'Unrefined Natural Mineral Rock Salt Crystals in Glass Jar',
    extraKeywords: ['himalayan pink salt', 'sidhe noon', 'sindhe noon', 'pink salt', 'sendha namak'],
  },
  'pure-himalayan-black-salt-bire-noon': {
    cleanName: 'Black Salt (Bire Noon)',
    dev: 'हिमाली बिरे नुन',
    rom: 'Bire Noon / Kala Namak',
    usp: 'Traditional Roasted Digestive Rock Salt Powder in Glass Jar',
    extraKeywords: ['black salt', 'bire noon', 'kala namak', 'bire nun'],
  },
  'chia-seeds': {
    cleanName: 'Chia Seeds',
    dev: 'चिया सिड्स',
    rom: 'Chia Dana',
    usp: 'High-Fiber Omega-3 Raw Black Chia Superfood Seeds (300 GM Pack)',
    extraKeywords: ['chia seeds', 'chia dana', 'weight loss seeds', 'omega 3 chia seeds'],
  },
  'pumpkin-seeds': {
    cleanName: 'Pumpkin Seeds',
    dev: 'फर्सीको बिया',
    rom: 'Pharsi ko Biya (Green Pepitas)',
    usp: 'Raw Green Pepitas Rich in Plant Protein, Zinc & Magnesium',
    extraKeywords: ['pumpkin seeds', 'pharsi ko biya', 'green pepitas', 'raw pumpkin seeds'],
  },
  'virgin-coconut-oil-500ml': {
    cleanName: 'Extra Virgin Coconut Oil (500ml)',
    dev: 'एक्स्ट्रा भर्जिन नरिवलको तेल',
    rom: 'Nariwal ko Tel',
    usp: 'Cold-Pressed Unrefined Edible Coconut Oil in Wide-Mouth Glass Jar',
    extraKeywords: ['virgin coconut oil', 'coconut oil 500ml', 'nariwal ko tel', 'cold pressed coconut oil'],
  },
  'virgin-coconut-oil-180ml': {
    cleanName: 'Virgin Coconut Oil (180ml)',
    dev: 'भर्जिन नरिवलको तेल',
    rom: 'Baby Massage Nariwal ko Tel',
    usp: 'Cold-Pressed Pure Edible Oil for Baby Massage, Skin & Hair in Glass Jar',
    extraKeywords: ['coconut oil 180ml', 'baby massage coconut oil', 'virgin coconut oil', 'nariwal ko tel'],
  },
  'carrot-powder': {
    cleanName: 'Carrot Powder',
    dev: 'गाजरको धुलो',
    rom: 'Gajar ko Dhulo',
    usp: 'Dehydrated Carrot Powder Rich in Beta-Carotene for Baby Porridge & Soups',
    extraKeywords: ['carrot powder', 'gajar ko dhulo', 'baby carrot powder'],
  },
  'sweet-potato-powder': {
    cleanName: 'Sweet Potato Powder',
    dev: 'सखरखण्डको धुलो',
    rom: 'Sakarkhanda ko Dhulo',
    usp: '100% Pure Sweet Potato Flour for Baby Lito, Porridge & Pancakes',
    extraKeywords: ['sweet potato powder', 'sakarkhanda ko dhulo', 'baby weaning porridge'],
  },
  'pure-mountain-himalayan-shilajit-resin': {
    cleanName: 'Himalayan Shilajit Resin',
    dev: 'शुद्ध हिमाली शिलाजीत रेजिन',
    rom: 'Shilajit Resin (20 GM Glass Jar)',
    usp: 'High-Altitude Sun-Purified Shilajit Resin Rich in Fulvic Acid & Minerals',
    extraKeywords: ['shilajit', 'shilajit resin', 'himalayan shilajit', 'original shilajit nepal'],
  },
  'flax-seeds': {
    cleanName: 'Flax Seeds (Alash)',
    dev: 'आलसको दाना',
    rom: 'Alash ko Dana / Alsi',
    usp: 'Raw Whole Brown Flax Seeds Rich in Omega-3 & Fiber in Glass Jar',
    extraKeywords: ['flax seeds', 'alash', 'alsi', 'alash ko dana'],
  },
  'kiwi-chips': {
    cleanName: 'Kiwi Chips',
    dev: 'किवि चिप्स',
    rom: 'Sukako Kiwi Slices',
    usp: '0% Added Sugar Crispy Dehydrated Nepali Kiwi Slices Standup Ziplock Pouch',
    extraKeywords: ['kiwi chips', 'dehydrated kiwi', 'sukako kiwi', 'dried kiwi nepal'],
  },
  'pumpkin-powder': {
    cleanName: 'Pumpkin Powder',
    dev: 'फर्सी पाउडर',
    rom: 'Pharsi ko Dhulo',
    usp: '100% Pure Dehydrated Pumpkin Flour for Baby Lito (6M+), Soups & Pancakes',
    extraKeywords: ['pumpkin powder', 'pharsi powder', 'pharsi ko dhulo', 'baby pumpkin puree powder'],
  },
  'abc-powder': {
    cleanName: 'ABC Powder',
    dev: 'एबिसी पाउडर (स्याउ, चुकन्दर र गाजर)',
    rom: 'Apple Beetroot Carrot Powder',
    usp: '3-in-1 Miracle Juice Superfood Blend in Glass Jar with 0% Added Sugar',
    extraKeywords: ['abc powder', 'apple beetroot carrot powder', 'abc drink mix nepal', 'miracle juice powder'],
  },
  'dried-mix-berries': {
    cleanName: 'Dried Mix Berries',
    dev: 'सुकाएको मिक्स बेरी',
    rom: 'Dried Mix Berries Blend',
    usp: '5-Berry Blend (Strawberries, Blueberries, Raspberries & More) in Glass Jar',
    extraKeywords: ['dried mix berries', 'mixed berries', 'dried berries nepal', '5 berry blend nepal'],
  },
};

const BABY_WEANING_SLUGS = new Set([
  'dates-powder',
  'sweet-potato-powder',
  'banana-powder',
  'carrot-powder',
  'pumpkin-powder',
  'abc-powder',
  'beetroot-powder',
  'freeze-dried-avocado-powder',
  'strawberry-powder',
  'dried-prunes',
]);

export function getDarazAllListings(): DarazFullSkuListing[] {
  return products
    .filter((p) => p.isActive !== false && p.isPublished !== false)
    .map((p, index) => {
      const dossier = PRODUCT_SEO_DOSSIERS[p.slug];
      const seoProfile = DARAZ_SEO_PROFILES[p.slug] || {
        cleanName: p.name,
        dev: dossier?.nepaliNameDevanagari || p.name,
        rom: dossier?.nepaliNameRoman || p.name,
        usp: '100% Pure Single-Ingredient Whole Food with 0% Added Sugar',
        extraKeywords: [],
      };

      const officialName = p.official_label_name || p.name;
      const sellerSku = `NM-${p.slug.toUpperCase().replace(/-/g, '_')}`;

      let categoryPath = DARAZ_CATEGORY_PATHS[p.categorySlug] || DARAZ_CATEGORY_PATHS.powders;
      if (
        ['dates-powder', 'sweet-potato-powder', 'banana-powder', 'carrot-powder', 'pumpkin-powder', 'abc-powder'].includes(p.slug)
      ) {
        categoryPath = DARAZ_CATEGORY_PATHS['baby-powders'];
      } else if (p.slug === 'pure-mountain-himalayan-shilajit-resin') {
        categoryPath = DARAZ_CATEGORY_PATHS.supplements;
      }

      const packing = p.packing || 'Glass Jar';
      // Clean SEO Title — No "NaturesMud", No "Premium" prefix
      const rawTitle = `${seoProfile.cleanName} (${p.weight}) - ${seoProfile.rom} (${seoProfile.dev}) - ${seoProfile.usp}`;
      const darazTitle = rawTitle.slice(0, 250);

      // Shipping Weight & Box Dimensions
      let shippingWeightKg = 0.28;
      let dims = '8 x 8 x 11 cm';
      const weightUpper = (p.weight || '').toUpperCase();
      if (weightUpper.includes('200 GM') || weightUpper.includes('300 GM')) {
        shippingWeightKg = packing.toLowerCase().includes('glass') ? 0.48 : 0.36;
        dims = '9 x 9 x 13 cm';
      } else if (weightUpper.includes('500 ML')) {
        shippingWeightKg = 0.88;
        dims = '10 x 10 x 24 cm';
      } else if (weightUpper.includes('180 ML')) {
        shippingWeightKg = 0.42;
        dims = '8 x 8 x 14 cm';
      } else if (weightUpper.includes('20 GM')) {
        shippingWeightKg = 0.14;
        dims = '6 x 6 x 7 cm';
      } else if (packing.toLowerCase().includes('pouch')) {
        shippingWeightKg = 0.14;
        dims = '14 x 5 x 20 cm';
      }

      // Daraz Pricing = Website Price + 20%
      const websitePrice = Number(p.price);
      const retailPrice = Math.round(websitePrice * DARAZ_STORE_CONFIG.markupMultiplier);
      const websiteCompare = Number(p.compareAtPrice || p.mrp || websitePrice);
      const rawCompare =
        websiteCompare > websitePrice
          ? Math.round(websiteCompare * DARAZ_STORE_CONFIG.markupMultiplier)
          : Math.round(retailPrice * 1.15);
      const compareAtPrice = Math.max(rawCompare, retailPrice);

      // Daraz Fee Economics at +20% Daraz Price
      const commissionRatePct = p.slug === 'pure-mountain-himalayan-shilajit-resin' ? 12 : 9;
      const darazCommissionNpr = Math.round(retailPrice * (commissionRatePct / 100));
      const vatOnCommissionNpr = Math.round(darazCommissionNpr * 0.13);
      const paymentFeeNpr = Math.round(retailPrice * 0.015);
      const packagingCostNpr = packing.toLowerCase().includes('glass') ? 35 : 20;

      const totalDeductionsNpr = darazCommissionNpr + vatOnCommissionNpr + paymentFeeNpr + packagingCostNpr;
      const netEstimatedPayoutNpr = retailPrice - totalDeductionsNpr;
      const estimatedNetMarginPercent = Math.round((netEstimatedPayoutNpr / retailPrice) * 100);

      const primaryImageUrl = p.image?.startsWith('http') ? p.image : `${BASE_URL}${p.image}`;
      const galleryImageUrls = (p.images && p.images.length > 0 ? p.images : [p.image]).map((img) =>
        img.startsWith('http') ? img : `${BASE_URL}${img}`
      );

      const isBabyWeaning = BABY_WEANING_SLUGS.has(p.slug);
      const shelfLife = p.slug.includes('coconut-oil')
        ? '18 Months'
        : p.slug.includes('shilajit') || p.slug.includes('salt')
        ? '24 Months'
        : p.categorySlug === 'dried-fruits'
        ? '9-12 Months'
        : '12 Months';

      const noSugarRestricted = ['dried-blueberries', 'dried-cranberries', 'dried-mix-berries'].includes(p.slug) || p.slug === 'superfood-trail-mix';
      const purityTagline = noSugarRestricted
        ? '0% Preservatives, 0% Artificial Dyes'
        : '0% Added Sugar, 0% Preservatives, 0% Artificial Dyes';

      const shortHighlights = [
        `100% Pure ${seoProfile.cleanName} (${p.weight}) — Single-Ingredient Whole Food`,
        `Ingredients: ${(p.ingredients || [seoProfile.cleanName]).join(', ')} (${purityTagline})`,
        `Packaging & Quality: Sealed hygienically in ${packing} at our Sitapaila, Nagarjun-4, Kathmandu facility`,
        ...(p.benefits || []).slice(0, 2),
        isBabyWeaning
          ? p.baby_guidance ||
            'Suitable for family recipes and complementary baby feeding as advised by your pediatrician.'
          : `Daily Use: ${p.usage || 'Ready to incorporate into meals, drinks, and snacks.'}`,
      ].slice(0, 6);

      const searchKeywords = Array.from(
        new Set([
          seoProfile.cleanName.toLowerCase(),
          `${seoProfile.cleanName.toLowerCase()} nepal`,
          `${seoProfile.cleanName.toLowerCase()} price in nepal`,
          seoProfile.rom.toLowerCase(),
          seoProfile.dev,
          ...(seoProfile.extraKeywords || []),
          '100% pure healthy food nepal',
        ])
      );

      const nutritionRowsHtml = (p.nutrition || [])
        .map((n) => `<li><strong>${n.label}:</strong> ${n.value}</li>`)
        .join('\n    ');

      const cleanDescBody = (p.description || '')
        .replace(/Nature's Mud\s+/gi, '')
        .replace(/NaturesMud\s+/gi, '')
        .replace(/Premium\s+/gi, '');

      const htmlDescription = `<div style="font-family: Arial, sans-serif; color: #222222; line-height: 1.6;">
  <h2>${seoProfile.cleanName} (${p.weight})</h2>
  <p><strong>Nepali Name:</strong> ${seoProfile.dev} (${seoProfile.rom})</p>
  <p>${cleanDescBody}</p>
  <h3>Key Highlights</h3>
  <ul>
    ${shortHighlights.map((h) => `<li>${h}</li>`).join('\n    ')}
  </ul>
  <h3>Ingredients, Origin &amp; Packaging</h3>
  <ul>
    <li><strong>Ingredients:</strong> ${(p.ingredients || [seoProfile.cleanName]).join(', ')}</li>
    <li><strong>Net Weight:</strong> ${p.weight}</li>
    <li><strong>Packaging:</strong> ${packing} (Tamper-Evident Sealed)</li>
    <li><strong>Origin:</strong> ${p.origin_belt || 'Product of Nepal'}</li>
    <li><strong>Processing:</strong> ${p.drying_process || 'Low-Temperature Processing'}</li>
    <li><strong>Shelf Life:</strong> ${shelfLife}</li>
    <li><strong>Storage:</strong> ${p.storage || 'Store tightly sealed in a cool, dry place away from moisture.'}</li>
  </ul>
  ${
    nutritionRowsHtml
      ? `<h3>Nutritional Profile</h3>\n  <ul>\n    ${nutritionRowsHtml}\n  </ul>`
      : ''
  }
  <h3>How to Use</h3>
  <p>${p.usage || ''}</p>
  ${
    p.baby_guidance && isBabyWeaning
      ? `<p><em>Pediatric Guidance: ${p.baby_guidance}</em></p>`
      : ''
  }
  <hr />
  <p><strong>Freshness &amp; Packing Assurance:</strong> Quality-checked and safely packed with protective cushioning at Sitapaila, Nagarjun-4, Kathmandu 44600, Nepal. ${noSugarRestricted ? '100% Pure Whole Food with 0% Preservatives &amp; 0% Artificial Dyes.' : '100% Pure Whole Food with 0% Added Sugar &amp; 0% Preservatives.'}</p>
</div>`;

      return {
        skuIndex: index + 1,
        slug: p.slug,
        sellerSku,
        sellerId: DARAZ_STORE_CONFIG.sellerId,
        shortCode: DARAZ_STORE_CONFIG.shortCode,
        storeUrl: DARAZ_STORE_CONFIG.storeUrl,
        officialLabelName: officialName,
        cleanProductName: seoProfile.cleanName,
        nepaliNameDevanagari: seoProfile.dev,
        nepaliNameRoman: seoProfile.rom,
        darazTitle,
        darazCategoryPath: categoryPath,
        brandName: 'No Brand (Switch to NaturesMud once Brand Approved)',
        websitePriceNpr: websitePrice,
        retailPriceNpr: retailPrice,
        compareAtPriceNpr: compareAtPrice,
        netWeight: p.weight,
        packingType: packing,
        shelfLife,
        originBelt: p.origin_belt || 'Product of Nepal',
        shippingPackageWeightKg: shippingWeightKg,
        packageDimensionsCm: dims,
        financialBreakdown: {
          websitePriceNpr: websitePrice,
          retailPriceNpr: retailPrice,
          darazCommissionRatePct: commissionRatePct,
          darazCommissionNpr,
          vatOnCommissionNpr,
          paymentFeeNpr,
          packagingCostNpr,
          totalDeductionsNpr,
          netEstimatedPayoutNpr,
          estimatedNetMarginPercent,
        },
        shortHighlights,
        searchKeywords,
        primaryImageUrl,
        galleryImageUrls,
        htmlDescription,
        canonicalStorefrontUrl: `${BASE_URL}/products/${p.slug}`,
        isBabyWeaning,
      };
    });
}
