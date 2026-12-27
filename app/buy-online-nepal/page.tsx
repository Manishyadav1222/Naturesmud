import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { products, normalizeProduct } from '@/lib/data/products';
import { categories } from '@/lib/data/categories';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';
import { Sparkles, ShieldCheck, Truck, CheckCircle2, ArrowRight, MapPin, CreditCard, PhoneCall, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'Buy Pure Foods & Superfoods Online in Nepal | NatureMud',
  },
  description:
    'Order 100% pure dehydrated fruits, superfood powders, nuts, seeds & cold-pressed oils online in Nepal. Cash on Delivery across Kathmandu & all 77 districts.',
  alternates: {
    canonical: `${siteConfig.url || 'https://naturesmud.com'}/buy-online-nepal`,
  },
  openGraph: {
    title: 'Buy Pure Superfoods Online in Nepal — Cash on Delivery | NatureMud',
    description:
      'Fast 24h home delivery in Kathmandu Valley and express courier across Nepal. 0 additives, 0 added sugar, food-grade glass jars.',
    url: `${siteConfig.url || 'https://naturesmud.com'}/buy-online-nepal`,
    siteName: 'NatureMud',
    images: [
      {
        url: `${siteConfig.url || 'https://naturesmud.com'}/naturesmud-og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Buy Superfoods Online in Nepal - NatureMud',
      },
    ],
    type: 'website',
  },
};

const faqs = [
  {
    q: 'How do I place an order online on NatureMud Nepal?',
    a: 'You can order directly through our website by adding your favorite products to the cart and clicking Checkout. You can also order directly via WhatsApp at +977-9713888002 or through our Instagram and Facebook pages.',
  },
  {
    q: 'What payment methods do you accept in Nepal?',
    a: 'We accept Cash on Delivery (COD) across all cities in Nepal. For digital payments, we accept eSewa, Khalti, Fonepay QR code scanning, and direct bank transfers.',
  },
  {
    q: 'How fast is delivery in Kathmandu Valley and outside?',
    a: 'Inside Kathmandu Valley (Kathmandu, Lalitpur, Bhaktapur), orders are delivered within 24 to 48 hours. Across Madhesh Province (Janakpur, Birgunj, Bardibas) and major cities (Pokhara, Chitwan, Butwal, Bhairahawa, Biratnagar, Dharan, Itahari, Hetauda, Nepalgunj, Surkhet, Dhangadhi), delivery takes 2 to 5 business days across all 77 districts.',
  },
  {
    q: 'What is the shipping fee in Nepal?',
    a: 'Orders above Rs. 3,000 qualify for FREE delivery across Nepal. Standard delivery fee is Rs. 100 within Kathmandu Valley and Rs. 150 for courier shipments to major cities outside Kathmandu.',
  },
  {
    q: 'Can I send gift hampers to family and parents in Nepal from abroad?',
    a: 'Yes! Hundreds of Non-Resident Nepalis (NRNs) living in the USA, Australia, UK, Canada, and Gulf countries order healthy superfood hampers for parents and family in Nepal. We accept digital payments and deliver beautifully packaged gift boxes with personalized greeting notes.',
  },
];

const majorCities = [
  { name: 'Kathmandu', slug: 'kathmandu', eta: '24–48 Hours', cod: 'Yes' },
  { name: 'Lalitpur (Patan)', slug: 'lalitpur', eta: '24–48 Hours', cod: 'Yes' },
  { name: 'Bhaktapur', slug: 'bhaktapur', eta: '24–48 Hours', cod: 'Yes' },
  { name: 'Madhesh Province (Janakpur / Birgunj)', slug: 'madhesh-province', eta: '2–4 Days', cod: 'Yes' },
  { name: 'Pokhara', slug: 'pokhara', eta: '2–3 Days', cod: 'Yes' },
  { name: 'Chitwan (Bharatpur / Narayangarh)', slug: 'chitwan', eta: '1–3 Days', cod: 'Yes' },
  { name: 'Butwal & Bhairahawa', slug: 'butwal', eta: '2–4 Days', cod: 'Yes' },
  { name: 'Biratnagar, Dharan & Itahari', slug: 'biratnagar', eta: '2–4 Days', cod: 'Yes' },
  { name: 'Hetauda', slug: 'hetauda', eta: '1–2 Days', cod: 'Yes' },
  { name: 'Nepalgunj', slug: 'nepalgunj', eta: '3–4 Days', cod: 'Yes' },
  { name: 'Birendranagar (Surkhet)', slug: 'surkhet', eta: '3–5 Days', cod: 'Yes' },
  { name: 'Dhangadhi & Mahendranagar', slug: 'dhangadhi', eta: '3–5 Days', cod: 'Yes' },
];

export default function BuyOnlineNepalPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const bestSellers = products
    .filter((p) => p.isActive !== false && (p.isFeatured || p.isBestSeller))
    .slice(0, 8)
    .map((p) => normalizeProduct(p));

  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'OnlineStore',
        '@id': `${baseUrl}/buy-online-nepal#store`,
        name: 'NatureMud Nepal Online Store',
        url: `${baseUrl}/buy-online-nepal`,
        description:
          'Buy 100% pure dehydrated fruits, superfood powders, nuts, seeds, and cold-pressed oils online in Nepal.',
        telephone: siteConfig.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Sitapaila, Nagarjun-4',
          addressLocality: 'Kathmandu',
          addressRegion: 'Bagmati Province',
          postalCode: '44600',
          addressCountry: 'NP',
        },
        currenciesAccepted: 'NPR',
        paymentAccepted: 'Cash, Credit Card, eSewa, Khalti, Fonepay',
        priceRange: 'NPR 220 - NPR 2500',
        areaServed: {
          '@type': 'Country',
          name: 'Nepal',
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/buy-online-nepal#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Buy Online in Nepal', item: `${baseUrl}/buy-online-nepal` },
        ],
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
            <li className="text-[#3A6B35] font-medium" aria-current="page">Buy Online in Nepal</li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="max-w-7xl mx-auto px-4 py-10 md:py-16 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            OFFICIAL NATUREMUD ONLINE STORE · NEPAL
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#242220] font-serif leading-tight mb-4">
            Buy Pure Natural Superfoods Online in Nepal
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-6">
            Direct from farm to your kitchen doorstep. Dehydrated fruits, superfood powders, raw mountain nuts &amp; seeds with 0 additives, 0 added sugar, and guaranteed freshness.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#3A6B35] text-white font-medium text-sm hover:bg-[#2D5429] transition-colors shadow-sm"
            >
              Browse All Products <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-gray-300 text-[#242220] font-medium text-sm hover:bg-gray-50 transition-colors shadow-sm"
            >
              <PhoneCall className="w-4 h-4 text-[#3A6B35]" /> Quick Order on WhatsApp
            </a>
          </div>
        </section>

        {/* Categories Quick Navigation */}
        <section className="max-w-7xl mx-auto px-4 pb-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="bg-white rounded-xl p-4 text-center border border-gray-200/80 hover:border-[#3A6B35] hover:shadow-sm transition-all group"
              >
                <div className="relative w-12 h-12 mx-auto rounded-full overflow-hidden mb-2 bg-[#FAF7F2]">
                  <Image
                    src={c.image || '/products/naturesmud-all-products-100g.jpg'}
                    alt={c.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform"
                  />
                </div>
                <h2 className="text-xs font-semibold text-[#242220] group-hover:text-[#3A6B35]">
                  {c.name}
                </h2>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Best Sellers */}
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#242220] font-serif">
                Nepal Best Sellers
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Most ordered pure superfoods and dehydrated fruits
              </p>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-[#3A6B35] hover:underline flex items-center gap-1"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {bestSellers.map((p) => (
              <ProductCard key={p.id || p.slug} product={p} />
            ))}
          </div>
        </section>

        {/* Delivery Coverage Grid */}
        <section className="bg-white border-y border-gray-200/70 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#3A6B35]/10 text-[#3A6B35] mb-2">
                <MapPin className="w-3.5 h-3.5" />
                NATIONWIDE REACH · ALL 77 DISTRICTS
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#242220] font-serif mb-3">
                Home Delivery Coverage Across Nepal
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
                Whether you live in downtown Kathmandu or in the hills of Pokhara and Dharan, we ensure prompt, safe delivery to your doorstep.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {majorCities.map((city, idx) => (
                <Link
                  key={idx}
                  href={`/nepal/${city.slug}`}
                  className="bg-[#FAF7F2] p-4 rounded-xl border border-gray-200 hover:border-[#3A6B35] flex items-center justify-between transition-colors group"
                >
                  <div>
                    <h3 className="font-semibold text-sm text-[#242220] group-hover:text-[#3A6B35]">{city.name}</h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-[#3A6B35]" /> {city.eta}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    COD Available
                  </span>
                </Link>
              ))}
            </div>

            <div className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#3A6B35]/20 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
              <div>
                <h4 className="font-bold text-[#242220] font-serif text-lg">
                  Free Shipping on Orders Above Rs. 3,000
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Enjoy free doorstep delivery across all 77 districts of Nepal on orders over Rs. 3,000. Flat Rs. 100 inside Kathmandu Valley and Rs. 150 to major cities.
                </p>
              </div>
              <Link
                href="/products"
                className="shrink-0 px-6 py-2.5 rounded-xl bg-[#3A6B35] text-white font-medium text-sm hover:bg-[#2D5429] transition-colors"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </section>

        {/* Payment & Security */}
        <section className="py-12 bg-gray-50 border-b border-gray-200/70">
          <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#3A6B35]/10 text-[#3A6B35]">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-[#242220]">Cash on Delivery</h3>
                <p className="text-xs text-gray-500 mt-1">Pay when your order arrives safely at your doorstep anywhere in Nepal.</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#3A6B35]/10 text-[#3A6B35]">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-[#242220]">eSewa · Khalti · Fonepay</h3>
                <p className="text-xs text-gray-500 mt-1">Seamless digital payments with instant QR verification and order confirmation.</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#3A6B35]/10 text-[#3A6B35]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-[#242220]">100% Purity Guarantee</h3>
                <p className="text-xs text-gray-500 mt-1">If you ever receive an unsealed jar, we replace it instantly with zero hassle.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#242220] font-serif mb-2">
              Frequently Asked Questions — Ordering in Nepal
            </h2>
            <p className="text-sm text-gray-500">
              Everything you need to know about placing an order online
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

