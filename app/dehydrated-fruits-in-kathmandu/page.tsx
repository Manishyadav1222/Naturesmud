import type { Metadata } from 'next';
import Link from 'next/link';
import { products, normalizeProduct } from '@/lib/data/products';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Dehydrated Fruits in Kathmandu | 0% Sugar | NatureMud',
  },
  description:
    'Buy pure dehydrated fruits in Kathmandu: Mango, Pineapple, Apple, Papaya, Figs, Blueberries & Cranberries. 0% preservatives, 24h delivery.',
  alternates: {
    canonical: 'https://naturesmud.com/dehydrated-fruits-in-kathmandu',
  },
  openGraph: {
    title: 'Dehydrated Fruits in Kathmandu — 100% Pure, 0 Added Sugar | NatureMud',
    description:
      'Clean dehydrated fruit snacks delivered across Kathmandu Valley in 24 hours. No sugar syrup, no sulphur dioxide, no artificial colours. Glass jar packaging.',
    url: 'https://naturesmud.com/dehydrated-fruits-in-kathmandu',
    siteName: 'NatureMud',
    type: 'website',
  },
};

const faqs = [
  {
    q: 'Where to buy dehydrated fruits in Kathmandu?',
    a: 'You can buy pure dehydrated fruits in Kathmandu directly from NatureMud online at naturesmud.com, or at our Sitapaila, Nagarjun-4 HQ and partner outlets across Gongabu, Kupondol Lalitpur, Kapan, and Chabahil. We deliver to your home in 24–48 hours with Cash on Delivery.',
  },
  {
    q: 'What is the price of dehydrated fruits in Kathmandu?',
    a: 'NatureMud dehydrated fruits and dried fruits in Kathmandu cost between Rs. 415 and Rs. 690: Dried Cranberries 100g (Rs. 415), Dehydrated Papaya 80g (Rs. 450), Dehydrated Coconut Chips 100g (Rs. 475), Dried Prunes 100g (Rs. 495), Dehydrated Apple Rings 100g (Rs. 510), Dehydrated Pineapple 100g (Rs. 590), Dehydrated Mango 100g (Rs. 595), Dried Blueberries 100g (Rs. 650), and Dry Figs / Anjeer 200g (Rs. 690).',
  },
  {
    q: 'How does dehydration work, and why is it better than conventional dry fruits?',
    a: 'Dehydration gently circulates warm air (below 45°C) across thinly sliced fresh fruit for 14 to 20 hours to remove moisture while preserving live enzymes, water-soluble vitamins, and natural sweetness. In contrast, commercial "dry fruits" sold in supermarkets are boiled in heavy sugar syrup (candied) and preserved with sulphur dioxide (E220).',
  },
  {
    q: 'Are these dehydrated fruits suitable for diabetics and keto diets?',
    a: 'Because NatureMud dehydrated fruits contain 0% added sugar and 0% sugar syrup, they have a lower glycemic impact than candied fruits. Varieties like Dehydrated Coconut Chips and Dry Figs provide slow-burning dietary fiber. However, people with diabetes should consume them mindfully as portion control is key for naturally occurring fructose.',
  },
  {
    q: 'How fast is delivery inside Kathmandu Valley?',
    a: 'We deliver within 24–48 hours across all neighborhoods in Kathmandu, Lalitpur, and Bhaktapur for a flat fee of Rs. 100. Orders above Rs. 3,000 get free home delivery.',
  },
  {
    q: 'Can I pay using Fonepay QR or Cash on Delivery?',
    a: 'Yes! Both Cash on Delivery (COD) and Fonepay QR payment upon delivery are supported across all delivery addresses in Kathmandu Valley.',
  },
];

export default function DehydratedFruitsInKathmanduPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const fruitProducts = products
    .filter((p) => p.categorySlug === 'dried-fruits' && p.isActive !== false)
    .map((p) => normalizeProduct(p));

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'NatureMud — Pure Dehydrated Fruits Kathmandu',
    image: `${baseUrl}/images/naturesmud-logo.png`,
    '@id': `${baseUrl}/dehydrated-fruits-in-kathmandu`,
    url: `${baseUrl}/dehydrated-fruits-in-kathmandu`,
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
    areaServed: ['Kathmandu', 'Lalitpur', 'Bhaktapur'],
    servesCuisine: 'Dehydrated Fruits, Clean Snacks, Superfoods',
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

      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="bg-gradient-to-b from-amber-50/70 via-emerald-50/40 to-white py-12 md:py-16 border-b border-amber-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <nav className="text-xs text-stone-500 mb-4 flex items-center space-x-1.5 flex-wrap">
              <Link href="/" className="hover:text-emerald-700">Home</Link>
              <span>/</span>
              <Link href="/dehydrated-fruits-nepal" className="hover:text-emerald-700">Dehydrated Fruits Nepal</Link>
              <span>/</span>
              <span className="text-emerald-800 font-semibold">Kathmandu</span>
            </nav>

            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
              <span>📍 Pure Dehydrated Fruits Kathmandu — 24h Express Delivery</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight mb-4">
              Dehydrated Fruits in Kathmandu — 100% Pure, 0% Added Sugar, 0% Sulphur
            </h1>

            <p className="text-base sm:text-lg text-stone-700 max-w-3xl leading-relaxed mb-6">
              Experience real fruit flavors with zero synthetic tampering. NatureMud dehydrated fruits are gently low-temperature dried under 45°C, sealing in fiber, vitamins, and minerals with <strong>zero refined sugar syrup</strong> and <strong>zero chemical preservatives</strong>. Delivered to your doorstep across Kathmandu Valley in 24 hours.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl text-xs sm:text-sm">
              <div className="bg-white/80 p-3 rounded-xl border border-amber-200 shadow-sm">
                <span className="font-bold text-stone-900 block">🥭 Real Whole Fruit</span>
                <span className="text-stone-600">100% single ingredient</span>
              </div>
              <div className="bg-white/80 p-3 rounded-xl border border-amber-200 shadow-sm">
                <span className="font-bold text-stone-900 block">🚫 0% Added Sugar</span>
                <span className="text-stone-600">No boiling in syrup</span>
              </div>
              <div className="bg-white/80 p-3 rounded-xl border border-amber-200 shadow-sm">
                <span className="font-bold text-stone-900 block">🫙 Glass Jar Packaging</span>
                <span className="text-stone-600">Airtight & eco-friendly</span>
              </div>
              <div className="bg-white/80 p-3 rounded-xl border border-amber-200 shadow-sm">
                <span className="font-bold text-stone-900 block">⚡ 24h Valley Delivery</span>
                <span className="text-stone-600">Cash on Delivery</span>
              </div>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                  Shop Pure Dehydrated Fruits in Kathmandu
                </h2>
                <p className="text-stone-600 text-sm mt-1">
                  Click on any fruit below for full nutritional facts, ingredients, and instant checkout.
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg">
                {fruitProducts.length} Dehydrated Varieties Ready
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {fruitProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-12 md:py-16 bg-stone-50 border-t border-stone-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mb-2">
                Frequently Asked Questions — Dehydrated Fruits in Kathmandu
              </h2>
              <p className="text-stone-600 text-sm">
                Learn about dehydration, shelf life, purity standards, and order fulfillment.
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
            <div className="mt-12 p-6 bg-white rounded-2xl border border-stone-200 text-center">
              <h3 className="font-bold text-stone-900 text-sm mb-3">Related Guides & Hubs</h3>
              <div className="flex flex-wrap justify-center gap-2 text-xs">
                <Link
                  href="/dry-fruits-in-kathmandu"
                  className="px-3 py-1.5 bg-stone-50 border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dry Fruits in Kathmandu Hub →
                </Link>
                <Link
                  href="/dry-fruits-near-me-kathmandu"
                  className="px-3 py-1.5 bg-stone-50 border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dry Fruits Near Me Kathmandu →
                </Link>
                <Link
                  href="/dehydrated-fruits-nepal"
                  className="px-3 py-1.5 bg-stone-50 border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dehydrated Fruits in Nepal (National Hub) →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

