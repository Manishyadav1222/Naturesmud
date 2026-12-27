import type { Metadata } from 'next';
import Link from 'next/link';
import { products, normalizeProduct } from '@/lib/data/products';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Dry Fruits Near Me Kathmandu | Outlets | NatureMud',
  },
  description:
    'Find pure dry fruits near you in Kathmandu. Dispatched from Sitapaila HQ with outlets in Gongabu, Kupondol, Kapan & Chabahil. 24–48h delivery.',
  alternates: {
    canonical: 'https://naturesmud.com/dry-fruits-near-me-kathmandu',
  },
  openGraph: {
    title: 'Dry Fruits Near Me in Kathmandu — HQ Dispatch & Outlets | NatureMud',
    description:
      'Searching for dry fruits near you in Kathmandu? Ordered from Sitapaila HQ or partner stores in Gongabu, Kupondol, Kapan, or Chabahil with 24–48h delivery across Kathmandu Valley.',
    url: 'https://naturesmud.com/dry-fruits-near-me-kathmandu',
    siteName: 'NatureMud',
    type: 'website',
  },
};

const locations = [
  {
    name: 'NatureMud Flagship Dispatch & HQ',
    area: 'West Ring Road (Sitapaila, Nagarjun-4)',
    coverage: 'Sitapaila, Swoyambhu, Kalanki, Bafal, Halchowk, Balaju & All Kathmandu Valley Express',
    address: 'Sitapaila, Nagarjun-4, Kathmandu 44600',
    phone: '+977-9713888002',
    hours: '9:00 AM – 6:00 PM (Sun–Fri)',
    type: 'Official HQ & Fast Dispatch Center',
  },
  {
    name: 'Arya Complex Partner Showroom',
    area: 'North-West Kathmandu (Gongabu & New Buspark)',
    coverage: 'Gongabu, Samakhusi, Balaju, Machhapokhari, Tokha, Dhapasi, Basundhara, Ring Road',
    address: 'Arya Complex, Gongabu, Ring Road, Kathmandu',
    phone: '+977-9713888002',
    hours: '9:30 AM – 6:30 PM (Everyday)',
    type: 'Partner Showroom',
  },
  {
    name: 'Kupondol Lalitpur Partner Outlet',
    area: 'Lalitpur & South Valley (Kupondol / Patan)',
    coverage: 'Kupondol, Sanepa, Jhamsikhel, Pulchowk, Jawalakhel, Kumaripati, Patan Durbar, Thapathali',
    address: 'Kupondol Height, Lalitpur (across Bagmati Bridge)',
    phone: '+977-9713888002',
    hours: '10:00 AM – 7:00 PM (Everyday)',
    type: 'Partner Showroom',
  },
  {
    name: 'Kapan North Valley Showroom',
    area: 'North-East Kathmandu (Kapan & Mandikhatar)',
    coverage: 'Kapan, Mandikhatar, Sukedhara, Maharajgunj, Budhanilkantha, Dhumbarahi, Golfutar',
    address: 'Kapan Main Road, Kathmandu',
    phone: '+977-9713888002',
    hours: '9:00 AM – 6:30 PM (Everyday)',
    type: 'Partner Showroom',
  },
  {
    name: 'Chabahil East Valley Outlet',
    area: 'East Kathmandu (Chabahil & Bouddha)',
    coverage: 'Chabahil, Bouddha, Jorpati, Mitrapark, Gaushala, Battisputali, Kapan corridor',
    address: 'Chabahil Chowk corridor, Kathmandu',
    phone: '+977-9713888002',
    hours: '9:30 AM – 7:00 PM (Everyday)',
    type: 'Partner Showroom',
  },
];

const faqs = [
  {
    q: 'How do I find dry fruits near me in Kathmandu right now?',
    a: 'NatureMud operates from our Sitapaila, Nagarjun-4 headquarters and 4 Kathmandu Valley partner showrooms: Gongabu (Arya Complex), Kupondol Height (Lalitpur), Kapan Main Road, and Chabahil Chowk corridor. You can walk in to partner stores or call +977-9713888002 for rapid home delivery.',
  },
  {
    q: 'Can I get dry fruits delivered near me in Kathmandu within 24 hours?',
    a: 'Yes! NatureMud provides 24–48 hour home delivery to all neighborhoods in Kathmandu, Lalitpur, and Bhaktapur for a flat fee of Rs. 100 (free delivery on orders over Rs. 3,000).',
  },
  {
    q: 'Which showroom is closest to Lalitpur (Patan)?',
    a: 'Our Kupondol Height partner showroom is right across the Thapathali Bridge from Kathmandu, just 5 minutes from Sanepa, Pulchowk, Jhamsikhel, and Jawalakhel.',
  },
  {
    q: 'Which showroom is closest to Bouddha and Jorpati?',
    a: 'Our Chabahil Chowk showroom is located on the Bouddha corridor, just 5 minutes from Bouddhanath Stupa, Mitrapark, Gaushala, and Jorpati.',
  },
  {
    q: 'Which showroom is closest to Balaju, Samakhusi, or Tokha?',
    a: 'Our Gongabu showroom at Arya Complex on Ring Road is conveniently situated next to Samakhusi, New Bus Park, Balaju, and Tokha Road.',
  },
  {
    q: 'Are all 9 varieties of dehydrated and dried fruits available in Nepal?',
    a: 'Yes, our catalog features all 9 clean dry-fruit & dehydrated-fruit staples: Dried Prunes, Dehydrated Mango, Dehydrated Pineapple, Dehydrated Apple Rings, Dehydrated Papaya, Dehydrated Coconut Chips, Dried Blueberries, Dried Cranberries, and Dry Figs (Anjeer).',
  },
  {
    q: 'Can I order online and pick up at the nearest showroom?',
    a: 'Yes! You can message our WhatsApp desk at +977-9713888002, reserve your items, and arrange dispatch or pickup.',
  },
  {
    q: 'What payment options are accepted near me?',
    a: 'At our partner stores and delivery across Kathmandu, Cash on Delivery (COD), Fonepay QR, eSewa, and Khalti are all accepted.',
  },
];

export default function DryFruitsNearMeKathmanduPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const fruitProducts = products
    .filter((p) => (p.categorySlug === 'dried-fruits' || p.categorySlug === 'nuts' || p.slug === 'makhana-fox-nuts') && p.isActive !== false)
    .map((p) => normalizeProduct(p));

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'NatureMud — Dry Fruits Near Me Kathmandu',
    image: `${baseUrl}/images/naturesmud-logo.png`,
    '@id': `${baseUrl}/dry-fruits-near-me-kathmandu`,
    url: `${baseUrl}/dry-fruits-near-me-kathmandu`,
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
    department: locations.map((loc) => ({
      '@type': 'LocalBusiness',
      name: loc.name,
      address: {
        '@type': 'PostalAddress',
        streetAddress: loc.address,
        addressLocality: 'Kathmandu',
        addressCountry: 'NP',
      },
      telephone: loc.phone,
    })),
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
        name: 'Dry Fruits in Kathmandu',
        item: `${baseUrl}/dry-fruits-in-kathmandu`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Dry Fruits Near Me Kathmandu',
        item: `${baseUrl}/dry-fruits-near-me-kathmandu`,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="bg-gradient-to-b from-emerald-50/80 via-amber-50/40 to-white py-12 md:py-16 border-b border-emerald-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <nav className="text-xs text-stone-500 mb-4 flex items-center space-x-1.5 flex-wrap">
              <Link href="/" className="hover:text-emerald-700">Home</Link>
              <span>/</span>
              <Link href="/dry-fruits-in-nepal" className="hover:text-emerald-700">Dry Fruits Nepal</Link>
              <span>/</span>
              <Link href="/dry-fruits-in-kathmandu" className="hover:text-emerald-700">Kathmandu</Link>
              <span>/</span>
              <span className="text-emerald-800 font-semibold">Near Me Finder</span>
            </nav>

            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
              <span>📍 5 Showroom Outlets Covering All Kathmandu Zones</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight mb-4">
              Dry Fruits Near Me in Kathmandu — 5 Showrooms & 24h Express Delivery
            </h1>

            <p className="text-base sm:text-lg text-stone-700 max-w-3xl leading-relaxed mb-6">
              Searching for <strong>&quot;dry fruits near me&quot;</strong> in Kathmandu? NatureMud dispatches directly from Sitapaila, Nagarjun-4 (HQ) alongside partner showrooms in Gongabu (New Buspark), Kupondol (Lalitpur), Kapan, and Chabahil — or delivers to your doorstep across Kathmandu Valley in 24–48 hours with Cash on Delivery.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#locations"
                className="px-5 py-2.5 bg-emerald-700 text-white font-semibold text-sm rounded-xl hover:bg-emerald-800 shadow-sm transition-colors"
              >
                Find Showroom Near Me ↓
              </a>
              <a
                href="#products"
                className="px-5 py-2.5 bg-white border border-stone-300 text-stone-800 font-semibold text-sm rounded-xl hover:border-emerald-600 hover:text-emerald-700 shadow-sm transition-colors"
              >
                Shop Online with 24h Delivery ↓
              </a>
            </div>
          </div>
        </section>

        {/* 5 Showroom Locations Grid */}
        <section id="locations" className="py-12 md:py-16 bg-stone-50 border-b border-stone-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mb-2">
                Which NatureMud Outlet is Closest to You?
              </h2>
              <p className="text-stone-600 max-w-2xl mx-auto text-sm">
                Check our coverage zones below to find your nearest physical store.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {locations.map((loc, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full">
                        {loc.area}
                      </span>
                      <span className="text-[11px] text-stone-500 font-medium">
                        {loc.type}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-stone-900 text-base mb-1">
                      {loc.name}
                    </h3>

                    <p className="text-xs text-stone-600 mb-3">
                      📍 <strong>Address:</strong> {loc.address}
                    </p>

                    <div className="bg-amber-50/60 p-3 rounded-xl border border-amber-100 mb-4">
                      <p className="text-[11px] font-bold text-amber-900 mb-1">
                        Neighbourhoods Served:
                      </p>
                      <p className="text-[11px] text-amber-800 leading-relaxed">
                        {loc.coverage}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                    <div>
                      <p className="text-stone-800 font-bold">📞 {loc.phone}</p>
                      <p className="text-[11px] text-stone-500">{loc.hours}</p>
                    </div>
                    <a
                      href={`tel:${loc.phone.replace(/[^0-9+]/g, '')}`}
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-800 font-semibold rounded-lg hover:bg-emerald-100"
                    >
                      Call Now
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Catalog */}
        <section id="products" className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                  Pure Dry Fruits & Dehydrated Fruits in Stock Near You
                </h2>
                <p className="text-stone-600 text-sm mt-1">
                  0% added sugar, 0% sulphur, packaged in airtight reusable glass jars.
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg">
                Available at all 5 outlets or online delivery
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
                Frequently Asked Questions — Dry Fruits Near Me in Kathmandu
              </h2>
              <p className="text-stone-600 text-sm">
                Directions, same-day delivery, showroom hours, and pickup details.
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
              <h3 className="font-bold text-stone-900 text-sm mb-3">Other Ways to Buy in Nepal</h3>
              <div className="flex flex-wrap justify-center gap-2 text-xs">
                <Link
                  href="/dry-fruits-in-kathmandu"
                  className="px-3 py-1.5 bg-stone-50 border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dry Fruits in Kathmandu Hub →
                </Link>
                <Link
                  href="/dry-fruits-in-nepal"
                  className="px-3 py-1.5 bg-stone-50 border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dry Fruits in Nepal (National Hub) →
                </Link>
                <Link
                  href="/dry-fruits-in-pokhara"
                  className="px-3 py-1.5 bg-stone-50 border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dry Fruits in Pokhara →
                </Link>
                <Link
                  href="/locations"
                  className="px-3 py-1.5 bg-stone-50 border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  All Store Locations →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

