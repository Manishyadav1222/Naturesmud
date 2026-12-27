import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { products, normalizeProduct } from '@/lib/data/products';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';
import { Sparkles, ShieldCheck, Truck, CheckCircle2, HeartPulse, ArrowRight, Baby, Dumbbell, Coffee } from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'Buy Superfood Powders in Nepal | 100% Pure | NatureMud',
  },
  description:
    'Shop cold-milled superfood powders in Nepal: Beetroot, Moringa, Sweet Potato, Banana, Carrot, Avocado & Strawberry. 0 additives, fast delivery.',
  alternates: {
    canonical: `${siteConfig.url || 'https://naturesmud.com'}/superfood-powders-nepal`,
  },
  openGraph: {
    title: 'Pure Superfood Powders in Nepal — 0 Fillers, 0 Additives | NatureMud',
    description:
      'Single-ingredient dehydrated superfood powders in Nepal for daily wellness, gym endurance, and pediatrician-advised baby weaning. Fast delivery across Nepal.',
    url: `${siteConfig.url || 'https://naturesmud.com'}/superfood-powders-nepal`,
    siteName: 'NatureMud',
    images: [
      {
        url: `${siteConfig.url || 'https://naturesmud.com'}/products/strawberry-powder-v2.jpg`,
        width: 1200,
        height: 630,
        alt: 'Superfood Powders in Nepal - NatureMud',
      },
    ],
    type: 'website',
  },
};

const faqs = [
  {
    q: 'What superfood powders can I buy in Nepal?',
    a: 'NatureMud offers single-ingredient pure powders in Nepal including Beetroot Powder (for nitric oxide stamina & blood pressure), Moringa Leaf Powder (rich in plant iron & vitamins), Sweet Potato Powder (prebiotic carbs & baby weaning), Raw Banana Powder (potassium & gut health), Carrot Powder (beta-carotene provitamin A), Dates Powder (natural sweetener substitute for white sugar), Freeze-Dried Avocado Powder, and Strawberry Powder.',
  },
  {
    q: 'Are NatureMud superfood powders safe for baby weaning in Nepal?',
    a: 'Yes. Complementary solid foods can be introduced from 6 months, as advised by your pediatrician. NatureMud Sweet Potato Powder, Banana Powder, Carrot Powder, and Dates Powder contain zero maltodextrin, zero added sugar, and zero preservatives—making them wholesome single-ingredient staples for home-cooked lito and jaulo.',
  },
  {
    q: 'How do you consume superfood powders daily?',
    a: 'Whisk 1 teaspoon into warm water, milk, or a morning smoothie. For pre-workout endurance, mix Beetroot Powder in cold water 30 minutes before exercise. For baby weaning, mix 1 teaspoon of Sweet Potato or Banana Powder with 3 tablespoons of warm boiled water or breast milk.',
  },
  {
    q: 'What is the price of superfood powders in Nepal?',
    a: 'NatureMud pure superfood powders are priced between Rs. 400 and Rs. 1,200 per 100g airtight food-grade glass jar, depending on the rare fruit or vegetable variety (e.g., Dates Powder is Rs. 400, Sweet Potato Powder is Rs. 510, Beetroot Powder is Rs. 450, and Freeze-Dried Avocado Powder is Rs. 1,200).',
  },
  {
    q: 'Do you deliver across Nepal with Cash on Delivery?',
    a: 'Yes, we provide 24–48 hour delivery inside Kathmandu Valley and deliver via express courier across all 77 districts of Nepal including Pokhara, Chitwan, Butwal, Biratnagar, Dharan, and Nepalgunj with Cash on Delivery.',
  },
];

export default function SuperfoodPowdersNepalPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const powderProducts = products
    .filter((p) => p.categorySlug === 'powders' && p.isActive !== false)
    .map((p) => normalizeProduct(p));

  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/superfood-powders-nepal#page`,
        url: `${baseUrl}/superfood-powders-nepal`,
        name: 'Pure Superfood Powders in Nepal | NatureMud',
        description:
          '100% pure dehydrated and freeze-dried superfood powders in Nepal with zero maltodextrin or additives.',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'Superfood Powders Nepal', item: `${baseUrl}/superfood-powders-nepal` },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/superfood-powders-nepal#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${baseUrl}/superfood-powders-nepal#products`,
        name: 'Superfood Powders Available in Nepal',
        numberOfItems: powderProducts.length,
        itemListElement: powderProducts.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.name,
          url: `${baseUrl}/products/${p.slug}`,
          image: p.image?.startsWith('http') ? p.image : `${baseUrl}${p.image}`,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <main className="min-h-screen bg-[#FAF7F2]">
        {/* Breadcrumb */}
        <nav className="max-w-7xl mx-auto px-4 pt-6 pb-2 text-sm text-gray-500" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="hover:text-[#3A6B35]">Home</Link></li>
            <li className="text-gray-300">/</li>
            <li><Link href="/category/powders" className="hover:text-[#3A6B35]">Powders</Link></li>
            <li className="text-gray-300">/</li>
            <li className="text-[#3A6B35] font-medium" aria-current="page">Superfood Powders Nepal</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 py-10 md:py-16">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              100% WHOLE FOOD · 0 MALTODEXTRIN · COLD-MILLED
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#242220] font-serif leading-tight mb-4">
              Pure Superfood Powders in Nepal — 0 Fillers, 0 Added Sugar
            </h1>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-6">
              Cold-milled whole vegetable and fruit powders crafted for modern Nepali lifestyles. Whether for natural gym nitric oxide, clean baby weaning, or morning wellness drinks — enjoy concentrated nutrition in every spoonful.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gray-500">
              <span className="flex items-center gap-1"><Truck className="w-4 h-4 text-[#3A6B35]" /> 24h Valley Delivery</span>
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-[#3A6B35]" /> Food-Grade Glass Jars</span>
              <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-[#3A6B35]" /> 100% Single Ingredient</span>
            </div>
          </div>
        </section>

        {/* Product Catalog Grid */}
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#242220] font-serif">
                Shop Superfood Powders in Nepal
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Showing {powderProducts.length} clean, cold-milled powder varieties
              </p>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-[#3A6B35] hover:underline flex items-center gap-1"
            >
              View Full Catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {powderProducts.map((p) => (
              <ProductCard key={p.id || p.slug} product={p} />
            ))}
          </div>
        </section>

        {/* Usage Pillars */}
        <section className="bg-white border-y border-gray-200/70 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#242220] font-serif mb-4">
                3 Ways Nepali Families Use NatureMud Superfood Powders
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
                Discover versatile ways to incorporate clean vegetable and fruit powders into everyday Nepali cooking and routines.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1: Baby Weaning */}
              <div className="p-8 rounded-3xl bg-[#FAF7F2] border border-[#D9A441]/30 flex flex-col justify-between">
                <div>
                  <div className="p-3 w-fit rounded-2xl bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
                    <Baby className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-xl text-[#242220] font-serif mb-3">
                    Pediatrician-Guided Baby Weaning
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    For babies transitioning to solids <em>(from 6 months, as advised by your pediatrician)</em>, whisk single-ingredient <strong>Sweet Potato Powder</strong>, <strong>Banana Powder</strong>, or <strong>Carrot Powder</strong> into warm water or jaulo for a fresh, lump-free meal in 90 seconds.
                  </p>
                </div>
                <Link
                  href="/baby-weaning"
                  className="text-sm font-semibold text-[#3A6B35] hover:underline flex items-center gap-1 pt-4 border-t border-gray-200/60"
                >
                  Explore Baby Weaning Guide <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Card 2: Gym & Pre-Workout */}
              <div className="p-8 rounded-3xl bg-[#FAF7F2] border border-[#D9A441]/30 flex flex-col justify-between">
                <div>
                  <div className="p-3 w-fit rounded-2xl bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
                    <Dumbbell className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-xl text-[#242220] font-serif mb-3">
                    Natural Workout Endurance
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    Replace artificial caffeine pre-workouts with natural dietary nitrates from <strong>Beetroot Powder</strong>. Promotes nitric oxide vasodilation, improved muscle blood flow, and sustained stamina for Kathmandu gym-goers and marathoners.
                  </p>
                </div>
                <Link
                  href="/gym-fitness"
                  className="text-sm font-semibold text-[#3A6B35] hover:underline flex items-center gap-1 pt-4 border-t border-gray-200/60"
                >
                  Explore Gym &amp; Fitness Range <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Card 3: Morning Wellness Drinks */}
              <div className="p-8 rounded-3xl bg-[#FAF7F2] border border-[#D9A441]/30 flex flex-col justify-between">
                <div>
                  <div className="p-3 w-fit rounded-2xl bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
                    <Coffee className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-xl text-[#242220] font-serif mb-3">
                    Morning Energy &amp; Gut Health
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    Stir <strong>Moringa Leaf Powder</strong> (Sajiwan) or <strong>Barley Grass Powder</strong> into morning warm lemon water for plant-based iron, antioxidants, and digestive harmony. Sweeten with fiber-rich <strong>Dates Powder</strong> instead of refined sugar.
                  </p>
                </div>
                <Link
                  href="/sugar-free"
                  className="text-sm font-semibold text-[#3A6B35] hover:underline flex items-center gap-1 pt-4 border-t border-gray-200/60"
                >
                  Explore Sugar-Free Lifestyle <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#242220] font-serif mb-2">
              Frequently Asked Questions — Superfood Powders Nepal
            </h2>
            <p className="text-sm text-gray-500">
              Clear answers on storage, dosage, baby safety, and delivery
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm">
                <h3 className="font-semibold text-[#242220] text-base mb-2">
                  {faq.q}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

