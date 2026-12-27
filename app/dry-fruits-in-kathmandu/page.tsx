import type { Metadata } from 'next';
import Link from 'next/link';
import { products, normalizeProduct } from '@/lib/data/products';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Dry Fruits in Kathmandu | 24h Delivery | NatureMud',
  },
  description:
    'Buy pure dry fruits & dehydrated fruits in Kathmandu with 24–48h Sitapaila HQ delivery & Valley outlets. 0% sugar. Rs. 415–690. COD available.',
  alternates: {
    canonical: 'https://naturesmud.com/dry-fruits-in-kathmandu',
  },
  openGraph: {
    title: 'Dry Fruits in Kathmandu — 24h Delivery & Partner Outlets | NatureMud',
    description:
      'Pure dry fruits and dehydrated fruits in Kathmandu. 0% sulphur, 0% preservatives. Dried Prunes, Mango, Figs, Blueberries, Cranberries, Apple Rings.',
    url: 'https://naturesmud.com/dry-fruits-in-kathmandu',
    siteName: 'NatureMud',
    type: 'website',
  },
};

const showrooms = [
  {
    name: 'NatureMud Flagship Dispatch & HQ',
    area: 'Sitapaila, Nagarjun-4',
    address: 'Sitapaila, Nagarjun-4, Kathmandu 44600',
    landmarks: 'West Ring Road corridor, fast valley-wide dispatch',
    phone: '+977-9713888002',
    hours: 'Sun–Fri: 9:00 AM – 6:00 PM',
  },
  {
    name: 'Arya Complex Partner Showroom',
    area: 'Gongabu & New Buspark',
    address: 'Arya Complex, Gongabu, Ring Road, Kathmandu',
    landmarks: 'Near New Bus Park & Samakhusi',
    phone: '+977-9713888002',
    hours: 'Sun–Sat: 9:30 AM – 6:30 PM',
  },
  {
    name: 'Kupondol Lalitpur Partner Outlet',
    area: 'Kupondol, Patan',
    address: 'Kupondol Height, Lalitpur (across Bagmati Bridge)',
    landmarks: 'Walking distance from Thapathali and Sanepa',
    phone: '+977-9713888002',
    hours: 'Sun–Sat: 10:00 AM – 7:00 PM',
  },
  {
    name: 'Kapan North Valley Showroom',
    area: 'Kapan & Mandikhatar',
    address: 'Kapan Main Road, Kathmandu',
    landmarks: 'Near Kapan Monastery turn & Budhanilkantha belt',
    phone: '+977-9713888002',
    hours: 'Sun–Sat: 9:00 AM – 6:30 PM',
  },
  {
    name: 'Chabahil East Valley Outlet',
    area: 'Chabahil & Bouddha',
    address: 'Chabahil Chowk corridor, Kathmandu',
    landmarks: 'Near Bouddhanath Stupa corridor & Ring Road',
    phone: '+977-9713888002',
    hours: 'Sun–Sat: 9:30 AM – 7:00 PM',
  },
];

const faqs = [
  {
    q: 'Where can I buy pure dry fruits in Kathmandu?',
    a: 'You can buy pure, 0% added sugar dry fruits and dehydrated fruits at NatureMud. Dispatched from Sitapaila HQ and stocked at partner showrooms across Kathmandu Valley (Gongabu Arya Complex, Kupondol Lalitpur, Kapan, and Chabahil) or online at naturesmud.com for 24–48h home delivery with Cash on Delivery.',
  },
  {
    q: 'What is the price of dry fruits in Kathmandu?',
    a: 'NatureMud dry fruits and dehydrated fruits in Kathmandu range from Rs. 415 to Rs. 690: Dried Cranberries 100g (Rs. 415), Dehydrated Papaya 80g (Rs. 450), Dehydrated Coconut Chips 100g (Rs. 475), Dried Prunes 100g (Rs. 495), Dehydrated Apple 100g (Rs. 510), Dehydrated Pineapple 100g (Rs. 590), Dehydrated Mango 100g (Rs. 595), Dried Blueberries 100g (Rs. 650), and Dry Figs / Anjeer 200g (Rs. 690).',
  },
  {
    q: 'Do you deliver dry fruits same-day in Kathmandu?',
    a: 'Yes! Orders placed before 1:00 PM inside Kathmandu Valley (Kathmandu, Lalitpur, Bhaktapur) are dispatched within 24–48 hours. The delivery fee is a flat Rs. 100, and delivery is completely free for orders of Rs. 3,000 or above.',
  },
  {
    q: 'How do NatureMud dry fruits compare to supermarket dry fruits in Kathmandu?',
    a: 'Supermarket and grocery store dry fruits in Kathmandu are typically candied fruits imported in bulk, steeped in 50–70% refined cane sugar syrup and treated with chemical sulphur dioxide (E220) to mask age and preserve color. NatureMud provides 100% single-ingredient dehydrated fruits with zero sugar, zero sulphur, and zero artificial dyes.',
  },
  {
    q: 'Where can I find dry fruits near me in Lalitpur or Bhaktapur?',
    a: 'In Lalitpur, visit our partner showroom in Kupondol Height (near Thapathali bridge & Sanepa). For Bhaktapur, order online at naturesmud.com for express 24h delivery directly to your home or office in Bhaktapur, Suryabinayak, Thimi, or Lokanthali with Cash on Delivery.',
  },
  {
    q: 'Can I pay Cash on Delivery (COD) for dry fruits in Kathmandu?',
    a: 'Yes, Cash on Delivery (COD) is available across all wards of Kathmandu Metropolitan City, Lalitpur Sub-Metropolitan, and Bhaktapur. You can also pay seamlessly using Fonepay QR, eSewa, Khalti, or mobile banking upon delivery.',
  },
  {
    q: 'What dry fruits are best for pregnant women and children in Kathmandu?',
    a: 'NatureMud Dry Figs (Anjeer) are exceptionally rich in non-heme iron and calcium, ideal for pregnancy. Dehydrated Mango and Dried Blueberries provide clean, natural Vitamin A, Vitamin C, and antioxidants without the insulin-spiking added sugar found in conventional candied options.',
  },
  {
    q: 'How should I store dry fruits during Kathmandu monsoon?',
    a: 'During Kathmandu\'s humid monsoon months (June–September), keep your NatureMud glass jars tightly capped in a dry kitchen cupboard or refrigerator. Because our fruits contain zero chemical desiccant preservatives or sulphur, ambient humidity will rehydrate them if left open.',
  },
];

export default function DryFruitsInKathmanduPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const fruitProducts = products
    .filter((p) => (p.categorySlug === 'dried-fruits' || p.categorySlug === 'nuts' || p.slug === 'makhana-fox-nuts') && p.isActive !== false)
    .map((p) => normalizeProduct(p));

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: "NatureMud — Pure Dry Fruits & Dehydrated Fruits Kathmandu",
    image: `${baseUrl}/images/naturesmud-logo.png`,
    '@id': `${baseUrl}/dry-fruits-in-kathmandu`,
    url: `${baseUrl}/dry-fruits-in-kathmandu`,
    telephone: '+977-9713888002',
    priceRange: 'Rs. 415 – Rs. 690',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sitapaila, Nagarjun-4',
      addressLocality: 'Kathmandu',
      addressRegion: 'Bagmati Province',
      postalCode: '44600',
      addressCountry: 'NP',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 27.6938,
      longitude: 85.3374,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Kathmandu' },
      { '@type': 'City', name: 'Lalitpur' },
      { '@type': 'City', name: 'Bhaktapur' },
    ],
    servesCuisine: 'Pure Dehydrated Fruits, Dry Fruits, Mountain Superfoods',
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Dry Fruits in Kathmandu — Pure Dehydrated Fruits | NatureMud',
    url: `${baseUrl}/dry-fruits-in-kathmandu`,
    description: 'Shop 100% pure dehydrated fruits & dry fruits in Kathmandu with 24h express delivery.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: fruitProducts.map((p, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${baseUrl}/products/${p.slug}`,
        name: p.name,
      })),
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Dry Fruits in Nepal',
        item: `${baseUrl}/dry-fruits-in-nepal`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Dry Fruits in Kathmandu',
        item: `${baseUrl}/dry-fruits-in-kathmandu`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-amber-50/70 via-emerald-50/30 to-white py-12 md:py-16 border-b border-amber-100/60">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <nav className="text-xs text-stone-500 mb-4 flex items-center space-x-1.5 flex-wrap">
              <Link href="/" className="hover:text-emerald-700">Home</Link>
              <span>/</span>
              <Link href="/dry-fruits-in-nepal" className="hover:text-emerald-700">Dry Fruits Nepal</Link>
              <span>/</span>
              <span className="text-emerald-800 font-semibold">Kathmandu Hub</span>
            </nav>

            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
              <span>📍 Kathmandu Valley Delivery (24 Hours) & 5 Showroom Outlets</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight mb-4">
              Dry Fruits in Kathmandu — 24h Express Delivery & 5 Partner Showrooms
            </h1>

            <p className="text-base sm:text-lg text-stone-700 max-w-3xl leading-relaxed mb-6">
              Looking for pure, unadulterated dry fruits in Kathmandu? NatureMud offers 100% natural, single-ingredient dehydrated fruits with <strong>0% added refined sugar</strong> and <strong>0% sulphur dioxide</strong>. Dispatched from Sitapaila HQ with partner pickup in Gongabu, Kupondol, Kapan, and Chabahil, or 24–48 hour Valley delivery with Cash on Delivery.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl text-xs sm:text-sm">
              <div className="bg-white/80 p-3 rounded-xl border border-amber-200/60 shadow-sm">
                <span className="font-bold text-stone-900 block">⚡ 24h Delivery</span>
                <span className="text-stone-600">All Kathmandu Valley</span>
              </div>
              <div className="bg-white/80 p-3 rounded-xl border border-amber-200/60 shadow-sm">
                <span className="font-bold text-stone-900 block">🏢 5 Showrooms</span>
                <span className="text-stone-600">Pick up near you</span>
              </div>
              <div className="bg-white/80 p-3 rounded-xl border border-amber-200/60 shadow-sm">
                <span className="font-bold text-stone-900 block">💵 Cash on Delivery</span>
                <span className="text-stone-600">Pay at your doorstep</span>
              </div>
              <div className="bg-white/80 p-3 rounded-xl border border-amber-200/60 shadow-sm">
                <span className="font-bold text-stone-900 block">🚫 0% Added Sugar</span>
                <span className="text-stone-600">Never candied</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5 Showrooms Section */}
        <section className="py-12 bg-stone-50 border-b border-stone-200/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mb-2">
                5 NatureMud Showroom Locations Across Kathmandu Valley
              </h2>
              <p className="text-stone-600 max-w-2xl mx-auto text-sm">
                Prefer to inspect or taste before buying? Walk into any of our 5 partner outlets across Kathmandu and Lalitpur.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {showrooms.map((s, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full inline-block mb-2">
                      {s.area}
                    </span>
                    <h3 className="font-bold text-stone-900 text-sm mb-1">{s.name}</h3>
                    <p className="text-xs text-stone-600 mb-2">{s.address}</p>
                    <p className="text-[11px] text-stone-500 italic mb-3">{s.landmarks}</p>
                  </div>
                  <div className="pt-3 border-t border-stone-100 text-xs">
                    <p className="text-stone-700 font-semibold">📞 {s.phone}</p>
                    <p className="text-[11px] text-stone-500">{s.hours}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center bg-white p-4 rounded-xl border border-emerald-200 text-sm max-w-xl mx-auto">
              <span className="font-bold text-emerald-900">Want same-day home delivery instead?</span>
              <p className="text-xs text-stone-600 mt-1">
                Order below or WhatsApp our dispatch desk at <strong className="text-emerald-700">+977-9713888002</strong>. Delivery fee is just Rs. 100 across Kathmandu, Lalitpur & Bhaktapur!
              </p>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                  Pure Dry Fruits & Dehydrated Fruits Available in Kathmandu
                </h2>
                <p className="text-stone-600 text-sm mt-1">
                  100% natural, airtight glass jars, delivered fresh across Kathmandu Valley.
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg self-start sm:self-auto">
                {fruitProducts.length} Products in Stock
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {fruitProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Kathmandu Buyer's Guide */}
        <section className="py-12 bg-amber-50/40 border-y border-amber-100/70">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl font-extrabold text-stone-900 mb-4 text-center">
              Why Buying Dry Fruits in Kathmandu Requires Care: Candied vs Dehydrated
            </h2>
            <div className="space-y-4 text-sm text-stone-700 leading-relaxed">
              <p>
                In local markets like Asan, Indrachowk, and major department stores across Kathmandu, most products labelled as &quot;dry fruits&quot; (such as dried kiwi, dried pineapple, and dried mango) are actually <strong>candied fruits</strong>. They are boiled in heavy sugar syrup until 50% to 70% of the product weight is refined white sugar, then blasted with sulphur dioxide (E220) to prevent enzymatic browning.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                <div className="bg-red-50 p-4 rounded-xl border border-red-200">
                  <h3 className="font-bold text-red-900 text-sm mb-2">❌ Common Supermarket Dry Fruits in Kathmandu</h3>
                  <ul className="text-xs text-red-800 space-y-1.5 list-disc pl-4">
                    <li>50%–70% added refined cane sugar syrup</li>
                    <li>Sulphur dioxide (E220) used as bleaching preservative</li>
                    <li>Sticky, gummy, artificial confectionery texture</li>
                    <li>Not suitable for diabetic diets or clean snacking</li>
                  </ul>
                </div>
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200">
                  <h3 className="font-bold text-emerald-900 text-sm mb-2">✅ NatureMud 100% Dehydrated Fruits</h3>
                  <ul className="text-xs text-emerald-800 space-y-1.5 list-disc pl-4">
                    <li><strong>0% added refined sugar</strong> — only natural fruit sugars</li>
                    <li><strong>0% sulphur dioxide</strong> — gentle low-temperature drying</li>
                    <li>Natural concentrated fruit flavour, fiber & micronutrients</li>
                    <li>Airtight reusable glass jar packaging</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs for AI Overview */}
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mb-2">
                Frequently Asked Questions — Dry Fruits in Kathmandu
              </h2>
              <p className="text-stone-600 text-sm">
                Everything you need to know about buying, delivery, prices, and locations in Kathmandu.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-xl border border-stone-200/80 shadow-sm"
                >
                  <h3 className="font-bold text-stone-900 text-sm sm:text-base mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Links */}
            <div className="mt-12 p-6 bg-stone-50 rounded-2xl border border-stone-200 text-center">
              <h3 className="font-bold text-stone-900 text-sm mb-3">Explore Related Hubs</h3>
              <div className="flex flex-wrap justify-center gap-2 text-xs">
                <Link
                  href="/dry-fruits-in-nepal"
                  className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dry Fruits in Nepal (National Hub) →
                </Link>
                <Link
                  href="/dry-fruits-near-me-kathmandu"
                  className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dry Fruits Near Me Kathmandu →
                </Link>
                <Link
                  href="/dry-fruits-in-pokhara"
                  className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dry Fruits in Pokhara →
                </Link>
                <Link
                  href="/dehydrated-fruits-in-kathmandu"
                  className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dehydrated Fruits in Kathmandu →
                </Link>
                <Link
                  href="/category/dried-fruits"
                  className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Category: Dehydrated Fruits →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

