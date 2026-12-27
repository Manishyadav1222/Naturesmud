import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { products, normalizeProduct } from '@/lib/data/products';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';
import { Sparkles, ShieldCheck, Truck, CheckCircle2, ArrowRight, MapPin, Store, Mountain, PhoneCall } from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'Superfood Powders in Pokhara | Moringa & Beet | NatureMud',
  },
  description:
    'Buy pure superfood & baby powders in Pokhara: Beetroot, Moringa, Sweet Potato, Banana & Carrot. Available at Pokhara showroom & 2–3 day COD.',
  alternates: {
    canonical: `${siteConfig.url || 'https://naturesmud.com'}/powders-in-pokhara`,
    languages: {
      'en-NP': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-pokhara`,
      'ne-NP': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-pokhara`,
      'x-default': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-pokhara`,
    },
  },
  openGraph: {
    title: 'Buy Pure Powders in Pokhara — Showroom & Express Delivery | NatureMud',
    description:
      'Single-ingredient superfood & baby weaning powders in Pokhara. 0 additives. In stock at Kids Kottage Pokhara showroom & express courier with Cash on Delivery.',
    url: `${siteConfig.url || 'https://naturesmud.com'}/powders-in-pokhara`,
    siteName: 'NatureMud',
    images: [
      {
        url: `${siteConfig.url || 'https://naturesmud.com'}/products/strawberry-powder-v2.jpg`,
        width: 1200,
        height: 630,
        alt: 'Powders in Pokhara - NatureMud',
      },
    ],
    type: 'website',
  },
};

const faqs = [
  {
    q: 'Where can I buy NatureMud powders in Pokhara?',
    a: 'You can buy NatureMud superfood and baby powders at our authorized regional retail partner, Kids Kottage Pokhara Showroom (Gandaki Province), or order online at naturesmud.com for express 2 to 3-day home delivery across Pokhara with Cash on Delivery.',
  },
  {
    q: 'How long does delivery take to Pokhara?',
    a: 'Online orders are dispatched via express courier and arrive at your doorstep in Pokhara (Lakeside, Mahendrapool, Prithvi Chowk, Chipledhunga, Birauta, etc.) in 2 to 3 business days. Orders above Rs. 3,000 qualify for free delivery.',
  },
  {
    q: 'Are Beetroot and Moringa powders popular for Annapurna trekkers in Pokhara?',
    a: 'Yes! Beetroot Powder is rich in natural dietary nitrates that support nitric oxide vasodilation and muscle oxygenation, making it an ideal pre-trek supplement for Annapurna Base Camp (ABC) and Circuit trails. Moringa Leaf Powder provides concentrated plant iron and electrolytes for sustained stamina.',
  },
  {
    q: 'Do you offer Cash on Delivery (COD) in Pokhara?',
    a: 'Yes, we accept Cash on Delivery (COD) across all areas of Pokhara as well as digital payments via eSewa, Khalti, and Fonepay QR.',
  },
];

export default function PowdersInPokharaPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const powderProducts = products
    .filter((p) => p.categorySlug === 'powders' && p.isActive !== false)
    .map((p) => normalizeProduct(p));

  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': `${baseUrl}/powders-in-pokhara#business`,
        name: 'NatureMud Nepal — Pokhara Regional Stockist',
        url: `${baseUrl}/powders-in-pokhara`,
        telephone: siteConfig.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Kids Kottage Pokhara Showroom',
          addressLocality: 'Pokhara',
          addressRegion: 'Gandaki Province',
          postalCode: '33700',
          addressCountry: 'NP',
        },
        areaServed: [
          { '@type': 'City', name: 'Pokhara' },
          { '@type': 'AdministrativeArea', name: 'Kaski District' },
          { '@type': 'AdministrativeArea', name: 'Gandaki Province' },
        ],
        priceRange: 'NPR 400 - NPR 1395',
      },
      {
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/powders-in-pokhara#page`,
        url: `${baseUrl}/powders-in-pokhara`,
        name: 'Pure Powders in Pokhara — Showroom & Delivery | NatureMud',
        description:
          'Buy 100% pure superfood and baby food powders in Pokhara with Cash on Delivery.',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'Powders in Nepal', item: `${baseUrl}/powders-in-nepal` },
            { '@type': 'ListItem', position: 3, name: 'Powders in Pokhara', item: `${baseUrl}/powders-in-pokhara` },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/powders-in-pokhara#faq`,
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
            <li className="text-[#3A6B35] font-medium" aria-current="page">Pokhara</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 py-10 md:py-16 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            POKHARA &amp; GANDAKI PROVINCE · RETAIL OUTLET &amp; HOME DELIVERY
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#242220] font-serif leading-tight mb-4">
            Pure Powders in Pokhara — Superfoods, Baby Weaning &amp; Trekking Fuel
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6">
            Looking for authentic Beetroot Powder, Moringa Leaf Powder, or Sweet Potato Powder in Pokhara? NatureMud provides cold-milled single-ingredient powders sealed in airtight glass jars. Available at our Pokhara retail partner showroom and via 2–3 day express home delivery with Cash on Delivery.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gray-600">
            <span className="flex items-center gap-1"><Truck className="w-4 h-4 text-[#3A6B35]" /> 2–3 Day Delivery in Pokhara</span>
            <span className="flex items-center gap-1"><Store className="w-4 h-4 text-[#3A6B35]" /> Kids Kottage Pokhara Showroom</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-[#3A6B35]" /> Cash on Delivery (COD)</span>
          </div>
        </section>

        {/* Pokhara Showroom Highlight */}
        <section className="max-w-4xl mx-auto px-4 pb-12">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/90 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#3A6B35] bg-[#3A6B35]/10 px-3 py-1 rounded-full">
                Regional Partner Storefront
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#242220] font-serif mt-2 mb-1">
                Kids Kottage — Pokhara Showroom
              </h2>
              <p className="text-xs text-gray-500 mb-2">
                <MapPin className="w-3.5 h-3.5 text-[#3A6B35] inline mr-1" /> Pokhara Showroom, Gandaki Province, Nepal
              </p>
              <p className="text-xs text-gray-600">
                Stocks selected NatureMud baby weaning powders (Sweet Potato, Banana, Carrot, Dates) and superfoods.
              </p>
            </div>
            <a
              href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('Hello NatureMud! I would like to check current powder availability in Pokhara.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#3A6B35] text-white text-xs sm:text-sm font-semibold hover:bg-[#2D5429] transition-colors"
            >
              <PhoneCall className="w-4 h-4" /> Check Pokhara Stock on WhatsApp
            </a>
          </div>
        </section>

        {/* Product Catalog Grid */}
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#242220] font-serif">
                Powders Available for Pokhara Delivery
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Shipped directly in food-grade glass jars with 100% purity guarantee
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
              Frequently Asked Questions — Powders in Pokhara
            </h2>
            <p className="text-sm text-gray-500">
              Clear answers regarding local store stock, trekking supplements, and delivery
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

