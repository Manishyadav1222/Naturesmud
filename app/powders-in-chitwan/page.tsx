import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { products, normalizeProduct } from '@/lib/data/products';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';
import { Sparkles, ShieldCheck, Truck, CheckCircle2, ArrowRight, MapPin, PhoneCall } from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'Powders in Chitwan (Bharatpur) | NatureMud',
  },
  description:
    'Buy pure superfood & baby powders in Chitwan: Beetroot, Moringa, Sweet Potato, Banana, Carrot & Dates. 2–3 day doorstep COD delivery.',
  alternates: {
    canonical: `${siteConfig.url || 'https://naturesmud.com'}/powders-in-chitwan`,
    languages: {
      'en-NP': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-chitwan`,
      'ne-NP': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-chitwan`,
      'x-default': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-chitwan`,
    },
  },
  openGraph: {
    title: 'Buy Pure Powders in Chitwan — Bharatpur & Narayangarh | NatureMud',
    description:
      'Single-ingredient superfood & baby weaning powders in Chitwan. 0 additives. Fast 2–3 day home courier delivery across Bharatpur, Narayangarh & Ratnanagar with COD.',
    url: `${siteConfig.url || 'https://naturesmud.com'}/powders-in-chitwan`,
    siteName: 'NatureMud',
    images: [
      {
        url: `${siteConfig.url || 'https://naturesmud.com'}/products/strawberry-powder-v2.jpg`,
        width: 1200,
        height: 630,
        alt: 'Powders in Chitwan - NatureMud',
      },
    ],
    type: 'website',
  },
};

const faqs = [
  {
    q: 'How can I buy NatureMud powders in Chitwan (Bharatpur / Narayangarh)?',
    a: 'You can order online at naturesmud.com or message our WhatsApp order desk at +977-9713888002. We dispatch daily to Bharatpur, Narayangarh, Tandi, Ratnanagar, and Kawasoti with Cash on Delivery (COD).',
  },
  {
    q: 'What is the courier delivery timeframe for Chitwan?',
    a: 'Orders arrive within 2 to 3 business days via express courier directly to your home or office address in Chitwan. Orders above Rs. 3,000 receive free shipping.',
  },
  {
    q: 'Why is NatureMud Banana Powder popular in Chitwan?',
    a: 'Our Banana Powder is milled from mature whole bananas with zero added cane sugar and zero preservatives. It provides clean, easily digestible potassium and carbohydrates for baby lito and morning wellness smoothies without rapid fruit spoilage.',
  },
  {
    q: 'Can I pay using Cash on Delivery (COD) in Chitwan?',
    a: 'Yes, Cash on Delivery is available across all major municipalities of Chitwan, as well as digital QR payments via eSewa, Khalti, and Fonepay.',
  },
];

export default function PowdersInChitwanPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const powderProducts = products
    .filter((p) => p.categorySlug === 'powders' && p.isActive !== false)
    .map((p) => normalizeProduct(p));

  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/powders-in-chitwan#page`,
        url: `${baseUrl}/powders-in-chitwan`,
        name: 'Pure Powders in Chitwan — Bharatpur & Narayangarh | NatureMud',
        description:
          'Buy pure superfood and baby powders in Chitwan with Cash on Delivery.',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'Powders in Nepal', item: `${baseUrl}/powders-in-nepal` },
            { '@type': 'ListItem', position: 3, name: 'Powders in Chitwan', item: `${baseUrl}/powders-in-chitwan` },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/powders-in-chitwan#faq`,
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
            <li className="text-[#3A6B35] font-medium" aria-current="page">Chitwan</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 py-10 md:py-16 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            CHITWAN · BHARATPUR &amp; NARAYANGARH HOME DELIVERY
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#242220] font-serif leading-tight mb-4">
            Pure Powders in Chitwan — Superfoods &amp; Baby Weaning Nutrition
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6">
            Looking for 100% pure Beetroot Powder, Moringa Leaf Powder, or Sweet Potato Powder in Bharatpur or Narayangarh? NatureMud delivers single-ingredient, cold-milled powders directly to your door in 2–3 business days with Cash on Delivery.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gray-600">
            <span className="flex items-center gap-1"><Truck className="w-4 h-4 text-[#3A6B35]" /> 2–3 Day Courier to Bharatpur &amp; Narayangarh</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-[#3A6B35]" /> Reusable Airtight Glass Jars</span>
            <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-[#3A6B35]" /> Cash on Delivery (COD)</span>
          </div>
        </section>

        {/* Product Catalog Grid */}
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#242220] font-serif">
                Powders Available for Chitwan Delivery
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Zero maltodextrin, zero added sugar, 100% whole vegetable and fruit flours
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
              Frequently Asked Questions — Powders in Chitwan
            </h2>
            <p className="text-sm text-gray-500">
              Clear answers regarding ordering, delivery timeframes, and baby feeding in Chitwan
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

