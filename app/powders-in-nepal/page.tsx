import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { products, normalizeProduct } from '@/lib/data/products';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';
import { Sparkles, ShieldCheck, Truck, CheckCircle2, ArrowRight, MapPin, Baby, Dumbbell, Leaf, AlertTriangle, Coffee } from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'Superfood & Baby Powders in Nepal | NatureMud',
  },
  description:
    'Shop cold-milled superfood powders in Nepal: Beetroot, Moringa, Sweet Potato, Banana, Carrot, Avocado & Dates. 0 additives, fast Nepal delivery.',
  alternates: {
    canonical: `${siteConfig.url || 'https://naturesmud.com'}/powders-in-nepal`,
    languages: {
      'en-NP': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-nepal`,
      'ne-NP': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-nepal`,
      'x-default': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-nepal`,
    },
  },
  openGraph: {
    title: 'Pure Powders in Nepal — Kathmandu, Pokhara & 77 Districts | NatureMud',
    description:
      'Buy 100% pure single-ingredient superfood, vegetable & fruit powders in Nepal. Zero maltodextrin, zero added sugar, airtight glass jars. Cash on Delivery across Nepal.',
    url: `${siteConfig.url || 'https://naturesmud.com'}/powders-in-nepal`,
    siteName: 'NatureMud',
    images: [
      {
        url: `${siteConfig.url || 'https://naturesmud.com'}/products/strawberry-powder-v2.jpg`,
        width: 1200,
        height: 630,
        alt: 'Pure Powders in Nepal - NatureMud',
      },
    ],
    type: 'website',
  },
};

const cityList = [
  {
    name: 'Kathmandu',
    slug: 'powders-in-kathmandu',
    delivery: 'Same Day / 24–48 Hours',
    outlets: 'Sitapaila (HQ), Gongabu, Kapan, Chabahil',
    badge: 'Express Dispatch',
  },
  {
    name: 'Lalitpur & Bhaktapur',
    slug: 'nepal/lalitpur',
    delivery: '24–48 Hours',
    outlets: 'Kids Kottage Kupondol Showroom & Thimi',
    badge: 'Bagmati Valley COD',
  },
  {
    name: 'Madhesh Province (Janakpur & Birgunj)',
    slug: 'nepal/madhesh-province',
    delivery: '2–4 Business Days',
    outlets: 'Janakpur, Birgunj, Bardibas & All 8 Districts',
    badge: 'Madhesh Pradesh COD',
  },
  {
    name: 'Pokhara',
    slug: 'powders-in-pokhara',
    delivery: '2–3 Business Days',
    outlets: 'Kids Kottage Pokhara Showroom',
    badge: 'Retail Partner Outlet',
  },
  {
    name: 'Chitwan (Bharatpur / Narayangarh)',
    slug: 'powders-in-chitwan',
    delivery: '1–3 Business Days',
    outlets: 'Courier Doorstep Delivery & COD',
    badge: 'Fast Terai Shipping',
  },
  {
    name: 'Butwal & Bhairahawa',
    slug: 'powders-in-butwal',
    delivery: '2–4 Business Days',
    outlets: 'Courier Doorstep Delivery & COD',
    badge: 'Lumbini Express',
  },
  {
    name: 'Biratnagar, Dharan & Itahari',
    slug: 'powders-in-biratnagar',
    delivery: '2–4 Business Days',
    outlets: 'Courier Doorstep Delivery & COD',
    badge: 'Koshi Province COD',
  },
  {
    name: 'Hetauda, Nepalgunj, Surkhet & Dhangadhi',
    slug: 'nepal/surkhet',
    delivery: '2–5 Business Days',
    outlets: 'Baby Love Hetauda & Kids Kottage Surkhet + Courier',
    badge: 'All 7 Provinces COD',
  },
];

const faqs = [
  {
    q: 'Where can I buy pure food powders in Nepal?',
    a: 'You can buy 100% pure, single-ingredient food and superfood powders directly online at naturesmud.com or at our Sitapaila, Kathmandu headquarters and partner outlets across Gongabu Arya Complex, Kapan, Chabahil, Kupondol, Pokhara, Hetauda, and Surkhet. We deliver within 24–48 hours inside Kathmandu Valley and across all 77 districts of Nepal including Madhesh Province (Janakpur, Birgunj).',
  },
  {
    q: 'What types of powders are available on NatureMud Nepal?',
    a: 'NatureMud specializes in 100% whole-food cold-milled and freeze-dried powders with zero chemical additives: 1) Immunity & Wellness Powders (Amla Powder, Beetroot Powder, Moringa Leaf Powder), 2) Baby Weaning Powders (Sweet Potato Powder, Banana Powder, Carrot Powder, Dates Powder / Khajur / Chhokada from 6m+), and 3) Pure Fruit Powders (Freeze-Dried Avocado Powder, Freeze-Dried Strawberry Powder).',
  },
  {
    q: 'What is the price of pure powders in Nepal (NPR)?',
    a: 'Prices range from Rs. 400 to Rs. 1,395 per airtight glass jar: Dates Powder (100g) is Rs. 400, Beetroot Powder (100g) is Rs. 430, Carrot Powder (80g) is Rs. 490, Amla Powder (100g) is Rs. 495, Sweet Potato Powder (100g) is Rs. 510, Banana Powder (100g) is Rs. 650, Moringa Leaf Powder (200g) is Rs. 690, Freeze-Dried Avocado Powder (80g) is Rs. 790, and Freeze-Dried Strawberry Powder (80g) is Rs. 1,395.',
  },
  {
    q: 'Are these powders safe for 6-month-old baby weaning in Nepal?',
    a: 'Yes. Complementary solid feeding can begin from 6 months, as advised by your pediatrician. NatureMud Sweet Potato Powder, Banana Powder, Carrot Powder, and Dates Powder contain zero maltodextrin, zero added cane sugar, and zero preservatives—making them ideal for preparing smooth, fresh homemade lito and jaulo in 90 seconds.',
  },
  {
    q: 'How are powders delivered to major cities outside Kathmandu?',
    a: 'We ship via express air and road couriers with Cash on Delivery (COD) to Pokhara, Madhesh Province (Janakpur, Birgunj), Chitwan, Butwal, Bhairahawa, Biratnagar, Dharan, Itahari, Hetauda, Nepalgunj, Surkhet, and Dhangadhi. Orders above Rs. 3,000 receive free shipping.',
  },
];

export default function PowdersInNepalPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const powderProducts = products
    .filter((p) => p.categorySlug === 'powders' && p.isActive !== false)
    .map((p) => normalizeProduct(p));

  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/powders-in-nepal#page`,
        url: `${baseUrl}/powders-in-nepal`,
        name: 'Pure Powders in Nepal — Kathmandu, Pokhara & Nationwide | NatureMud',
        description:
          'Buy 100% pure single-ingredient superfood, vegetable and fruit powders in Nepal with zero additives and nationwide delivery.',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'Powders in Nepal', item: `${baseUrl}/powders-in-nepal` },
          ],
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${baseUrl}/powders-in-nepal#products`,
        name: 'Pure Food Powders Available in Nepal',
        numberOfItems: powderProducts.length,
        itemListElement: powderProducts.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.name,
          url: `${baseUrl}/products/${p.slug}`,
          image: p.image?.startsWith('http') ? p.image : `${baseUrl}${p.image}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/powders-in-nepal#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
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
            <li className="text-[#3A6B35] font-medium" aria-current="page">Powders in Nepal</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 py-10 md:py-16 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            100% PURE · COLD-MILLED · ZERO ADDITIVES · NEPAL
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#242220] font-serif leading-tight mb-4">
            Pure Powders in Nepal — Kathmandu, Pokhara &amp; Major Cities
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6">
            Looking for authentic vegetable, fruit, and superfood powders in Nepal? NatureMud provides 100% single-ingredient, cold-milled whole foods sealed in food-grade glass jars. Fast 24-hour delivery in Kathmandu and express courier to all 77 districts.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gray-600">
            <span className="flex items-center gap-1"><Truck className="w-4 h-4 text-[#3A6B35]" /> 24h Kathmandu Valley Delivery</span>
            <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-[#3A6B35]" /> Outlets in Kathmandu &amp; Pokhara</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-[#3A6B35]" /> Cash on Delivery Nationwide</span>
          </div>
        </section>

        {/* City-Specific Quick Hubs */}
        <section className="max-w-7xl mx-auto px-4 pb-12">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#242220] font-serif">
                  Find Powders in Your City (Delivery &amp; Partner Showrooms)
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Select your city for verified local stock, delivery timeframes, and physical showroom locations:
                </p>
              </div>
              <Link
                href="/locations"
                className="text-xs sm:text-sm font-semibold text-[#3A6B35] hover:underline flex items-center gap-1"
              >
                All 77-District Hubs <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {cityList.map((city) => (
                <Link
                  key={city.slug}
                  href={`/${city.slug}`}
                  className="group bg-[#FAF7F2] rounded-2xl p-4 border border-stone-200 hover:border-[#3A6B35] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#3A6B35]/15 text-[#3A6B35] mb-2 inline-block">
                      {city.badge}
                    </span>
                    <h3 className="font-bold text-base text-[#242220] group-hover:text-[#3A6B35] transition-colors font-serif mb-1">
                      {city.name}
                    </h3>
                    <p className="text-xs text-gray-500 mb-2">
                      <strong>ETA:</strong> {city.delivery}
                    </p>
                    <p className="text-[11px] text-gray-600 line-clamp-2">
                      {city.outlets}
                    </p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-gray-200/60 flex items-center text-xs font-semibold text-[#3A6B35] group-hover:translate-x-1 transition-transform">
                    Explore {city.name} <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Product Catalog Grid */}
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#242220] font-serif">
                Shop 100% Pure Food Powders in Nepal
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Showing {powderProducts.length} single-ingredient, additive-free whole food powders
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

        {/* Educational Matrix: 4 Powder Categories in Nepal */}
        <section className="bg-white border-y border-gray-200/70 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#242220] font-serif mb-4">
                Understanding Powders in Nepal: Why Single-Ingredient Wins
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
                Most commercial powdered drinks in Nepal contain 30%–60% maltodextrin, cane sugar, and synthetic flavor. NatureMud preserves intact plant nutrition.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Category 1 */}
              <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-stone-200">
                <div className="p-3 w-fit rounded-xl bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
                  <Leaf className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-[#242220] font-serif mb-2">
                  1. Superfood Powders
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  <strong>Beetroot Powder &amp; Moringa Leaf Powder:</strong> Rich in dietary nitrates for athletic vasodilation and plant iron for daily stamina.
                </p>
                <Link href="/products/beetroot-powder" className="text-xs font-semibold text-[#3A6B35] hover:underline">
                  View Beetroot Powder &rarr;
                </Link>
              </div>

              {/* Category 2 */}
              <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-stone-200">
                <div className="p-3 w-fit rounded-xl bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
                  <Baby className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-[#242220] font-serif mb-2">
                  2. Baby Weaning Powders
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  <strong>Sweet Potato, Banana &amp; Carrot:</strong> Single-ingredient root and fruit flours for lump-free lito and jaulo <em>(from 6m, pediatrician advised)</em>.
                </p>
                <Link href="/baby-weaning" className="text-xs font-semibold text-[#3A6B35] hover:underline">
                  Read Baby Weaning Guide &rarr;
                </Link>
              </div>

              {/* Category 3 */}
              <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-stone-200">
                <div className="p-3 w-fit rounded-xl bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
                  <Coffee className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-[#242220] font-serif mb-2">
                  3. Natural Sugar Replacers
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  <strong>Dates Powder (Khajur):</strong> 100% whole dehydrated dry dates milled into a fine sweetener. 0% refined white cane sugar.
                </p>
                <Link href="/products/dates-powder" className="text-xs font-semibold text-[#3A6B35] hover:underline">
                  View Dates Powder &rarr;
                </Link>
              </div>

              {/* Category 4 */}
              <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-stone-200">
                <div className="p-3 w-fit rounded-xl bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
                  <Dumbbell className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-[#242220] font-serif mb-2">
                  4. Fruit &amp; Specialty Powders
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mb-3">
                  <strong>Freeze-Dried Avocado &amp; Strawberry:</strong> Pure fruit pulp flash-frozen to retain healthy monounsaturated fats and active Vitamin C.
                </p>
                <Link href="/products/strawberry-powder" className="text-xs font-semibold text-[#3A6B35] hover:underline">
                  View Strawberry Powder &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#242220] font-serif mb-2">
              Frequently Asked Questions — Powders in Nepal
            </h2>
            <p className="text-sm text-gray-500">
              Clear answers regarding pricing, purity, baby weaning, and city delivery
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

