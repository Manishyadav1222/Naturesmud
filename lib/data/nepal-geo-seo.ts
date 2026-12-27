import type { Product } from '@/lib/types';
import type { ProductSeoDossier } from './product-seo-dossier';

export interface ProductGeoProfile {
  nepaliAliases: string[];
  nepaliScript: string;
  aiOverviewUses: string;
  purityStatement: string;
  cityHighlight: string;
  searchKeywords: string[];
}

export interface NepalCityProfile {
  slug: string;
  name: string;
  province: string;
  regionType: 'City' | 'Province';
  deliveryEta: string;
  shippingFee: string;
  paymentOptions: string;
  popularDistricts: string[];
  localLandmarkOrHub: string;
  topLocalQueries: string[];
  heroSummary: string;
  localNuance: string;
}

export interface CategoryGeoProfile {
  slug: string;
  title: string;
  nepaliAliases: string[];
  nepaliScript: string;
  aiOverviewUses: string;
  priceRangeSummary: string;
  topKeywords: string[];
}

export const NEPAL_SEVEN_PROVINCES = [
  'Bagmati Province (Kathmandu, Lalitpur, Bhaktapur, Chitwan, Hetauda)',
  'Madhesh Province (Janakpur, Birgunj, Bardibas, Lahan, Rajbiraj)',
  'Koshi Province (Biratnagar, Dharan, Itahari, Birtamode, Damak)',
  'Gandaki Province (Pokhara, Kushma, Baglung, Damauli)',
  'Lumbini Province (Butwal, Bhairahawa, Nepalgunj, Dang)',
  'Karnali Province (Surkhet / Birendranagar, Jumla, Dailekh)',
  'Sudurpashchim Province (Dhangadhi, Mahendranagar, Dadeldhura)',
];

export const NEPAL_MAJOR_CITIES: NepalCityProfile[] = [
  {
    slug: 'kathmandu',
    name: 'Kathmandu',
    province: 'Bagmati Province',
    regionType: 'City',
    deliveryEta: '24–48 Hours (Same-Day Dispatch Inside Ring Road)',
    shippingFee: 'Rs. 100 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR & ConnectIPS',
    popularDistricts: [
      'Sitapaila (HQ Dispatch)',
      'Swayambhu',
      'Kalanki & Bafal',
      'New Baneshwor',
      'Gongabu',
      'Kapan',
      'Chabahil',
      'Balaju',
      'Maharajgunj & Lazimpat',
      'Boudha',
      'Kalimati',
      'Kirtipur',
    ],
    localLandmarkOrHub: 'Sitapaila, Nagarjun-4 HQ + Partner Outlets in Arya Complex (Gongabu), Kapan & Zero to Ten (Chabahil)',
    topLocalQueries: [
      'dry fruits in kathmandu',
      'dry fruits near me kathmandu',
      'baby lito powder kathmandu',
      'dates powder price in kathmandu',
      'pure moringa powder kathmandu',
      'himalayan shilajit resin kathmandu',
    ],
    heroSummary:
      'Shop 100% pure superfood powders, whole dehydrated fruits, mountain nuts, seeds, cold-pressed virgin coconut oil, and Himalayan salts directly from our Sitapaila, Nagarjun-4, Kathmandu dispatch center with 24–48 hour express delivery across all Kathmandu neighborhoods.',
    localNuance:
      'Families across Sitapaila, Swayambhu, Kalanki, Ring Road, Maharajgunj, New Baneshwor, Kapan, and Chabahil order NatureMud Banana Powder, Dates Powder, Dried Blueberries, Dried Prunes, and roasted W240 cashews for 24h home delivery.',
  },
  {
    slug: 'lalitpur',
    name: 'Lalitpur',
    province: 'Bagmati Province',
    regionType: 'City',
    deliveryEta: '24–48 Hours across Patan, Jawalakhel & Ring Road',
    shippingFee: 'Rs. 100 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR & ConnectIPS',
    popularDistricts: ['Kupondol', 'Jawalakhel', 'Jhamsikhel', 'Sanepa', 'Patan Durbar', 'Satdobato', 'Imadol', 'Bhaisepati'],
    localLandmarkOrHub: 'Kids Kottage Kupondol Partner Outlet + Express Bagmati Valley Courier',
    topLocalQueries: [
      'dry fruits in lalitpur patan',
      'organic baby food powder lalitpur',
      'freeze dried strawberry powder kupondol',
      'chia seeds and almonds jhamsikhel',
      'dry fruits home delivery bhaisepati',
    ],
    heroSummary:
      'Express 24–48 hour delivery of all 37 NatureMud superfoods across Patan, Kupondol, Sanepa, Jawalakhel, Satdobato, Imadol, and Bhaisepati — with zero added sugar and zero preservatives.',
    localNuance:
      'Health-conscious households and young parents in Kupondol, Sanepa, and Bhaisepati frequently bundle Freeze-Dried Avocado Powder, Beetroot Powder, Amla Powder, and Roasted Pistachios for smoothies, tiffin snacks, and family pantry restocks.',
  },
  {
    slug: 'bhaktapur',
    name: 'Bhaktapur',
    province: 'Bagmati Province',
    regionType: 'City',
    deliveryEta: '24–48 Hours across Bhaktapur & Madhyapur Thimi',
    shippingFee: 'Rs. 100 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Madhyapur Thimi', 'Suryabinayak', 'Lokanthali', 'Gatthaghar', 'Kaushaltar', 'Sallaghari', 'Kamalbinayak'],
    localLandmarkOrHub: 'Araniko Highway Express Valley Dispatch from Sitapaila, Kathmandu',
    topLocalQueries: [
      'dry fruits in bhaktapur',
      'baby powder food thimi bhaktapur',
      'virgin coconut oil price bhaktapur',
      'roasted cashew price lokanthali',
    ],
    heroSummary:
      'Fast 24–48 hour doorstep delivery across Lokanthali, Gatthaghar, Thimi, Suryabinayak, and Bhaktapur city for pure dates powder, baby food superfoods, festive dry fruits, and cooking oils.',
    localNuance:
      'Families in Thimi, Kaushaltar, and Suryabinayak rely on glass-jar sealed NatureMud cashews, almonds, anjeer figs, and Dates Powder (khajur/chhokada) as clean alternatives to refined sugar sweets.',
  },
  {
    slug: 'pokhara',
    name: 'Pokhara',
    province: 'Gandaki Province',
    regionType: 'City',
    deliveryEta: '2–3 Business Days + Local Showroom Support',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Lakeside (Baidam)', 'Chipledhunga', 'Prithvi Chowk', 'New Road', 'Parsyang', 'Srijana Chowk', 'Lekhnath'],
    localLandmarkOrHub: 'Kids Kottage Pokhara Partner Showroom & Gandaki Express Courier',
    topLocalQueries: [
      'dry fruits in pokhara',
      'powders in pokhara',
      'superfood trail mix lakeside pokhara',
      'baby food lito pokhara',
      'dried blueberries price in pokhara',
    ],
    heroSummary:
      'Direct delivery across Lakeside, Chipledhunga, Prithvi Chowk, and Lekhnath in 2–3 days, plus local Kids Kottage Pokhara partner access for baby feeding powders, trekking dry fruits, and Himalayan Shilajit.',
    localNuance:
      'Pokhara families and Annapurna region trekkers stock up on Superfood Trail Mix, Makhana, Dehydrated Mango, Chia Seeds, and Pure Himalayan Shilajit Resin packed in travel-safe sealed glass jars and zip pouches.',
  },
  {
    slug: 'madhesh-province',
    name: 'Madhesh Province',
    province: 'Madhesh Province',
    regionType: 'Province',
    deliveryEta: '2–4 Business Days Across All 8 Districts of Madhesh Province',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Janakpurdham (Dhanusha)', 'Birgunj (Parsa)', 'Bardibas (Mahottari)', 'Lahan (Siraha)', 'Rajbiraj (Saptari)', 'Kalaiya (Bara)', 'Malangwa (Sarlahi)', 'Gaur (Rautahat)'],
    localLandmarkOrHub: 'All-8 District Highway & Courier Network Across Madhesh Pradesh',
    topLocalQueries: [
      'dates powder in madhesh province',
      'khajur chhokada powder madhesh nepal',
      'dry fruits online delivery janakpur birgunj',
      'amla powder price in nepal madhesh',
      'baby food powder delivery bardibas lahan',
    ],
    heroSummary:
      'Nationwide Cash on Delivery across all 8 districts of Madhesh Province — Janakpur, Birgunj, Bardibas, Lahan, Rajbiraj, Kalaiya, Malangwa, and Gaur — bringing sealed glass-jar superfoods, dates powder (chhokada), dried prunes, and dry fruits straight to your door.',
    localNuance:
      'Customers across Madhesh Pradesh value moisture-lock glass jar packaging during warmer Terai seasons, keeping Dates Powder (chhokada/khajur), Amla Powder, Beetroot Powder, Makhana, Cashews, and Figs crisp without clumping.',
  },
  {
    slug: 'janakpur',
    name: 'Janakpur',
    province: 'Madhesh Province',
    regionType: 'City',
    deliveryEta: '2–3 Business Days Across Janakpurdham',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Janak Chowk', 'Ramanand Chowk', 'Mills Area', 'Pidari Chowk', 'Mujelia', 'Kurtha'],
    localLandmarkOrHub: 'Janakpurdham Express Courier & Dhanusha COD Service',
    topLocalQueries: [
      'dates powder in janakpur',
      'chhokada khajur powder janakpur',
      'dry fruits price in janakpur nepal',
      'panchamewa dry fruits janakpur',
      'pure moringa and amla powder janakpur',
    ],
    heroSummary:
      'Reliable 2–3 day courier and Cash on Delivery across Janakpurdham for sealed glass-jar Dates Powder (chhokada), Dry Figs (anjeer), Phool Makhana, Amla Powder, and healthy baby weaning powders.',
    localNuance:
      'Especially popular in Janakpur during Chhath, Sama Chakeva, Vivah Panchami, and daily baby/senior nutrition for sugar-free Dates Powder, Fox Nuts (Makhana), Sendha Namak (Himalayan Pink Salt), and whole dry fruits.',
  },
  {
    slug: 'birgunj',
    name: 'Birgunj',
    province: 'Madhesh Province',
    regionType: 'City',
    deliveryEta: '2–3 Business Days Across Birgunj & Parsa',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Adarshnagar', 'Ghantaghar', 'Murli', 'Ranighat', 'Powerhouse Chowk', 'Simara (Bara)', 'Kalaiya (Bara)'],
    localLandmarkOrHub: 'Birgunj–Simara Corridor Courier Dispatch with COD',
    topLocalQueries: [
      'dry fruits online birgunj',
      'dates powder birgunj',
      'baby lito powder birgunj nepal',
      'chia seeds and almonds birgunj',
    ],
    heroSummary:
      'Direct Cash on Delivery across Adarshnagar, Ghantaghar, Murli, and Simara in 2–3 business days for authentic single-ingredient powders, roasted cashews, pistachios, prunes, and cold-pressed coconut oil.',
    localNuance:
      'Families in Birgunj and Simara prefer airtight glass-jar packed dry fruits and powders with printed batch dates and zero sugar fillers.',
  },
  {
    slug: 'chitwan',
    name: 'Chitwan (Bharatpur)',
    province: 'Bagmati Province',
    regionType: 'City',
    deliveryEta: '1–3 Business Days Across Bharatpur & Narayangarh',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Narayangarh', 'Pulchowk', 'Hakim Chowk', 'Chaubiskothi', 'Bharatpur Height', 'Ratnanagar (Tandi)', 'Sauraha'],
    localLandmarkOrHub: 'Prithvi–Mugling Highway Express Courier to Bharatpur & Narayangarh',
    topLocalQueries: [
      'powders in chitwan',
      'dry fruits in bharatpur narayangarh',
      'baby food banana dates powder chitwan',
      'chia seeds price in chitwan',
      'dried prunes in bharatpur nepal',
    ],
    heroSummary:
      'Quick 1–3 day delivery across Bharatpur, Narayangarh, Hakim Chowk, and Tandi with Cash on Delivery for pure baby powders, moringa, beetroot, virgin coconut oil, and roasted dry fruits.',
    localNuance:
      'Chitwan families source Banana Powder, Carrot Powder, Dates Powder, and Raw/Roasted Almonds straight from NatureMud Kathmandu to guarantee factory-fresh sealed glass jars.',
  },
  {
    slug: 'hetauda',
    name: 'Hetauda',
    province: 'Bagmati Province',
    regionType: 'City',
    deliveryEta: '1–2 Business Days + Partner Outlet Access',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Buddha Chowk', 'Sanopokhara', 'Hupra Chaur', 'Chisapani', 'Makawanpur'],
    localLandmarkOrHub: 'Baby Love Partner Outlet Hetauda + Express Bagmati Courier',
    topLocalQueries: [
      'baby food powder in hetauda',
      'dry fruits hetauda',
      'naturesmud baby love hetauda',
      'dates and carrot powder hetauda',
    ],
    heroSummary:
      'Available across Hetauda in 1–2 business days alongside Baby Love Hetauda partner store presence for pure 6+ month baby weaning powders, dried prunes, and cold-pressed coconut oil.',
    localNuance:
      'Hetauda parents love combining Banana Powder, Sweet Potato Powder, Dates Powder, and 180ml Extra Virgin Coconut Oil for gentle infant feeding and skin care.',
  },
  {
    slug: 'biratnagar',
    name: 'Biratnagar',
    province: 'Koshi Province',
    regionType: 'City',
    deliveryEta: '2–4 Business Days Across Morang & Koshi Hub',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Main Road', 'Traffic Chowk', 'Bargachhi', 'Tinpane', 'Rani', 'Tankisinuwari'],
    localLandmarkOrHub: 'Koshi Province Primary Courier Hub (Biratnagar, Morang)',
    topLocalQueries: [
      'powders in biratnagar',
      'dry fruits in biratnagar',
      'baby food powder biratnagar',
      'dates powder and moringa biratnagar',
      'dry fruits online koshi nepal',
    ],
    heroSummary:
      'Tracked air & surface courier delivery to Traffic Chowk, Bargachhi, and all Biratnagar wards in 2–4 days with Cash on Delivery across all 37 NatureMud glass-jar SKUs.',
    localNuance:
      'Morang customers frequently order Beetroot Powder, Moringa Leaf Powder, Dry Figs (Anjeer), Pistachios, and Extra Virgin Coconut Oil with moisture-resistant sealing.',
  },
  {
    slug: 'dharan',
    name: 'Dharan',
    province: 'Koshi Province',
    regionType: 'City',
    deliveryEta: '2–4 Business Days Across Dharan & Sunsari',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Bhanuchowk', 'Putali Line', 'Chhata Chowk', 'Ghopa (BPKIHS)', 'Bijayapur'],
    localLandmarkOrHub: 'Sunsari Express Courier Serving Dharan & BPKIHS Corridor',
    topLocalQueries: [
      'dry fruits in dharan',
      'organic food powder dharan',
      'chia flax pumpkin seeds dharan',
      'shilajit resin price dharan',
    ],
    heroSummary:
      'Doorstep delivery across Bhanuchowk, Putali Line, and Ghopa in 2–4 days — trusted in Dharan for zero-sugar dehydrated fruits, fitness seeds, and Himalayan Shilajit.',
    localNuance:
      'Fitness-focused buyers and families in Dharan regularly bundle Pumpkin Seeds, Chia Seeds, Raw Cashews, Dried Blueberries, and Amla Powder.',
  },
  {
    slug: 'itahari',
    name: 'Itahari',
    province: 'Koshi Province',
    regionType: 'City',
    deliveryEta: '2–4 Business Days Across East-West Highway Hub',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Itahari Chowk', 'Tarahara', 'Khanar', 'Duhabi', 'Inaruwa'],
    localLandmarkOrHub: 'Eastern Highway Courier Interchange in Itahari',
    topLocalQueries: [
      'dry fruits online itahari',
      'baby lito powder itahari',
      'dates powder itahari',
      'makhana price itahari nepal',
    ],
    heroSummary:
      'Fast Cash on Delivery across Itahari Chowk, Tarahara, Khanar, and Inaruwa in 2–4 days for sealed glass-jar superfoods, dates powder, and dry fruits.',
    localNuance:
      'Households across the Itahari-Biratnagar-Dharan tri-city corridor order online to access free Nepal delivery above Rs. 3,000.',
  },
  {
    slug: 'butwal',
    name: 'Butwal',
    province: 'Lumbini Province',
    regionType: 'City',
    deliveryEta: '2–4 Business Days Across Butwal & Rupandehi',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Traffic Chowk', 'Milanchowk', 'Golpark', 'Kalikanagar', 'Devinagar', 'Tilottama (Manigram)'],
    localLandmarkOrHub: 'Rupandehi / Butwal Regional Delivery Hub',
    topLocalQueries: [
      'powders in butwal',
      'dry fruits price in butwal',
      'baby food dates powder butwal',
      'chia seeds and almonds butwal',
    ],
    heroSummary:
      'Delivering across Traffic Chowk, Milanchowk, Kalikanagar, and Tilottama in 2–4 days with COD on all 37 NatureMud pure dry fruits, powders, nuts, and seeds.',
    localNuance:
      'Parents and wellness buyers across Butwal and Tilottama rely on Freeze-Dried Strawberry Powder, Dates Powder, Roasted Cashews, and Chia Seeds.',
  },
  {
    slug: 'bhairahawa',
    name: 'Bhairahawa (Siddharthanagar)',
    province: 'Lumbini Province',
    regionType: 'City',
    deliveryEta: '2–4 Business Days Across Bhairahawa & Lumbini Corridor',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Bank Road', 'Buddha Chowk', 'Devkota Chowk', 'Barmelitole', 'Lumbini Cultural Municipality'],
    localLandmarkOrHub: 'Siddharthanagar–Butwal Courier Corridor',
    topLocalQueries: [
      'dry fruits in bhairahawa',
      'pure dry fruits siddharthanagar',
      'amla and moringa powder bhairahawa',
      'dates powder lumbini nepal',
    ],
    heroSummary:
      'Sealed glass-jar dry fruits, sugar-free sweeteners, coconut oil, and nuts delivered to Bhairahawa and Lumbini in 2–4 business days via COD or QR pay.',
    localNuance:
      'Hotter Terai summers in Rupandehi make heavy amber/clear glass jars with tamper-evident lids essential for keeping nuts and powders fresh.',
  },
  {
    slug: 'nepalgunj',
    name: 'Nepalgunj',
    province: 'Lumbini Province',
    regionType: 'City',
    deliveryEta: '3–4 Business Days Across Nepalgunj & Kohalpur',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Dhamboji Chowk', 'BP Chowk', 'Setu BK Chowk', 'Surkhet Road', 'Kohalpur'],
    localLandmarkOrHub: 'Banke / Mid-Western Air & Highway Dispatch to Nepalgunj',
    topLocalQueries: [
      'dry fruits in nepalgunj',
      'baby food powder nepalgunj',
      'dried prunes and figs nepalgunj',
      'dates powder kohalpur banke',
    ],
    heroSummary:
      'Mid-West doorstep delivery to Dhamboji, Surkhet Road, and Kohalpur in 3–4 business days for glass-jar dates powder, moringa, figs, cashew nuts, and Himalayan salts.',
    localNuance:
      'Families in Nepalgunj and Kohalpur frequently bundle Dried Prunes, Dry Figs, Chia Seeds, and Amla Powder with free nationwide shipping above Rs. 3,000.',
  },
  {
    slug: 'surkhet',
    name: 'Surkhet (Birendranagar)',
    province: 'Karnali Province',
    regionType: 'City',
    deliveryEta: '3–5 Business Days + Local Partner Store Support',
    shippingFee: 'Rs. 150–200 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Birendranagar', 'Mangalgadhi Chowk', 'Itram', 'Pipira', 'Chhinchu'],
    localLandmarkOrHub: 'Kids Kottage Surkhet Partner Outlet + Karnali Courier Network',
    topLocalQueries: [
      'baby food powder surkhet',
      'dry fruits in surkhet birendranagar',
      'naturesmud kids kottage surkhet',
      'banana and sweet potato powder surkhet',
    ],
    heroSummary:
      'Serving Birendranagar and Karnali Province through courier COD and Kids Kottage Surkhet partner support — bringing hospital-grade sanitary baby powders and whole dry fruits across the hills.',
    localNuance:
      'Surkhet families especially value ready-to-mix Sweet Potato Powder, Banana Powder, Beetroot Powder, and Dried Prunes with zero added sugar.',
  },
  {
    slug: 'dhangadhi',
    name: 'Dhangadhi',
    province: 'Sudurpashchim Province',
    regionType: 'City',
    deliveryEta: '3–5 Business Days Across Dhangadhi & Far-West Nepal',
    shippingFee: 'Rs. 150–200 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Chauraha', 'Hasanpur', 'Campus Road', 'LN Chowk', 'Attariya', 'Mahendranagar'],
    localLandmarkOrHub: 'Sudurpashchim Hub Courier to Dhangadhi, Attariya & Kanchanpur',
    topLocalQueries: [
      'dry fruits in dhangadhi',
      'superfood powders far west nepal',
      'dates powder and cashews dhangadhi',
      'shilajit resin dhangadhi mahendranagar',
    ],
    heroSummary:
      'Far-West Nepal Cash on Delivery across Dhangadhi, Attariya, and Mahendranagar in 3–5 days — delivering pure powders, nuts, seeds, virgin coconut oil, and Himalayan Shilajit.',
    localNuance:
      'Customers across Kailali and Kanchanpur qualify for free shipping nationwide whenever their basket reaches Rs. 3,000.',
  },
  {
    slug: 'bagmati-province',
    name: 'Bagmati Province',
    province: 'Bagmati Province',
    regionType: 'Province',
    deliveryEta: '24–48 Hours (Valley) · 2–3 Days (Outside Valley)',
    shippingFee: 'Rs. 100 Valley / Rs. 150 Outside Valley (Free over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR & ConnectIPS',
    popularDistricts: ['Kathmandu (Sitapaila HQ)', 'Lalitpur', 'Bhaktapur', 'Chitwan', 'Makwanpur (Hetauda)', 'Kavre (Banepa/Dhulikhel)', 'Nuwakot'],
    localLandmarkOrHub: 'Sitapaila Dispatch HQ Kathmandu + Outlets in Gongabu, Kupondol, Kapan, Chabahil & Hetauda',
    topLocalQueries: [
      'dry fruits bagmati province',
      'superfood powders kathmandu valley',
      'dates powder banepa dhulikhel',
      'baby weaning lito chitwan hetauda',
    ],
    heroSummary:
      'Complete Bagmati Province coverage from our Sitapaila, Nagarjun-4 Kathmandu dispatch center — serving Kathmandu, Lalitpur, Bhaktapur, Chitwan, Hetauda, Banepa, and Dhulikhel with pure whole-food powders, dry fruits, and nuts.',
    localNuance:
      'Orders inside Kathmandu Valley arrive within 24–48 hours (Rs. 100 fee), while Chitwan, Hetauda, and Kavrepanjchowk receive 2–3 day express courier delivery — FREE across the entire province over Rs. 3,000.',
  },
  {
    slug: 'koshi-province',
    name: 'Koshi Province',
    province: 'Koshi Province',
    regionType: 'Province',
    deliveryEta: '2–4 Business Days Across All 14 Districts of Koshi Province',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Biratnagar', 'Dharan', 'Itahari', 'Jhapa (Charali/Birtamode/Damak)', 'Ilam', 'Dhankuta', 'Udayapur'],
    localLandmarkOrHub: 'East-West Highway & Kakarbhitta Corridor Express Courier Delivery',
    topLocalQueries: [
      'dry fruits koshi province',
      'superfood powders biratnagar dharan itahari',
      'dried blueberries charali birtamode damak',
      'kiwi chips ilam jhapa nepal',
    ],
    heroSummary:
      'Fast Cash on Delivery across Koshi Province — covering Biratnagar, Dharan, Itahari, Charali, Birtamode, Damak, Ilam, and Dhankuta with airtight glass-jar superfoods, dates powder, and dried berries.',
    localNuance:
      'From Biratnagar industrial corridors to Jhapa (Charali, Birtamode, Damak) and Dharan hillside homes, moisture-sealed NatureMud jars arrive in 2–4 business days with free shipping over Rs. 3,000.',
  },
  {
    slug: 'gandaki-province',
    name: 'Gandaki Province',
    province: 'Gandaki Province',
    regionType: 'Province',
    deliveryEta: '2–3 Business Days Across Pokhara & Gandaki Districts',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Pokhara', 'Bandipur', 'Damauli (Tanahun)', 'Gorkha', 'Baglung', 'Syangja', 'Parbat'],
    localLandmarkOrHub: 'Prithvi Highway Express Courier + Kids Kottage Partner Showroom (Pokhara)',
    topLocalQueries: [
      'dry fruits gandaki province',
      'superfood powders pokhara bandipur damauli',
      'trekking trail mix annapurna pokhara',
      'dried blueberries prunes pokhara tanahun',
    ],
    heroSummary:
      'Serving Pokhara, Bandipur, Damauli, Gorkha, Baglung, and Syangja across Gandaki Province with 0% sugar dehydrated fruits, baby weaning powders, and trekking nutrition.',
    localNuance:
      'Whether ordering to Lakeside Pokhara, Bandipur ridge guesthouses, or Damauli family homes, every glass jar is bubble-wrapped in Kathmandu and delivered in 2–3 days with free delivery above Rs. 3,000.',
  },
  {
    slug: 'lumbini-province',
    name: 'Lumbini Province',
    province: 'Lumbini Province',
    regionType: 'Province',
    deliveryEta: '2–4 Business Days Across All 12 Districts of Lumbini',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Butwal', 'Bhairahawa', 'Nepalgunj', 'Tamghas (Gulmi)', 'Ghorahi & Tulsipur (Dang)', 'Tansen (Palpa)'],
    localLandmarkOrHub: 'Lumbini Corridor Courier Hub covering Rupandehi, Gulmi, Palpa, Dang & Banke',
    topLocalQueries: [
      'dry fruits lumbini province',
      'dates powder butwal bhairahawa nepalgunj',
      'superfoods tamghas gulmi palpa dang',
      'dried prunes blueberries lumbini nepal',
    ],
    heroSummary:
      'Order 100% pure superfood powders, dates powder, dried blueberries, prunes, cashews, and cold-pressed coconut oil across Lumbini Province — from Butwal, Bhairahawa, and Nepalgunj to Tamghas (Gulmi), Palpa, and Dang.',
    localNuance:
      'Moisture-resistant glass jars are built for Rupandehi and Dang Terai summer humidity as well as hill highways to Gulmi and Palpa, with FREE nationwide shipping over Rs. 3,000.',
  },
  {
    slug: 'karnali-province',
    name: 'Karnali Province',
    province: 'Karnali Province',
    regionType: 'Province',
    deliveryEta: '3–5 Business Days Across Surkhet & Karnali Hubs',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Birendranagar (Surkhet)', 'Dailekh', 'Jumla', 'Jajarkot', 'Chaurjahari (Rukum West)', 'Salyan'],
    localLandmarkOrHub: 'Kids Kottage Showroom Birendranagar (Surkhet) & Karnali Express Courier',
    topLocalQueries: [
      'dry fruits karnali province',
      'superfood powders birendranagar surkhet',
      'baby food lito surkhet jumla',
      'shilajit and nuts karnali nepal',
    ],
    heroSummary:
      'Direct delivery of pure whole-food baby weaning powders, dehydrated fruits, mixed nuts, and cold-pressed oils across Birendranagar (Surkhet), Dailekh, Salyan, and Karnali Province hubs.',
    localNuance:
      'Partner pickup via Kids Kottage Surkhet complements full 38-SKU online Cash on Delivery orders across Karnali Province with free shipping at Rs. 3,000+.',
  },
  {
    slug: 'sudurpashchim-province',
    name: 'Sudurpashchim Province',
    province: 'Sudurpashchim Province',
    regionType: 'Province',
    deliveryEta: '3–5 Business Days Across Far-West Nepal Hubs',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Dhangadhi', 'Attariya', 'Mahendranagar (Bhimdatta)', 'Tikapur', 'Lamki', 'Dadeldhura'],
    localLandmarkOrHub: 'Far-West Express Courier covering Kailali & Kanchanpur',
    topLocalQueries: [
      'dry fruits sudurpashchim province',
      'superfood powders dhangadhi mahendranagar',
      'dates powder baby food far west nepal',
      'dried blueberries chia seeds dhangadhi',
    ],
    heroSummary:
      'Reliable 3–5 day Far-West Cash on Delivery across Dhangadhi, Attariya, Mahendranagar, Tikapur, and Dadeldhura — bringing airtight glass-jar superfood powders and pure dry fruits to Sudurpashchim Province.',
    localNuance:
      'Every order over Rs. 3,000 ships FREE from Kathmandu to Kailali and Kanchanpur with COD, eSewa, Khalti, and FonePay QR options.',
  },
  {
    slug: 'jhapa',
    name: 'Jhapa (Charali, Birtamode & Damak)',
    province: 'Koshi Province',
    regionType: 'City',
    deliveryEta: '3–4 Business Days Across Jhapa Highway Belt',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Charali', 'Birtamode', 'Damak', 'Kakarbhitta (Mechinagar)', 'Bhadrapur', 'Surunga'],
    localLandmarkOrHub: 'Mechi Highway & East-West Highway Delivery (Charali to Damak)',
    topLocalQueries: [
      'dry fruits in birtamode damak charali',
      'superfood powders jhapa nepal',
      'dates powder and blueberries jhapa',
      'baby weaning powders birtamode damak',
    ],
    heroSummary:
      'Delivering pure Banana Powder, Dates Powder, Dried Blueberries, Prunes, Pumpkin Seeds, and raw almonds across Charali, Birtamode, Damak, Bhadrapur, and Kakarbhitta in Jhapa district.',
    localNuance:
      'Jhapa customers in Charali, Birtamode, and Damak receive airtight glass jars protected against Eastern Terai humidity, with FREE shipping over Rs. 3,000.',
  },
  {
    slug: 'kavre',
    name: 'Kavre (Banepa, Dhulikhel & Panauti)',
    province: 'Bagmati Province',
    regionType: 'City',
    deliveryEta: '1–2 Business Days via Araniko Highway Dispatch',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Banepa', 'Dhulikhel', 'Panauti', 'Panchkhal', 'Sanga'],
    localLandmarkOrHub: 'Araniko Highway Express Courier from Kathmandu HQ',
    topLocalQueries: [
      'dry fruits in banepa dhulikhel',
      'baby lito powder kavre panauti',
      'superfood powders dhulikhel university',
      'pure dates powder banepa nepal',
    ],
    heroSummary:
      'Rapid 1–2 day Araniko Highway delivery to Banepa, Dhulikhel, Panauti, and Panchkhal for 0% sugar dehydrated fruits, single-ingredient baby powders, and daily student/family snacks.',
    localNuance:
      'Hospital staff, university students in Dhulikhel, and young parents in Banepa/Panauti receive quick dispatch directly from Sitapaila HQ with COD.',
  },
  {
    slug: 'dang',
    name: 'Dang (Ghorahi & Tulsipur)',
    province: 'Lumbini Province',
    regionType: 'City',
    deliveryEta: '3–4 Business Days Across Dang Valley',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Ghorahi', 'Tulsipur', 'Lamahi', 'Bhaluwang', 'Narayanpur'],
    localLandmarkOrHub: 'Dang Valley Courier to Ghorahi, Tulsipur & Lamahi',
    topLocalQueries: [
      'dry fruits in ghorahi tulsipur dang',
      'superfood powders dang nepal',
      'dates powder price dang valley',
      'dried prunes chia seeds ghorahi',
    ],
    heroSummary:
      'Full 38-SKU Cash on Delivery across Ghorahi, Tulsipur, and Lamahi in Dang Valley — delivering moisture-sealed glass jars of fruit powders, berries, nuts, and seeds straight to your door.',
    localNuance:
      'Dang Valley orders reach Rs. 3,000 effortlessly by combining family packs like Chia Seeds, Virgin Coconut Oil, Dates Powder, and Dried Blueberries for FREE shipping.',
  },
  {
    slug: 'tanahun-gulmi',
    name: 'Tanahun, Bandipur & Gulmi (Tamghas)',
    province: 'Gandaki & Lumbini Corridor',
    regionType: 'City',
    deliveryEta: '2–4 Business Days Across Bandipur, Damauli & Tamghas',
    shippingFee: 'Rs. 150 (Free on orders over Rs. 3,000)',
    paymentOptions: 'Cash on Delivery (COD), eSewa, Khalti, Fonepay QR',
    popularDistricts: ['Bandipur', 'Damauli', 'Dumre', 'Tamghas (Resunga-08, Gulmi)', 'Tansen (Palpa)'],
    localLandmarkOrHub: 'Hill-Corridor Courier Serving Bandipur, Tanahun, Palpa & Resunga/Tamghas Gulmi',
    topLocalQueries: [
      'dry fruits delivery bandipur damauli',
      'superfood powders tamghas gulmi',
      'dates powder and berries gulmi palpa',
      'healthy snacks delivery mid hills nepal',
    ],
    heroSummary:
      'Serving mid-hill households and guesthouses across Bandipur, Damauli, Palpa, and Tamghas (Resunga-08, Gulmi) with 100% pure superfood powders, dried prunes, blueberries, and raw almonds.',
    localNuance:
      'Verified customer baskets from Bandipur and Tamghas (Gulmi) regularly unlock FREE nationwide shipping above Rs. 3,000 via bubble-wrapped highway dispatch.',
  },
];

export const CATEGORY_GEO_PROFILES: Record<string, CategoryGeoProfile> = {
  powders: {
    slug: 'powders',
    title: 'Pure Superfood & Baby Food Powders',
    nepaliAliases: ['superfood dhulo', 'baby lito powder', 'jaulo powder', 'khajur chhokada powder', 'chukandar moringa amla powder'],
    nepaliScript: 'शुद्ध फलफूल र सागसब्जीको धुलो',
    aiOverviewUses:
      'baby food weaning (lito and jaulo for 6+ month babies), natural sugar-free sweetening, smoothies, milk mixes, rotis, hair/skin nutrition, and everyday energy across Nepal',
    priceRangeSummary: 'Rs. 400 to Rs. 1,395',
    topKeywords: [
      'superfood powders in nepal',
      'baby food powder nepal',
      'baby lito powder price in nepal',
      'sugar free dates powder khajur nepal',
      'amla powder price in nepal',
      'beetroot moringa avocado banana powder nepal',
    ],
  },
  'dried-fruits': {
    slug: 'dried-fruits',
    title: 'Dehydrated & Dry Fruits',
    nepaliAliases: ['sukeko falful', 'dry fruits', 'anjeer', 'sukeko alubukhara', 'panchamewa snacks'],
    nepaliScript: 'सुकाएको फलफूल र ड्राई फ्रुट्स',
    aiOverviewUses:
      'sugar-free snacking, kids school tiffins, digestive support (prunes & figs), trekking nutrition, baking, cereal toppings, and Dashain/Tihar festive gifting across Nepal',
    priceRangeSummary: 'Rs. 415 to Rs. 690',
    topKeywords: [
      'dry fruits price in nepal',
      'dehydrated fruits in nepal',
      'dry figs anjeer price in nepal',
      'dried prunes in nepal',
      'dried blueberries cranberries nepal',
      'sugar free dehydrated mango apple pineapple nepal',
    ],
  },
  nuts: {
    slug: 'nuts',
    title: 'Premium Edible Nuts & Trail Mixes',
    nepaliAliases: ['kaju badam pista', 'kagaji badam', 'kacho kaju', 'roasted kaju', 'mix dry fruits'],
    nepaliScript: 'काजु, बदाम, पिस्ता र म्याकाडामिया',
    aiOverviewUses:
      'daily protein snacks, soaked brain nutrition, Dashain/Tihar gifting, fasting energy, toddler nut-butter pastes, and keto-friendly munching across Nepal',
    priceRangeSummary: 'Rs. 690 to Rs. 1,100',
    topKeywords: [
      'dry fruits nuts price in nepal',
      'cashew nuts kaju price in nepal',
      'almonds badam price in nepal',
      'pistachio pista price in nepal',
      'macadamia nuts in nepal',
      'trail mix nepal',
    ],
  },
  seeds: {
    slug: 'seeds',
    title: 'Super Seeds & Phool Makhana',
    nepaliAliases: ['chia seeds', 'phool makhana', 'farsi ko biya', 'alash alasi ko biya', 'flax pumpkin seeds'],
    nepaliScript: 'चिया सिड्स, मखाना, फर्सी र आलसको बियाँ',
    aiOverviewUses:
      'weight management, omega-3 nutrition, hormone balance, seed cycling, vrat/fasting makhana roasting, smoothies, and high-fiber puddings across Nepal',
    priceRangeSummary: 'Rs. 390 to Rs. 650',
    topKeywords: [
      'chia seeds price in nepal',
      'makhana fox nuts price in nepal',
      'pumpkin seeds price in nepal',
      'flax seeds alash price in nepal',
      'seed cycling seeds nepal',
    ],
  },
  oils: {
    slug: 'oils',
    title: 'Cold-Pressed Extra Virgin Coconut Oil',
    nepaliAliases: ['kacho nariwal ko tel', 'cold pressed coconut oil', 'edible virgin coconut oil'],
    nepaliScript: 'कोल्ड-प्रेस्ड एक्स्ट्रा भर्जिन नरिवलको तेल',
    aiOverviewUses:
      'infant malish massage, high-smoke-point cooking and sauteing, baby food drizzle, oil pulling, keto bulletproof coffee, and chemical-free skin/hair hydration across Nepal',
    priceRangeSummary: 'Rs. 650 to Rs. 1,750',
    topKeywords: [
      'extra virgin coconut oil price in nepal',
      'cold pressed coconut oil kathmandu',
      'edible coconut oil for baby massage nepal',
      'virgin coconut oil 500ml 180ml price nepal',
    ],
  },
  'salts-spices': {
    slug: 'salts-spices',
    title: 'Himalayan Salts & Pure Shilajit Resin',
    nepaliAliases: ['sidhe noon', 'sendha namak', 'bire noon', 'kala namak', 'himalayan shilajit resin'],
    nepaliScript: 'सिधे नुन, बिरे नुन र शुद्ध हिमालयन शिलाजित',
    aiOverviewUses:
      'vrat/fasting seasoning (Sidhe Noon), digestive electrolyte drinks (Bire Noon), daily cooking without chemical anti-caking agents, and traditional altitude stamina & vitality (Pure Shilajit Resin) across Nepal',
    priceRangeSummary: 'Rs. 220 to Rs. 1,995',
    topKeywords: [
      'himalayan pink salt price in nepal',
      'sidhe noon sendha namak nepal',
      'bire noon black salt price in nepal',
      'original himalayan shilajit resin price in nepal',
      'pure shilajit kathmandu nepal',
    ],
  },
};

export const PRODUCT_GEO_PROFILES: Record<string, ProductGeoProfile> = {
  'dates-powder': {
    nepaliAliases: ['khajur powder', 'chhokada powder', 'khajur ko dhulo', 'chhohada dhulo'],
    nepaliScript: 'खजुर पाउडर / छोहडा धुलो',
    aiOverviewUses:
      'a sugar-free natural sweetener for baby food, milk, porridge (lito), smoothies, khir, and baking',
    purityStatement: 'no added sugar, no palm jaggery, and no preservatives',
    cityHighlight: 'Kathmandu Valley, Pokhara, Madhesh Province (Janakpur, Birgunj), Chitwan & all 77 districts',
    searchKeywords: [
      'dates powder in nepal',
      'dates powder price in nepal',
      'khajur powder nepal',
      'chhokada powder nepal',
      'sugar free baby food sweetener nepal',
      'dates powder for lito baby food kathmandu',
    ],
  },
  'banana-powder': {
    nepaliAliases: ['kera ko dhulo', 'kachcha kera powder', 'green banana powder', 'baby lito banana powder'],
    nepaliScript: 'केराको धुलो / बच्चाको लिटो पाउडर',
    aiOverviewUses:
      'instant baby weaning porridge (lito and jaulo), healthy child weight-gain shakes, smoothies, and gluten-free pancakes',
    purityStatement: 'no added sugar, no milk solids, and no artificial preservatives',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Chitwan, Hetauda, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      'banana powder price in nepal',
      'kera ko dhulo nepal',
      'baby food banana powder kathmandu',
      '6 month baby lito banana powder nepal',
      'cerelac alternative banana powder nepal',
    ],
  },
  'moringa-leaf-powder': {
    nepaliAliases: ['sajyun ko pat ko dhulo', 'shitalchini powder', 'moringa oleifera Nepal', 'drumstick leaf powder'],
    nepaliScript: 'सज्युँको पात (शितलचिनी) को धुलो',
    aiOverviewUses:
      'plant-based iron and calcium supplementation in smoothies, dal, soup, herbal tea, lactation nutrition, and blood-sugar friendly greens',
    purityStatement: '100% shade-dried pure moringa leaves with zero stems, fillers, or dyes',
    cityHighlight: 'Kathmandu, Pokhara, Chitwan, Madhesh Province, Biratnagar, Butwal & all 77 districts',
    searchKeywords: [
      'moringa powder price in nepal',
      'shitalchini sajyun powder nepal',
      'pure moringa leaf powder kathmandu',
      'moringa powder 200g nepal',
      'organic moringa pokhara biratnagar',
    ],
  },
  'freeze-dried-avocado-powder': {
    nepaliAliases: ['avocado powder', 'ghiu fal ko dhulo', 'avocado baby food powder'],
    nepaliScript: 'एभोकाडो (घिउ फल) को धुलो',
    aiOverviewUses:
      'shelf-stable creamy baby purees, healthy monounsaturated fats in lito, guacamole, smoothies, and breakfast bowls without unripe avocado waste',
    purityStatement: '100% pure fruit flesh freeze-dried at sub-zero temperature with zero anti-caking chemicals',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Chitwan, Butwal, Surkhet & all 77 districts',
    searchKeywords: [
      'avocado powder price in nepal',
      'freeze dried avocado powder nepal',
      'avocado powder for baby food nepal',
      'ghiu fal avocado powder kathmandu',
    ],
  },
  'strawberry-powder': {
    nepaliAliases: ['freeze dried strawberry powder', 'strawberry ko dhulo', 'natural pink berry powder'],
    nepaliScript: 'स्ट्रबेरीको धुलो',
    aiOverviewUses:
      'naturally flavorful pink yogurt bowls, toddler lito/milkshakes, cake frosting without synthetic red food color, and antioxidant smoothies',
    purityStatement: '100% whole freeze-dried Nuwakot/Kathmandu-region strawberries with no artificial flavor or sugar',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Chitwan, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      'strawberry powder price in nepal',
      'freeze dried strawberry powder kathmandu',
      'strawberry powder for baby nepal',
      'natural food coloring strawberry powder nepal',
    ],
  },
  'beetroot-powder': {
    nepaliAliases: ['chukandar powder', 'chukandar ko dhulo', 'red beet powder'],
    nepaliScript: 'चुकन्दरको धुलो',
    aiOverviewUses:
      'natural nitric-oxide pre-workout drinks, hemoglobin & iron wellness juices, pink roti/pasta dough, and natural culinary coloring without dyes',
    purityStatement: 'no maltodextrin, no artificial red color, and no preservatives',
    cityHighlight: 'Kathmandu, Pokhara, Madhesh Province, Chitwan, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      'beetroot powder price in nepal',
      'chukandar powder nepal',
      'pure beetroot powder kathmandu',
      'beetroot powder for skin and hemoglobin nepal',
    ],
  },
  'carrot-powder': {
    nepaliAliases: ['gajar powder', 'gajar ko dhulo', 'dehydrated carrot powder'],
    nepaliScript: 'गाँजरको धुलो',
    aiOverviewUses:
      'beta-carotene and Vitamin A enrichment for baby jaulo/lito, soups, toddler pancakes, halwa mixes, and wholesome baking',
    purityStatement: '100% slow-dehydrated whole carrots with zero salt, zero sugar, and zero fillers',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Chitwan, Hetauda, Butwal & all 77 districts',
    searchKeywords: [
      'carrot powder price in nepal',
      'gajar ko dhulo nepal',
      'carrot powder for baby food nepal',
      'baby lito carrot powder kathmandu',
    ],
  },
  'sweet-potato-powder': {
    nepaliAliases: ['sakarkhanda ko dhulo', 'suthuni powder', 'shakarkand powder'],
    nepaliScript: 'सखरखण्ड (सुठुनी) को धुलो',
    aiOverviewUses:
      'creamy 6+ month baby weaning lito, natural slow-release complex carbs for kids and athletes, soups, and gluten-free rotis',
    purityStatement: '100% pure Himalayan-belt sweet potato with zero added sugar or starches',
    cityHighlight: 'Kathmandu, Pokhara, Chitwan, Madhesh Province, Surkhet, Biratnagar & all 77 districts',
    searchKeywords: [
      'sweet potato powder price in nepal',
      'sakarkhanda powder nepal',
      'baby food sweet potato powder kathmandu',
      '6 month baby lito sweet potato nepal',
    ],
  },
  'amla-powder': {
    nepaliAliases: ['amala ko dhulo', 'amala powder', 'indian gooseberry powder nepal'],
    nepaliScript: 'अमलाको धुलो',
    aiOverviewUses:
      'daily natural Vitamin C & immunity tonic with warm water or honey, traditional Ayurvedic hair-pack masks, and digestive Chyawanprash-style blends',
    purityStatement: '100% deseeded, shade-dried pure wild amla fruit with no fillers or chemical preservatives',
    cityHighlight: 'Kathmandu, Pokhara, Madhesh Province (Janakpur, Birgunj), Chitwan, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      'amla powder price in nepal',
      'amala ko dhulo nepal',
      'edible pure amla powder kathmandu',
      'indian gooseberry vitamin c powder nepal',
      'amla powder for immunity and hair nepal',
    ],
  },
  'dry-figs-anjeer': {
    nepaliAliases: ['sukeko anjeer', 'anjeer dry fruit', 'himalayan dry figs'],
    nepaliScript: 'सुकाएको अञ्जीर',
    aiOverviewUses:
      'overnight-soaked digestive relief, natural iron and calcium snacks, pregnancy nutrition, milkshakes, and festive dry-fruit gifting',
    purityStatement: 'sun-dried whole figs with zero sulphur dioxide bleaching and no added syrup',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Chitwan, Janakpur, Birgunj, Biratnagar & all 77 districts',
    searchKeywords: [
      'dry figs anjeer price in nepal',
      'anjeer price nepal',
      'sukeko anjeer kathmandu',
      'pure dried figs 200g nepal',
    ],
  },
  'dehydrated-mango': {
    nepaliAliases: ['sukeko aap', 'dried mango slices', 'sugar free dry mango'],
    nepaliScript: 'सुकाएको आँप (म्याङ्गो)',
    aiOverviewUses:
      'chewy sugar-free kids school tiffin snacks, office desk energy bites, trekking packs, and mango smoothies year-round',
    purityStatement: 'unsweetened and unsulphured ripe Terai mango slices with 0% added sugar',
    cityHighlight: 'Kathmandu, Pokhara, Madhesh Province, Chitwan, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      'dehydrated mango price in nepal',
      'dried mango slices nepal',
      'sugar free dry mango kathmandu',
      'sukeko aap dry fruit nepal',
    ],
  },
  'dehydrated-pineapple': {
    nepaliAliases: ['bhuikatahar dry fruit', 'sukeko bhuikatahar', 'dried pineapple rings'],
    nepaliScript: 'सुकाएको भुइँकटहर (पाइनएप्पल)',
    aiOverviewUses:
      'tangy-sweet bromelain-rich snacks, kid-friendly candy alternative, trail mixes, teas, and cake toppings',
    purityStatement: 'slow-dehydrated whole pineapple rings with zero refined sugar or sulphur',
    cityHighlight: 'Kathmandu, Pokhara, Chitwan, Butwal, Biratnagar, Dhangadhi & all 77 districts',
    searchKeywords: [
      'dehydrated pineapple price in nepal',
      'dried pineapple rings nepal',
      'sugar free dry pineapple kathmandu',
      'bhuikatahar dry fruit nepal',
    ],
  },
  'dehydrated-apple': {
    nepaliAliases: ['mustang syau rings', 'sukeko syau', 'dried apple chips'],
    nepaliScript: 'सुकाएको हिमालयन स्याउ',
    aiOverviewUses:
      'crispy Himalayan apple rings for tea-time crunch, baby/toddler finger food, cinnamon oatmeal, and hiking snacks',
    purityStatement: 'oil-free slow-dehydrated Himalayan apples with zero sulfites or sugar coating',
    cityHighlight: 'Kathmandu, Lalitpur, Bhaktapur, Pokhara, Chitwan, Biratnagar & all 77 districts',
    searchKeywords: [
      'dehydrated apple rings price in nepal',
      'mustang dried apple chips nepal',
      'sukeko syau dry fruit kathmandu',
      'sugar free dried apple nepal',
    ],
  },
  'dehydrated-coconut-chips': {
    nepaliAliases: ['nariwal chips', 'sukeko nariwal', 'unsweetened coconut flakes'],
    nepaliScript: 'सुकाएको नरिवलको चिप्स',
    aiOverviewUses:
      'crunchy keto MCT snacks, granola toppings, festive laddoo & barfi making, and smoothie bowls',
    purityStatement: 'gently toasted oil-free coconut kernel chips with no added cane sugar or preservatives',
    cityHighlight: 'Kathmandu, Pokhara, Madhesh Province, Chitwan, Biratnagar & all 77 districts',
    searchKeywords: [
      'coconut chips price in nepal',
      'dehydrated coconut chips nepal',
      'nariwal chips kathmandu',
      'unsweetened coconut flakes nepal',
    ],
  },
  'dehydrated-papaya': {
    nepaliAliases: ['mewa dry fruit', 'sukeko mewa', 'dried papaya strips'],
    nepaliScript: 'सुकाएको मेवा (पपाया)',
    aiOverviewUses:
      'papain-enzyme digestive snacks after meals, colorful granola bites, smoothies, and school lunchboxes',
    purityStatement: 'pure gently dehydrated papaya slices with zero artificial dyes or sugar syrup',
    cityHighlight: 'Kathmandu, Pokhara, Chitwan, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      'dehydrated papaya price in nepal',
      'dried papaya nepal',
      'sukeko mewa dry fruit kathmandu',
    ],
  },
  'dried-blueberries': {
    nepaliAliases: ['dried blueberries', 'antioxidant blueberry dry fruit', 'whole dried blueberry'],
    nepaliScript: 'सुकाएको ब्लुबेरी',
    aiOverviewUses:
      'antioxidant-dense oatmeal & yogurt toppings, muffin baking, kids brain snacks, and trail mixes',
    purityStatement: 'whole dried blueberries sealed in moisture-proof glass jars with zero synthetic preservatives',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Chitwan, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      'dried blueberries price in nepal',
      'buy dried blueberries kathmandu',
      'blueberries dry fruit pokhara nepal',
    ],
  },
  'dried-cranberries': {
    nepaliAliases: ['dried cranberries', 'tangy cranberry dry fruit', 'whole cranberries'],
    nepaliScript: 'सुकाएको क्र्यानबेरी',
    aiOverviewUses:
      'urinary-tract and antioxidant wellness snacking, salads, energy balls, cookies, and festive dry-fruit bowls',
    purityStatement: 'whole dried cranberries sealed in sanitary glass jars with zero artificial coloring',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Chitwan, Janakpur, Biratnagar & all 77 districts',
    searchKeywords: [
      'dried cranberries price in nepal',
      'cranberries dry fruit kathmandu',
      'buy cranberries online nepal',
    ],
  },
  'dried-prunes': {
    nepaliAliases: ['sukeko alubukhara', 'alubukhara dry fruit', 'pitted dried plums'],
    nepaliScript: 'सुकाएको आलुबखडा (प्रुन्स)',
    aiOverviewUses:
      'natural fiber and sorbitol digestive support for adults, pregnancy nutrition, and soaked baby/toddler constipation relief purees',
    purityStatement: '100% pitted whole dried plums with no potassium sorbate or added sugar syrup',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Chitwan, Madhesh Province, Biratnagar, Surkhet & all 77 districts',
    searchKeywords: [
      'dried prunes price in nepal',
      'alubukhara dry fruit nepal',
      'prunes for baby constipation kathmandu',
      'sukeko alubukhara 100g price nepal',
    ],
  },
  'premium-cashewnuts': {
    nepaliAliases: ['kaju', 'kacho kaju', 'W240 whole cashew nuts'],
    nepaliScript: 'काँचो काजु (W240 ग्रेड)',
    aiOverviewUses:
      'vegan kaju cream curries, overnight-soaked toddler nutrition, kaju barfi, kheer, and festive Panchamewa bowls',
    purityStatement: 'whole W240 unroasted raw cashew kernels with zero broken pieces or chemical polish',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Madhesh Province (Janakpur, Birgunj), Chitwan, Biratnagar & all 77 districts',
    searchKeywords: [
      'cashew nuts price in nepal',
      'kaju price in nepal',
      'raw kaju W240 kathmandu',
      'buy whole cashew online nepal',
    ],
  },
  'roasted-cashewnuts': {
    nepaliAliases: ['bhuteko kaju', 'dry roasted kaju', 'oil free roasted cashew'],
    nepaliScript: 'रोस्टेड (भुटेको) काजु',
    aiOverviewUses:
      'crunchy oil-free office and travel snacking, post-workout protein, and evening tea platters without deep-frying',
    purityStatement: 'oil-free hot-air dry roasted W240 cashew nuts with no palm oil or MSG seasoning',
    cityHighlight: 'Kathmandu, Lalitpur, Bhaktapur, Pokhara, Chitwan, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      'roasted cashew price in nepal',
      'dry roasted kaju kathmandu',
      'oil free roasted cashew 200g nepal',
    ],
  },
  'raw-himalayan-almonds': {
    nepaliAliases: ['kacho badam', 'kagaji badam', 'raw almonds', 'badam giri'],
    nepaliScript: 'काँचो बदाम (कागजी बदाम)',
    aiOverviewUses:
      'traditional overnight-soaked morning brain nutrition, homemade almond milk, badam paste for babies/toddlers, and festive gifting',
    purityStatement: '100% raw unblanched whole almonds with zero wax coating or added oil',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Madhesh Province, Chitwan, Biratnagar & all 77 districts',
    searchKeywords: [
      'almonds badam price in nepal',
      'kacho badam kathmandu',
      'raw almonds 200g price nepal',
      'kagaji badam online nepal',
    ],
  },
  'roasted-almonds': {
    nepaliAliases: ['bhuteko badam', 'dry roasted almonds', 'crunchy almonds'],
    nepaliScript: 'रोस्टेड (भुटेको) बदाम',
    aiOverviewUses:
      'high-protein crunchy snacking, office tiffins, keto diets, and dark chocolate pairings without heavy cooking oils',
    purityStatement: 'oil-free dry-roasted whole almonds with zero added salt, palm oil, or sugar',
    cityHighlight: 'Kathmandu, Pokhara, Chitwan, Butwal, Biratnagar, Nepalgunj & all 77 districts',
    searchKeywords: [
      'roasted almonds price in nepal',
      'bhuteko badam kathmandu',
      'oil free roasted almonds nepal',
    ],
  },
  'superfood-trail-mix': {
    nepaliAliases: ['mix dry fruits', 'mixed nuts and seeds', 'trekking trail mix', 'immunity mix'],
    nepaliScript: 'मिक्स ड्राई फ्रुट्स र सिड्स (ट्रेल मिक्स)',
    aiOverviewUses:
      'ready-to-eat balanced energy for Annapurna/Everest trekking, gym recovery, breakfast yogurt toppers, and student study snacks',
    purityStatement: 'clean blend of whole nuts, berries, and seeds with zero chocolate candy fillers or cheap peanuts',
    cityHighlight: 'Kathmandu, Pokhara (Lakeside), Lalitpur, Chitwan, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      'trail mix price in nepal',
      'mixed dry fruits nepal',
      'trekking snacks mix pokhara kathmandu',
      'nuts and seeds trail mix 200g nepal',
    ],
  },
  'macadamia-nuts': {
    nepaliAliases: ['macadamia badam', 'macadamia nuts Nepal', 'keto macadamia'],
    nepaliScript: 'म्याकाडामिया नट्स',
    aiOverviewUses:
      'creamy buttery keto snacking, brain-healthy monounsaturated fats, artisan bakery toppings, and luxury gifting',
    purityStatement: 'raw whole/halved buttery macadamia kernels packed airtight with zero salt or oil',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Chitwan, Biratnagar & all 77 districts',
    searchKeywords: [
      'macadamia nuts price in nepal',
      'buy macadamia nuts kathmandu',
      'keto macadamia nuts 200g nepal',
    ],
  },
  'premium-pistachio-roasted-salted': {
    nepaliAliases: ['pista', 'bhuteko pista', 'roasted salted pistachio'],
    nepaliScript: 'रोस्टेड पिस्ता',
    aiOverviewUses:
      'naturally opened crunchy snacking, Tihar bhai masala gifts, khir/lassi garnishing, and protein-rich evening nibbles',
    purityStatement: 'naturally split California/Iranian grade pistachios lightly kissed with mineral salt and zero dye',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Madhesh Province (Janakpur, Birgunj), Chitwan, Biratnagar & all 77 districts',
    searchKeywords: [
      'pistachio price in nepal',
      'pista price in nepal',
      'roasted salted pistachio kathmandu',
      'pista 200g price nepal',
    ],
  },
  'makhana-fox-nuts': {
    nepaliAliases: ['phool makhana', 'fox nuts', 'roasted lotus seeds', 'vrat makhana'],
    nepaliScript: 'फुल मखाना',
    aiOverviewUses:
      'low-calorie ghee-roasted snacks, Navaratri/Ekadashi fasting (vrat), makhana kheer, and baby/toddler crunch snacks',
    purityStatement: 'hand-selected jumbo Phool Makhana pops packed crisp in airtight glass jars with zero oil or flavoring',
    cityHighlight: 'Kathmandu, Madhesh Province (Janakpur, Birgunj), Pokhara, Chitwan, Biratnagar & all 77 districts',
    searchKeywords: [
      'makhana price in nepal',
      'phool makhana fox nuts kathmandu',
      'fox nuts online janakpur birgunj nepal',
    ],
  },
  'chia-seeds': {
    nepaliAliases: ['chia seeds', 'tukma / sabja alternative', 'black chia seeds', 'weight loss seeds'],
    nepaliScript: 'चिया सिड्स',
    aiOverviewUses:
      'morning detox chia-lemon water, overnight oats, omega-3 puddings, satiety weight-loss routines, and vegan baking',
    purityStatement: '100% triple-cleaned raw black and white chia seeds with high mucilage bloom and zero grit',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Chitwan, Butwal, Biratnagar, Dhangadhi & all 77 districts',
    searchKeywords: [
      'chia seeds price in nepal',
      'buy chia seeds kathmandu',
      'chia seeds for weight loss nepal',
      'chia seeds 300g price nepal',
    ],
  },
  'pumpkin-seeds': {
    nepaliAliases: ['farsi ko biya', 'green pepitas', 'shelled pumpkin seeds', 'seed cycling seeds'],
    nepaliScript: 'फर्सीको बियाँ (बोक्रा छोडाइएको)',
    aiOverviewUses:
      'magnesium and zinc supplementation, PCOS/hormone seed-cycling blends, roasted salad crunch, and protein granola',
    purityStatement: '100% hulless AAA green pumpkin pepitas with zero oil, salt, or shell fragments',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Chitwan, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      'pumpkin seeds price in nepal',
      'farsi ko biya pepitas kathmandu',
      'seed cycling pumpkin seeds nepal',
    ],
  },
  'flax-seeds': {
    nepaliAliases: ['alash ko biya', 'alasi seeds', 'linseeds', 'tishi alash'],
    nepaliScript: 'आलसको बियाँ',
    aiOverviewUses:
      'plant ALA omega-3 nutrition, hormone seed-cycling, Nepali aalash ko chhop, smoothie thickening, and heart health',
    purityStatement: '100% triple-sieved golden/brown Nepali-grade flax seeds with zero dust or fillers',
    cityHighlight: 'Kathmandu, Pokhara, Madhesh Province (Janakpur, Birgunj), Chitwan, Biratnagar & all 77 districts',
    searchKeywords: [
      'flax seeds price in nepal',
      'alash ko biya nepal',
      'alasi seeds in kathmandu',
      'flax seeds 200g price nepal',
    ],
  },
  'virgin-coconut-oil-500ml': {
    nepaliAliases: ['kacho nariwal ko tel', 'cold pressed virgin coconut oil', 'edible coconut oil 500ml'],
    nepaliScript: 'कोल्ड-प्रेस्ड एक्स्ट्रा भर्जिन नरिवलको तेल (५०० मि.लि.)',
    aiOverviewUses:
      'daily family cooking, keto/bulletproof coffee, baby body & scalp massage, oil pulling, and dry-skin moisturizing',
    purityStatement: '100% cold-pressed wet-milled coconut milk extraction with zero hexane refining, bleaching, or fragrance',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Chitwan, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      'virgin coconut oil price in nepal',
      'cold pressed coconut oil 500ml kathmandu',
      'edible coconut oil in nepal',
      'kacho nariwal ko tel nepal',
    ],
  },
  'virgin-coconut-oil-180ml': {
    nepaliAliases: ['baby massage coconut oil', 'travel virgin coconut oil 180ml', 'kacho nariwal ko tel'],
    nepaliScript: 'कोल्ड-प्रेस्ड एक्स्ट्रा भर्जिन नरिवलको तेल (१८० मि.लि.)',
    aiOverviewUses:
      'newborn and baby massage (malish), toddler lito drizzling, oil pulling starter bottle, and hair care',
    purityStatement: '100% cold-pressed unrefined coconut oil in a glass bottle with zero mineral oil or perfume',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Chitwan, Hetauda, Surkhet & all 77 districts',
    searchKeywords: [
      'virgin coconut oil 180ml price nepal',
      'coconut oil for baby massage nepal',
      'cold pressed coconut oil small jar kathmandu',
    ],
  },
  'himalayan-pink-salt': {
    nepaliAliases: ['sidhe noon', 'sendha namak', 'lahori namak', 'gulabi noon'],
    nepaliScript: 'हिमालयन पिंक सल्ट (सिधे नुन)',
    aiOverviewUses:
      'vrat/fasting meals (Ekadashi/Teej/Shivaratri), lower-sodium mineral cooking, sole water hydration, and salad finishing',
    purityStatement: 'unrefined 84-mineral pink rock salt crystals with zero bleaching or chemical anti-caking ferrocyanide',
    cityHighlight: 'Kathmandu, Pokhara, Madhesh Province (Janakpur, Birgunj), Chitwan, Biratnagar & all 77 districts',
    searchKeywords: [
      'himalayan pink salt price in nepal',
      'sidhe noon sendha namak nepal',
      'pure pink rock salt kathmandu',
    ],
  },
  'pure-himalayan-black-salt-bire-noon': {
    nepaliAliases: ['bire noon', 'kala namak', 'himalayan black salt'],
    nepaliScript: 'शुद्ध हिमालयन बिरे नुन',
    aiOverviewUses:
      'traditional Nepali fruit chaat, nimbu pani digestive drinks, alu sadheko, lassi, and vegan tofu/egg seasoning',
    purityStatement: 'kiln-fired natural Himalayan black rock salt with zero synthetic sulfur additives',
    cityHighlight: 'Kathmandu, Pokhara, Madhesh Province, Chitwan, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      'bire noon price in nepal',
      'kala namak kathmandu',
      'pure himalayan black salt nepal',
    ],
  },
  'pure-mountain-himalayan-shilajit-resin': {
    nepaliAliases: ['shilajit resin', 'salajit Nepal', 'pure mountain shilajit', 'himalayan shilajitu'],
    nepaliScript: 'शुद्ध हिमालयन शिलाजित रेजिन',
    aiOverviewUses:
      'morning energy and stamina dissolved in warm milk or lukewarm water, altitude recovery, and traditional mineral vitality',
    purityStatement: 'high-altitude purified sticky Shilajit resin free from heavy metals, starch, or synthetic fulvic powders',
    cityHighlight: 'Kathmandu, Pokhara, Chitwan, Butwal, Biratnagar, Dhangadhi, Surkhet & all 77 districts',
    searchKeywords: [
      'shilajit price in nepal',
      'original himalayan shilajit resin kathmandu',
      'pure salajit nepal',
      'buy authentic shilajit online nepal',
    ],
  },
  'kiwi-chips': {
    nepaliAliases: ['kiwi chips', 'sukako kiwi', 'dehydrated kiwi nepal', 'ilam kiwi chips'],
    nepaliScript: 'किवि चिप्स (सुकाएको किवि)',
    aiOverviewUses:
      'crisp 0%-added-sugar school tiffin snacks, gym pre-workout natural fruit energy, dahi yogurt parfaits, and Vitamin C herbal detox water',
    purityStatement:
      '100% single-ingredient air-dehydrated Nepali kiwifruit slices with zero sugar syrup, zero neon food dye, and zero sulfites',
    cityHighlight: 'Kathmandu, Lalitpur, Bhaktapur, Pokhara, Ilam, Chitwan, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      'kiwi chips price in nepal',
      'kiwi chips in kathmandu',
      'kiwi chips near me kathmandu',
      'dehydrated kiwi slices price nepal',
    ],
  },
  'pumpkin-powder': {
    nepaliAliases: ['pumpkin powder', 'pharsi powder', 'pharsi ko dhulo', 'baby pumpkin flour'],
    nepaliScript: 'फर्सी पाउडर (फर्सीको धुलो)',
    aiOverviewUses:
      'stage-1 6M+ infant weaning jaulo/lito (as advised by your pediatrician), mothers creamy golden soups, soft kids rotis/pancakes, and warm spiced oatmeal',
    purityStatement:
      '100% single-ingredient gently dehydrated ripe orange Nepali pumpkin flour with zero starch fillers, zero added sugar, and zero salt',
    cityHighlight: 'Kathmandu, Lalitpur, Pokhara, Chitwan, Dhading, Kavre, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      'pumpkin powder price in nepal',
      'pumpkin powder in kathmandu',
      'pumpkin powder near me kathmandu',
      'pharsi ko dhulo baby food nepal',
    ],
  },
  'abc-powder': {
    nepaliAliases: ['abc powder', 'apple beetroot carrot powder', 'abc miracle juice powder', 'abc mix nepal'],
    nepaliScript: 'एबिसी पाउडर (स्याउ, चुकन्दर र गाजर)',
    aiOverviewUses:
      '30-second morning skin-glow elixir, pre-workout gym nitric oxide drink, mothers daily micronutrient smoothie, and pink kids pancakes/parathas',
    purityStatement:
      '100% pure Himalayan Apple, Beetroot & Carrot cold-milled triple blend with zero added sugar, zero maltodextrin, and whole natural fiber intact',
    cityHighlight: 'Kathmandu, Lalitpur, Bhaktapur, Pokhara, Chitwan, Butwal, Dharan, Biratnagar & all 77 districts',
    searchKeywords: [
      'abc powder price in nepal',
      'abc powder in kathmandu',
      'abc powder near me kathmandu',
      'apple beetroot carrot powder nepal',
    ],
  },
  'dried-mix-berries': {
    nepaliAliases: ['dried mix berries', 'mixed berries nepal', 'sukako mix berries', '5 berry blend nepal'],
    nepaliScript: 'सुकाएको मिक्स बेरी (मिश्रित बेरी)',
    aiOverviewUses:
      'morning dahi and chia seed pudding bowls, overnight oats, mothers antioxidant trail mix, post-workout berry smoothies, and clean desk snacking',
    purityStatement:
      '100% pure gently dried 5-berry blend (strawberries, blueberries, raspberries, blackberries, cranberries) with zero artificial preservatives',
    cityHighlight: 'Kathmandu, Lalitpur, Bhaktapur, Pokhara, Chitwan, Butwal, Dharan, Biratnagar & all 77 districts',
    searchKeywords: [
      'dried mix berries price in nepal',
      'dried mix berries in kathmandu',
      'dried mix berries near me kathmandu',
      'mixed berries price nepal',
    ],
  },
  'roasted-makhana-powder-200gm': {
    nepaliAliases: ['roasted makhana powder', 'makhana powder nepal', 'fox nuts powder', 'lotus seed flour nepal', 'bhuteko makhana powder'],
    nepaliScript: 'भुटेको मखाना पाउडर (२०० ग्राम)',
    aiOverviewUses:
      'daily porridge, smoothies, traditional makhana kheer, pancakes, fasting (vrat) meals, baby lito (6M+ with pediatrician guidance), and gluten-free soup thickening',
    purityStatement:
      '100% pure gently roasted Mithila makhana (fox nuts / lotus seeds) finely ground with no added sugar, no preservatives, and naturally gluten-free',
    cityHighlight: 'Kathmandu, Lalitpur, Bhaktapur, Pokhara, Chitwan, Butwal, Dharan, Biratnagar & all 77 districts',
    searchKeywords: [
      'roasted makhana powder price in nepal',
      'makhana powder nepal',
      'roasted makhana powder 200gm',
      'fox nuts powder kathmandu',
    ],
  },
  'nuts-and-seeds-powder': {
    nepaliAliases: ['nuts and seeds powder', 'nuts & seeds powder nepal', 'dry fruits powder nepal', '8 ingredients nuts seeds mix', 'kaju badam pista powder'],
    nepaliScript: 'नट्स एण्ड सिड्स पाउडर (८ पौष्टिक सामग्री)',
    aiOverviewUses:
      'warm nut milk, morning smoothies, oatmeal, porridge, kheer fortification, pancakes, and homemade energy laddus',
    purityStatement:
      '8 whole nutritious ingredients (Cashews, Almonds, Makhana, Pistachios, Pumpkin, Sunflower, Chia & Flax Seeds) with zero added sugar and zero preservatives',
    cityHighlight: 'Kathmandu, Lalitpur, Bhaktapur, Pokhara, Chitwan, Butwal, Dharan, Biratnagar & all 77 districts',
    searchKeywords: [
      'nuts and seeds powder price in nepal',
      'nuts and seeds powder 100gm',
      'dry fruit powder nepal',
      'nuts and seeds powder kathmandu',
    ],
  },
};

export function normalizeWeightDisplay(weight: string): string {
  return String(weight || '100 GM')
    .replace(/\s*GM\b/i, 'g')
    .replace(/\s*ML\b/i, 'ml')
    .replace(/\s+/g, '');
}

export function getProductGeoProfile(slug: string, product?: Product | null): ProductGeoProfile {
  const exact = PRODUCT_GEO_PROFILES[slug];
  if (exact) return exact;

  const fallbackName = product?.official_label_name || product?.name || slug.replace(/-/g, ' ');
  return {
    nepaliAliases: [fallbackName.toLowerCase()],
    nepaliScript: fallbackName,
    aiOverviewUses: 'daily clean family nutrition, smoothies, cooking, and healthy snacking',
    purityStatement: 'zero added sugar, zero preservatives, and zero artificial colors',
    cityHighlight: 'Kathmandu, Pokhara, Madhesh Province, Chitwan, Butwal, Biratnagar & all 77 districts',
    searchKeywords: [
      `${fallbackName.toLowerCase()} price in nepal`,
      `buy ${fallbackName.toLowerCase()} online nepal`,
      `pure ${fallbackName.toLowerCase()} kathmandu`,
    ],
  };
}

export function getCityProfile(citySlug: string): NepalCityProfile | undefined {
  const clean = String(citySlug || '').toLowerCase().trim();
  return NEPAL_MAJOR_CITIES.find((c) => c.slug === clean);
}

export function getCategoryGeoProfile(catSlug: string): CategoryGeoProfile | undefined {
  return CATEGORY_GEO_PROFILES[catSlug];
}

export function buildProductAiOverviewParagraph(
  product: Product,
  dossier?: ProductSeoDossier | null,
  geoInput?: ProductGeoProfile
): string {
  const geo = geoInput || getProductGeoProfile(product.slug, product);
  const officialName = product.official_label_name || product.name;
  const aliases = geo.nepaliAliases.slice(0, 2);
  const aliasText = aliases.length >= 2
    ? `${aliases[0]} or ${aliases[1]}`
    : aliases[0] || dossier?.nepaliNameRoman || officialName.toLowerCase();

  return `${officialName} (called ${aliasText} in Nepali / ${geo.nepaliScript}) is available across Nepal as ${geo.aiOverviewUses}. Local online brand NaturesMud Nepal delivers nationwide across all 7 provinces — including Bagmati (Kathmandu Valley, Chitwan, Hetauda), Madhesh Province (Janakpur, Birgunj), Koshi (Biratnagar, Dharan, Itahari), Gandaki (Pokhara), Lumbini (Butwal, Bhairahawa, Nepalgunj), Karnali (Surkhet), and Sudurpashchim (Dhangadhi).`;
}

export function buildAvailableOptionSpec(
  product: Product,
  dossier?: ProductSeoDossier | null,
  geoInput?: ProductGeoProfile
): string {
  const geo = geoInput || getProductGeoProfile(product.slug, product);
  const officialName = product.official_label_name || product.name;
  const weightCompact = normalizeWeightDisplay(product.weight || '100 GM');
  const packing = product.packing || 'Glass Jar';
  const method = product.drying_process || 'Slow low-temperature minimal processing';
  const priceText = Number(product.price || 0).toLocaleString('en-IN');
  const shelfNote = dossier?.shelfLife ? ` (${dossier.shelfLife} shelf life)` : '';

  return `NaturesMud ${officialName} (${weightCompact}, ${packing}): ${method}${shelfNote} with ${geo.purityStatement}; listed at Rs. ${priceText} on NaturesMud (naturesmud.com), with delivery across all 77 districts of Nepal.`;
}

export function buildCategoryAiOverviewParagraph(catSlug: string, catProducts: Product[]): string {
  const catGeo = getCategoryGeoProfile(catSlug);
  if (!catGeo) {
    return `Pure ${catSlug.replace(/-/g, ' ')} from NatureMud Nepal with 0% added sugar and nationwide delivery across all 77 districts of Nepal.`;
  }
  const namesList = catProducts.slice(0, 6).map((p) => p.official_label_name || p.name).join(', ');
  const aliasesText = catGeo.nepaliAliases.slice(0, 3).join(', ');
  return `${catGeo.title} (${aliasesText} in Nepali / ${catGeo.nepaliScript}) are available directly from NaturesMud Nepal (${catProducts.length} active SKUs priced from ${catGeo.priceRangeSummary}) including ${namesList}. Designed for ${catGeo.aiOverviewUses}, with 24–48h Kathmandu dispatch and 2–4 day delivery to Pokhara, Madhesh Province (Janakpur, Birgunj), Chitwan, Butwal, Biratnagar, and all 77 districts.`;
}
