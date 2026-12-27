import type { Metadata } from 'next';
import Link from 'next/link';
import { products, normalizeProduct } from '@/lib/data/products';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Dry Fruits in Pokhara | Showroom & Delivery | NatureMud',
  },
  description:
    'Buy pure dry fruits in Pokhara at Kids Kottage Showroom or order online for 2–3 day delivery. 0% added sugar. Rs. 415–690. Cash on Delivery.',
  alternates: {
    canonical: 'https://naturesmud.com/dry-fruits-in-pokhara',
  },
  openGraph: {
    title: 'Dry Fruits in Pokhara — Kids Kottage Showroom & Trekking Energy | NatureMud',
    description:
      'Pure dehydrated fruits in Pokhara. Perfect clean trekking snacks for Annapurna, Poon Hill & Mardi Himal. 0% added sugar, 0% sulphur. Available in Pokhara.',
    url: 'https://naturesmud.com/dry-fruits-in-pokhara',
    siteName: 'NatureMud',
    type: 'website',
  },
};

const faqs = [
  {
    q: 'Where can I buy pure dry fruits in Pokhara?',
    a: 'You can buy pure, 0% added sugar dry fruits and dehydrated fruits in Pokhara at NatureMud\'s partner showroom at Kids Kottage Pokhara, or order online directly at naturesmud.com for courier delivery across Pokhara, Lekhnath, and surrounding Kaski areas with Cash on Delivery.',
  },
  {
    q: 'How long does delivery take to Pokhara from Kathmandu?',
    a: 'Orders shipped to Pokhara take 2 to 3 business days via our express courier partners. Delivery fee is a flat Rs. 150 across Gandaki Province, and orders over Rs. 3,000 qualify for free delivery.',
  },
  {
    q: 'Why are NatureMud dehydrated fruits popular among Annapurna & Mardi Himal trekkers?',
    a: 'Trekkers in Pokhara love NatureMud dehydrated fruits because removing moisture concentrates natural fruit sugars, fiber, and electrolytes into a featherweight package. Unlike heavy fresh fruit or melted sugary snacks, our Dehydrated Mango, Pineapple, and Dry Figs deliver long-lasting clean glycogen for high-altitude ascents with 0% refined sugar crash.',
  },
  {
    q: 'Can I pay Cash on Delivery (COD) in Pokhara?',
    a: 'Yes, Cash on Delivery (COD) is available across all major areas of Pokhara: Lakeside, New Road, Mahendrapool, Prithvi Chowk, Chipledhunga, Hemja, and Lekhnath.',
  },
  {
    q: 'What is the price of dry fruits in Pokhara?',
    a: 'NatureMud dry fruits and dehydrated fruits in Pokhara match our national rates: Rs. 415 to Rs. 690 per airtight glass jar or standup zip pouch (including Dried Prunes 100g at Rs. 495). No regional surcharge or tourist markups.',
  },
  {
    q: 'Do you sell nuts like cashews and almonds in Pokhara as well?',
    a: 'Yes! In addition to dehydrated fruits, we offer Raw Cashew Nuts 150g (Rs. 750), Roasted Cashew Nuts 200g (Rs. 750), Raw & Roasted Almonds 200g (Rs. 750), and Roasted Salted Pistachios 200g (Rs. 895) delivered to Pokhara.',
  },
];

export default function DryFruitsInPokharaPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const fruitProducts = products
    .filter((p) => (p.categorySlug === 'dried-fruits' || p.categorySlug === 'nuts' || p.slug === 'makhana-fox-nuts') && p.isActive !== false)
    .map((p) => normalizeProduct(p));

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'NatureMud — Pure Dry Fruits & Dehydrated Fruits Pokhara',
    image: `${baseUrl}/images/naturesmud-logo.png`,
    '@id': `${baseUrl}/dry-fruits-in-pokhara`,
    url: `${baseUrl}/dry-fruits-in-pokhara`,
    telephone: '+977-9713888002',
    priceRange: 'Rs. 415 – Rs. 690',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Kids Kottage Partner Showroom, Lakeside Road',
      addressLocality: 'Pokhara',
      addressRegion: 'Gandaki Province',
      postalCode: '33700',
      addressCountry: 'NP',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 28.2096,
      longitude: 83.9856,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '19:00',
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Pokhara' },
      { '@type': 'City', name: 'Lekhnath' },
    ],
    servesCuisine: 'Pure Dehydrated Fruits, Dry Fruits, Mountain Trekking Snacks',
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
        <section className="bg-gradient-to-b from-sky-50/70 via-emerald-50/40 to-white py-12 md:py-16 border-b border-sky-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <nav className="text-xs text-stone-500 mb-4 flex items-center space-x-1.5 flex-wrap">
              <Link href="/" className="hover:text-emerald-700">Home</Link>
              <span>/</span>
              <Link href="/dry-fruits-in-nepal" className="hover:text-emerald-700">Dry Fruits Nepal</Link>
              <span>/</span>
              <span className="text-emerald-800 font-semibold">Pokhara Hub</span>
            </nav>

            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
              <span>📍 Pokhara Showroom (Kids Kottage) & 2–3 Day Delivery</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight mb-4">
              Pure Dry Fruits in Pokhara — Showroom Pickup & High-Altitude Trekking Fuel
            </h1>

            <p className="text-base sm:text-lg text-stone-700 max-w-3xl leading-relaxed mb-6">
              Heading to the Annapurna Circuit, Poon Hill, or Mardi Himal? Or looking for healthy, pure snacking in Pokhara? NatureMud provides 100% single-ingredient dehydrated fruits with <strong>0% added sugar</strong>, <strong>0% sulphur</strong>, and zero chemical preservatives. Available at our Kids Kottage Pokhara partner showroom or with 2–3 day door-to-door courier delivery.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl text-xs sm:text-sm">
              <div className="bg-white/80 p-3 rounded-xl border border-sky-200/70 shadow-sm">
                <span className="font-bold text-stone-900 block">🏔️ Trekker Fuel</span>
                <span className="text-stone-600">Lightweight & nutrient-dense</span>
              </div>
              <div className="bg-white/80 p-3 rounded-xl border border-sky-200/70 shadow-sm">
                <span className="font-bold text-stone-900 block">🏬 Pokhara Showroom</span>
                <span className="text-stone-600">Kids Kottage Lakeside</span>
              </div>
              <div className="bg-white/80 p-3 rounded-xl border border-sky-200/70 shadow-sm">
                <span className="font-bold text-stone-900 block">🚚 2–3 Day Dispatch</span>
                <span className="text-stone-600">Cash on Delivery</span>
              </div>
              <div className="bg-white/80 p-3 rounded-xl border border-sky-200/70 shadow-sm">
                <span className="font-bold text-stone-900 block">🚫 0% Added Sugar</span>
                <span className="text-stone-600">Zero sugar crash</span>
              </div>
            </div>
          </div>
        </section>

        {/* Pokhara Showroom Info */}
        <section className="py-10 bg-stone-50 border-b border-stone-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm flex flex-col md:flex-row gap-6 items-center justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full inline-block mb-2">
                  Official Pokhara Partner Showroom
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-stone-900 mb-2">
                  Kids Kottage Showroom — Lakeside Pokhara
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 mb-1">
                  📍 <strong>Location:</strong> Lakeside Road corridor, Pokhara 33700, Gandaki Province
                </p>
                <p className="text-xs sm:text-sm text-stone-600 mb-1">
                  ⏰ <strong>Hours:</strong> Open daily 10:00 AM – 7:00 PM
                </p>
                <p className="text-xs sm:text-sm text-stone-600">
                  📞 <strong>Support / Inquiries:</strong> +977-9713888002
                </p>
              </div>
              <div className="flex flex-col gap-2 w-full md:w-auto">
                <a
                  href="tel:+9779713888002"
                  className="px-5 py-2.5 bg-emerald-700 text-white font-semibold text-xs sm:text-sm rounded-xl text-center hover:bg-emerald-800 transition-colors"
                >
                  Call for Showroom Stock
                </a>
                <a
                  href="#products"
                  className="px-5 py-2.5 bg-stone-100 text-stone-800 font-semibold text-xs sm:text-sm rounded-xl text-center hover:bg-stone-200 transition-colors"
                >
                  Order Online for Pokhara Delivery
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section id="products" className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                  Pure Dry Fruits & Dehydrated Fruits for Pokhara
                </h2>
                <p className="text-stone-600 text-sm mt-1">
                  100% natural, clean fruit energy with zero preservatives and zero added sugar.
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg">
                Delivered across Gandaki Province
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
                Frequently Asked Questions — Dry Fruits in Pokhara
              </h2>
              <p className="text-stone-600 text-sm">
                Delivery times, trekking tips, payment methods, and pickup details.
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
              <h3 className="font-bold text-stone-900 text-sm mb-3">Explore Other Regional Hubs</h3>
              <div className="flex flex-wrap justify-center gap-2 text-xs">
                <Link
                  href="/dry-fruits-in-nepal"
                  className="px-3 py-1.5 bg-stone-50 border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dry Fruits in Nepal (National Hub) →
                </Link>
                <Link
                  href="/dry-fruits-in-kathmandu"
                  className="px-3 py-1.5 bg-stone-50 border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dry Fruits in Kathmandu →
                </Link>
                <Link
                  href="/powders-in-pokhara"
                  className="px-3 py-1.5 bg-stone-50 border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Superfood Powders in Pokhara →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

