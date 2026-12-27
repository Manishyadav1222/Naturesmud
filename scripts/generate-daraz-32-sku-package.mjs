import fs from 'fs';

const BASE_URL = 'https://naturesmud.com';
const DARAZ_SELLER_ID = '900349696215';
const DARAZ_SHORT_CODE = 'NPDZSE4TUP';
const DARAZ_STORE_URL = 'https://www.daraz.com.np/shop/gj2hnpg4';
const DARAZ_MARKUP = 1.2; // +20% above direct website price

const productsRaw = JSON.parse(fs.readFileSync('products.json', 'utf8'));

function escapeCsv(val) {
  const s = String(val ?? '').replace(/\r?\n/g, ' ');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

const DARAZ_CATEGORIES = {
  powders: 'Groceries > Breakfast, Choco & Snacks > Superfoods & Nutritional Powders',
  'baby-powders': 'Mother & Baby > Feeding > Baby & Toddler Food > Cereal & Porridge',
  'dried-fruits': 'Groceries > Canned, Dry & Packaged Foods > Dried Fruits & Raisins',
  nuts: 'Groceries > Canned, Dry & Packaged Foods > Nuts & Seeds',
  seeds: 'Groceries > Canned, Dry & Packaged Foods > Nuts & Seeds',
  oils: 'Groceries > Cooking Ingredients > Cooking Oils > Coconut Oil',
  'salts-spices': 'Groceries > Cooking Ingredients > Salt & Spices > Rock Salt',
  supplements: 'Health & Beauty > Food Supplements > Well Being > Herbal Supplements',
};

const DARAZ_SEO_PROFILES = {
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

function toFullUrl(imgPath, fallbackSlug) {
  if (!imgPath) return `${BASE_URL}/products/${fallbackSlug}.jpg`;
  return imgPath.startsWith('http') ? imgPath : `${BASE_URL}${imgPath}`;
}

const darazListings = productsRaw
  .filter((p) => p.isActive !== false && p.isPublished !== false)
  .map((p, index) => {
    const seo = DARAZ_SEO_PROFILES[p.slug] || {
      cleanName: p.name,
      dev: p.name,
      rom: p.name,
      usp: '100% Pure Single-Ingredient Whole Food with 0% Added Sugar',
      extraKeywords: [],
    };
    const officialName = p.official_label_name || p.name;
    const sellerSku = `NM-${p.slug.toUpperCase().replace(/-/g, '_')}`;

    let categoryPath = DARAZ_CATEGORIES[p.categorySlug] || DARAZ_CATEGORIES.powders;
    if (['dates-powder', 'sweet-potato-powder', 'banana-powder', 'carrot-powder'].includes(p.slug)) {
      categoryPath = DARAZ_CATEGORIES['baby-powders'];
    } else if (p.slug === 'pure-mountain-himalayan-shilajit-resin') {
      categoryPath = DARAZ_CATEGORIES.supplements;
    }

    const packing = p.packing || 'Glass Jar';
    const darazTitle = `${seo.cleanName} (${p.weight}) - ${seo.rom} (${seo.dev}) - ${seo.usp}`.slice(0, 250);

    let shippingWeightKg = 0.28;
    let dims = '8 x 8 x 11 cm';
    const wUpper = (p.weight || '').toUpperCase();
    if (wUpper.includes('200 GM') || wUpper.includes('300 GM')) {
      shippingWeightKg = packing.toLowerCase().includes('glass') ? 0.48 : 0.36;
      dims = '9 x 9 x 13 cm';
    } else if (wUpper.includes('500 ML')) {
      shippingWeightKg = 0.88;
      dims = '10 x 10 x 24 cm';
    } else if (wUpper.includes('180 ML')) {
      shippingWeightKg = 0.42;
      dims = '8 x 8 x 14 cm';
    } else if (wUpper.includes('20 GM')) {
      shippingWeightKg = 0.14;
      dims = '6 x 6 x 7 cm';
    } else if (packing.toLowerCase().includes('pouch')) {
      shippingWeightKg = 0.14;
      dims = '14 x 5 x 20 cm';
    }

    const websitePrice = Number(p.price);
    const retailPrice = Math.round(websitePrice * DARAZ_MARKUP);
    const websiteCompare = Number(p.compareAtPrice || p.mrp || websitePrice);
    const rawCompare =
      websiteCompare > websitePrice
        ? Math.round(websiteCompare * DARAZ_MARKUP)
        : Math.round(retailPrice * 1.15);
    const compareAtPrice = Math.max(rawCompare, retailPrice);

    const commissionRate = p.slug === 'pure-mountain-himalayan-shilajit-resin' ? 0.12 : 0.09;
    const paymentFeeRate = 0.015;
    const vatOnCommissionRate = 0.13;

    const darazCommissionNpr = Math.round(retailPrice * commissionRate);
    const vatOnCommissionNpr = Math.round(darazCommissionNpr * vatOnCommissionRate);
    const paymentFeeNpr = Math.round(retailPrice * paymentFeeRate);
    const packagingCostNpr = packing.toLowerCase().includes('glass') ? 35 : 20;

    const totalDeductionsNpr = darazCommissionNpr + vatOnCommissionNpr + paymentFeeNpr + packagingCostNpr;
    const netEstimatedPayoutNpr = retailPrice - totalDeductionsNpr;
    const estimatedNetMarginPercent = Math.round((netEstimatedPayoutNpr / retailPrice) * 100);

    const primaryImageUrl = toFullUrl(p.image, p.slug);
    const imageShotList = [
      {
        slot: 1,
        type: 'Hero Main Image',
        requirement: 'Pure white background (#FFFFFF), 1000x1000px, product at 85% frame, front label legible, zero watermark',
        url: primaryImageUrl,
      },
      {
        slot: 2,
        type: 'Raw Ingredient & Purity',
        requirement: 'Closeup of raw farm crop alongside the jar/pouch',
        url: toFullUrl(p.images?.[1] || p.image, p.slug),
      },
      {
        slot: 3,
        type: 'Nutritional & Purity Badges',
        requirement: 'Infographic: 0% Added Sugar, 0% Preservatives, Single Ingredient',
        url: toFullUrl(p.images?.[2] || p.image, p.slug),
      },
      {
        slot: 4,
        type: 'Packaging & Seal Integrity',
        requirement: 'Close-up of airtight glass jar / resealable pouch & inner seal',
        url: toFullUrl(p.images?.[3] || p.image, p.slug),
      },
      {
        slot: 5,
        type: 'Kitchen How-To & Serving Suggestion',
        requirement: 'Action shot: spoonful mixing into warm milk / porridge / smoothie / snack bowl',
        url: toFullUrl(p.images?.[4] || p.image, p.slug),
      },
    ];

    const shortHighlights = [
      `100% Pure ${seo.cleanName} (${p.weight}) — Single-Ingredient Whole Food`,
      `Ingredients: ${(p.ingredients || [seo.cleanName]).join(', ')} (0% Added Sugar, 0% Preservatives, 0% Artificial Dyes)`,
      `Packaging & Quality: Sealed hygienically in ${packing} at our Sitapaila, Nagarjun-4, Kathmandu facility`,
      ...(p.benefits || []).slice(0, 2),
      `Daily Use: ${p.usage || 'Ready to incorporate into meals, drinks, and snacks.'}`,
    ].slice(0, 6);

    const searchKeywords = Array.from(
      new Set([
        seo.cleanName.toLowerCase(),
        `${seo.cleanName.toLowerCase()} nepal`,
        `${seo.cleanName.toLowerCase()} price in nepal`,
        seo.rom.toLowerCase(),
        seo.dev,
        ...(seo.extraKeywords || []),
        '100% pure healthy food nepal',
      ])
    );

    const nutritionRowsHtml = (p.nutrition || [])
      .map((n) => `<li><strong>${n.label}:</strong> ${n.value}</li>`)
      .join('');

    const cleanDescBody = (p.description || '')
      .replace(/Nature's Mud\s+/gi, '')
      .replace(/NaturesMud\s+/gi, '')
      .replace(/Premium\s+/gi, '');

    const htmlDescription = `<div style="font-family: Arial, sans-serif; color: #222222; line-height: 1.6;"><h2>${seo.cleanName} (${p.weight})</h2><p><strong>Nepali Name:</strong> ${seo.dev} (${seo.rom})</p><p>${cleanDescBody}</p><h3>Key Highlights</h3><ul>${shortHighlights.map((h) => `<li>${h}</li>`).join('')}</ul><h3>Ingredients &amp; Packaging</h3><ul><li><strong>Ingredients:</strong> ${(p.ingredients || [seo.cleanName]).join(', ')}</li><li><strong>Net Weight:</strong> ${p.weight}</li><li><strong>Packaging Type:</strong> ${packing}</li><li><strong>Storage:</strong> ${p.storage || 'Store in a cool, dry place.'}</li></ul>${nutritionRowsHtml ? `<h3>Typical Nutritional Values</h3><ul>${nutritionRowsHtml}</ul>` : ''}<h3>How to Use</h3><p>${p.usage || ''}</p><hr /><p><strong>Freshness &amp; Packing Assurance:</strong> Quality-checked and packed with protective transit cushioning at Sitapaila, Nagarjun-4, Kathmandu 44600, Nepal. 0% Added Sugar · 0% Preservatives.</p></div>`;

    return {
      sku_index: index + 1,
      slug: p.slug,
      seller_sku: sellerSku,
      seller_id: DARAZ_SELLER_ID,
      short_code: DARAZ_SHORT_CODE,
      store_url: DARAZ_STORE_URL,
      official_label_name: officialName,
      clean_product_name: seo.cleanName,
      nepali_name_devanagari: seo.dev,
      nepali_name_roman: seo.rom,
      daraz_title: darazTitle,
      daraz_category_path: categoryPath,
      brand_name: 'No Brand (Switch to NaturesMud after Brand Registry)',
      website_price_npr: websitePrice,
      retail_price_npr: retailPrice,
      compare_at_price_npr: compareAtPrice,
      net_weight: p.weight,
      packing_type: packing,
      shelf_life: p.slug.includes('coconut-oil') ? '18 Months' : '12 Months',
      origin_belt: p.origin_belt || 'Product of Nepal 🇳🇵',
      shipping_package_weight_kg: shippingWeightKg,
      package_dimensions_cm: dims,
      financial_breakdown: {
        website_price_npr: websitePrice,
        retail_price_npr: retailPrice,
        daraz_commission_rate_pct: Math.round(commissionRate * 100),
        daraz_commission_npr: darazCommissionNpr,
        vat_on_commission_13pct_npr: vatOnCommissionNpr,
        payment_gateway_fee_1_5pct_npr: paymentFeeNpr,
        box_and_bubble_packaging_npr: packagingCostNpr,
        total_deductions_npr: totalDeductionsNpr,
        net_estimated_payout_npr: netEstimatedPayoutNpr,
        estimated_net_margin_percent: `${estimatedNetMarginPercent}%`,
      },
      short_bullet_highlights: shortHighlights,
      search_keywords: searchKeywords,
      html_description: htmlDescription,
      image_shot_list: imageShotList,
      canonical_storefront_url: `${BASE_URL}/products/${p.slug}`,
    };
  });

const jsonStr = JSON.stringify(darazListings, null, 2);
fs.writeFileSync('public/daraz-all-34-sku-listings.json', jsonStr, 'utf8');
fs.writeFileSync('public/daraz-all-32-sku-listings.json', jsonStr, 'utf8');

const csvHeaders = [
  'sku_index',
  'slug',
  'seller_sku',
  'seller_id',
  'short_code',
  'store_url',
  'clean_product_name',
  'nepali_name_devanagari',
  'daraz_title',
  'daraz_category_path',
  'website_price_npr',
  'daraz_price_npr',
  'compare_at_price_npr',
  'net_weight',
  'packing_type',
  'shipping_package_weight_kg',
  'package_dimensions_cm',
  'daraz_commission_npr',
  'net_estimated_payout_npr',
  'estimated_net_margin_percent',
  'short_highlights',
  'search_keywords',
  'primary_image_url',
  'html_description',
  'canonical_storefront_url',
];

const csvRows = [csvHeaders.join(',')];
for (const item of darazListings) {
  const row = [
    item.sku_index,
    item.slug,
    item.seller_sku,
    item.seller_id,
    item.short_code,
    item.store_url,
    item.clean_product_name,
    item.nepali_name_devanagari,
    item.daraz_title,
    item.daraz_category_path,
    item.website_price_npr,
    item.retail_price_npr,
    item.compare_at_price_npr,
    item.net_weight,
    item.packing_type,
    item.shipping_package_weight_kg,
    item.package_dimensions_cm,
    item.financial_breakdown.daraz_commission_npr,
    item.financial_breakdown.net_estimated_payout_npr,
    item.financial_breakdown.estimated_net_margin_percent,
    item.short_bullet_highlights.join(' • '),
    item.search_keywords.join(', '),
    item.image_shot_list[0].url,
    item.html_description,
    item.canonical_storefront_url,
  ].map(escapeCsv);
  csvRows.push(row.join(','));
}

const csvStr = '\uFEFF' + csvRows.join('\n');
fs.writeFileSync('public/daraz-all-34-sku-listings.csv', csvStr, 'utf8');
fs.writeFileSync('public/daraz-all-32-sku-listings.csv', csvStr, 'utf8');

console.log(`Generated Daraz ${darazListings.length}-SKU Package (+20% markup, clean SEO titles, Seller ${DARAZ_SELLER_ID})!`);
