import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { products, normalizeProduct } from '@/lib/data/products';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';
import { Sparkles, ShieldCheck, Truck, CheckCircle2, ArrowRight, MapPin, Store, PhoneCall, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'Powders in Kathmandu | Superfood & Baby | NatureMud',
  },
  description:
    'Buy pure superfood & baby powders in Kathmandu: Beetroot, Moringa, Sweet Potato, Banana, Carrot & Dates. 24h Valley delivery from Sitapaila HQ.',
  alternates: {
    canonical: `${siteConfig.url || 'https://naturesmud.com'}/powders-in-kathmandu`,
    languages: {
      'en-NP': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-kathmandu`,
      'ne-NP': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-kathmandu`,
      'x-default': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-kathmandu`,
    },
  },
  openGraph: {
    title: 'Buy Pure Powders in Kathmandu — 24h Valley Delivery & Outlets | NatureMud',
    description:
      'Single-ingredient superfood & baby weaning powders in Kathmandu. Dispatched from Sitapaila HQ with outlets in Gongabu, Kapan & Chabahil. Cash on Delivery across Kathmandu Valley.',
    url: `${siteConfig.url || 'https://naturesmud.com'}/powders-in-kathmandu`,
    siteName: 'NatureMud',
    images: [
      {
        url: `${siteConfig.url || 'https://naturesmud.com'}/products/strawberry-powder-v2.jpg`,
        width: 1200,
        height: 630,
        alt: 'Powders in Kathmandu - NatureMud',
      },
    ],
    type: 'website',
  },
};

const kathmanduShowrooms = [
  {
    name: 'NatureMud Main Dispatch & Quality Hub (HQ)',
    area: 'Sitapaila, Nagarjun-4, Kathmandu 44600',
    type: 'Official Brand Headquarters & Direct Dispatch',
    address: 'Sitapaila, Nagarjun-4, Kathmandu 44600, Nepal',
    hours: 'Sunday – Friday: 9:00 AM – 6:00 PM NPT',
    phone: '+977-9713888002',
    services: 'All 38 SKUs in stock · 24h Valley Courier Dispatch · Pickup available',
  },
  {
    name: 'Kids Kottage — Gongabu Showroom',
    area: 'Gongabu, Kathmandu',
    type: 'Authorized Retail Partner',
    address: 'Arya Complex, Gongabu, Kathmandu, Nepal',
    hours: 'Sunday – Friday: 10:00 AM – 7:00 PM NPT',
    phone: 'Ph: 9802323451',
    services: 'Baby weaning powders (Sweet Potato, Banana, Carrot, Dates Powder)',
  },
  {
    name: 'Kids Kottage — Kupondol Outlet',
    area: 'Kupondol, Lalitpur',
    type: 'Authorized Retail Partner',
    address: 'Kupondol Main Road, Lalitpur, Nepal',
    hours: 'Sunday – Friday: 10:00 AM – 7:00 PM NPT',
    phone: 'In-store partner',
    services: 'Full family powder range, cold-pressed coconut oil, dried fruits',
  },
  {
    name: 'Zero to Ten — Chabahil',
    area: 'Chabahil, Kathmandu',
    type: 'Authorized Retail Partner',
    address: 'Chabahil Chowk, Kathmandu, Nepal',
    hours: 'Sunday – Friday: 10:00 AM – 7:00 PM NPT',
    phone: 'In-store partner',
    services: 'Natural vegetable powders, dehydrated fruits, seeds',
  },
  {
    name: 'Kids Kottage — Kapan Outlet',
    area: 'Kapan, Kathmandu',
    type: 'Authorized Retail Partner',
    address: 'Kapan, Kathmandu, Nepal',
    hours: 'Sunday – Friday: 10:00 AM – 7:00 PM NPT',
    phone: 'In-store partner',
    services: 'Baby weaning powders and healthy pantry staples',
  },
];

const faqs = [
  {
    q: 'Where can I buy pure powders in Kathmandu?',
    a: 'You can buy pure NatureMud powders online with 24–48 hour home delivery across Kathmandu Valley at naturesmud.com, or order from our Sitapaila, Nagarjun-4 (HQ) and partner stockist outlets in Gongabu (Arya Complex), Kupondol (Lalitpur), Kapan, and Chabahil.',
  },
  {
    q: 'How fast is powder delivery within Kathmandu Valley?',
    a: 'Inside Kathmandu, Lalitpur, and Bhaktapur, orders are delivered within 24 to 48 hours. Orders above Rs. 3,000 receive FREE delivery, while a flat Rs. 100 delivery fee applies to smaller orders. Cash on Delivery (COD) is accepted.',
  },
  {
    q: 'What is the price of Dates, Amla, Beetroot and Moringa Powder in Kathmandu?',
    a: 'On NatureMud, Dates Powder (100g) is Rs. 400, Beetroot Powder (100g) is Rs. 430, Amla Powder (100g) is Rs. 495, and shade-dried Moringa Leaf Powder (200g) is Rs. 690 in Kathmandu. All contain 100% single ingredients with 0 added sugar or preservatives.',
  },
  {
    q: 'Can I pick up my powder order directly from Sitapaila HQ?',
    a: 'Yes! You can arrange pickup from our Sitapaila, Nagarjun-4 Kathmandu dispatch hub by contacting our order desk on WhatsApp at +977-9713888002 prior to arrival.',
  },
];

export default function PowdersInKathmanduPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const powderProducts = products
    .filter((p) => p.categorySlug === 'powders' && p.isActive !== false)
    .map((p) => normalizeProduct(p));

  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': `${baseUrl}/powders-in-kathmandu#business`,
        name: 'NatureMud Nepal — Kathmandu Powders & Superfood Hub',
        url: `${baseUrl}/powders-in-kathmandu`,
        telephone: siteConfig.phone,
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
          latitude: '27.7172',
          longitude: '85.3240',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00',
          },
        ],
        areaServed: [
          { '@type': 'City', name: 'Kathmandu' },
          { '@type': 'City', name: 'Lalitpur' },
          { '@type': 'City', name: 'Bhaktapur' },
        ],
        priceRange: 'NPR 400 - NPR 1395',
      },
      {
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/powders-in-kathmandu#page`,
        url: `${baseUrl}/powders-in-kathmandu`,
        name: 'Pure Powders in Kathmandu — Fast 24h Valley Delivery | NatureMud',
        description:
          'Buy pure dehydrated superfood, vegetable and fruit powders in Kathmandu with 24h delivery.',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'Powders in Nepal', item: `${baseUrl}/powders-in-nepal` },
            { '@type': 'ListItem', position: 3, name: 'Powders in Kathmandu', item: `${baseUrl}/powders-in-kathmandu` },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/powders-in-kathmandu#faq`,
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
            <li><Link href="/powders-in-nepal" className="hover:text-[#3A6B35]">Powders in Nepal</Link></li>
            <li className="text-gray-300">/</li>
            <li className="text-[#3A6B35] font-medium" aria-current="page">Kathmandu</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 py-10 md:py-16 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            KATHMANDU VALLEY DISPATCH · 24-HOUR HOME DELIVERY
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#242220] font-serif leading-tight mb-4">
            Pure Powders in Kathmandu — Superfood &amp; Baby Weaning Flours
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6">
            Looking for authentic Beetroot, Moringa, Sweet Potato, or Banana Powder in Kathmandu? NatureMud offers cold-milled 100% pure whole-food powders in reusable glass jars. Enjoy express 24h delivery across Kathmandu, Lalitpur, and Bhaktapur with Cash on Delivery.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gray-600">
            <span className="flex items-center gap-1"><Truck className="w-4 h-4 text-[#3A6B35]" /> 24h Kathmandu Valley Delivery</span>
            <span className="flex items-center gap-1"><Store className="w-4 h-4 text-[#3A6B35]" /> 5 Outlets Across Kathmandu &amp; Lalitpur</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-[#3A6B35]" /> Cash on Delivery (COD)</span>
          </div>
        </section>

        {/* Physical Showrooms in Kathmandu Valley */}
        <section className="max-w-7xl mx-auto px-4 pb-12">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#3A6B35] bg-[#3A6B35]/10 px-3 py-1 rounded-full">
                  Physical Storefronts &amp; Dispatch Hub
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#242220] font-serif mt-2">
                  Where to Buy NatureMud Powders in Kathmandu &amp; Lalitpur
                </h2>
              </div>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('Hello NatureMud! I would like to locate the nearest store in Kathmandu with powders in stock.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3A6B35] text-white text-xs sm:text-sm font-semibold hover:bg-[#2D5429] transition-colors"
              >
                <PhoneCall className="w-4 h-4" /> Check Kathmandu Store Stock
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {kathmanduShowrooms.map((hub, idx) => (
                <div
                  key={idx}
                  className="bg-[#FAF7F2] p-5 rounded-2xl border border-stone-200 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 mb-2 inline-block">
                      {hub.type}
                    </span>
                    <h3 className="font-bold text-base text-[#242220] font-serif mb-1">
                      {hub.name}
                    </h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
                      <MapPin className="w-3.5 h-3.5 text-[#3A6B35] shrink-0" /> {hub.address}
                    </p>
                    <p className="text-xs text-gray-600 mb-2">
                      <Clock className="w-3.5 h-3.5 text-gray-400 inline mr-1" /> {hub.hours}
                    </p>
                    <p className="text-xs text-[#3A6B35] font-medium">
                      {hub.services}
                    </p>
                  </div>
                  <div className="pt-3 mt-3 border-t border-gray-200/70 text-xs font-semibold text-gray-700">
                    {hub.phone}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Catalog Grid */}
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#242220] font-serif">
                Powders Available for Kathmandu Delivery
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Delivered within 24 hours to your doorstep in Kathmandu, Lalitpur, or Bhaktapur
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

        {/* FAQs */}
        <section className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#242220] font-serif mb-2">
              Frequently Asked Questions — Powders in Kathmandu
            </h2>
            <p className="text-sm text-gray-500">
              Clear answers on local store pickup, delivery timeframes, and payment options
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

