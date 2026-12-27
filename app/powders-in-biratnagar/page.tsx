import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { products, normalizeProduct } from '@/lib/data/products';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';
import { Sparkles, ShieldCheck, Truck, CheckCircle2, ArrowRight, MapPin, PhoneCall } from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'Superfood Powders in Biratnagar & Dharan | NatureMud',
  },
  description:
    'Buy pure superfood & baby powders in Biratnagar, Dharan & Itahari: Beetroot, Moringa, Sweet Potato, Banana & Avocado. 3–4 day COD delivery.',
  alternates: {
    canonical: `${siteConfig.url || 'https://naturesmud.com'}/powders-in-biratnagar`,
    languages: {
      'en-NP': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-biratnagar`,
      'ne-NP': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-biratnagar`,
      'x-default': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-biratnagar`,
    },
  },
  openGraph: {
    title: 'Buy Pure Powders in Biratnagar & Dharan — NatureMud',
    description:
      'Single-ingredient whole-food powders in Biratnagar, Dharan & Itahari. 0 additives. Fast express courier delivery across Koshi Province with Cash on Delivery.',
    url: `${siteConfig.url || 'https://naturesmud.com'}/powders-in-biratnagar`,
    siteName: 'NatureMud',
    images: [
      {
        url: `${siteConfig.url || 'https://naturesmud.com'}/products/strawberry-powder-v2.jpg`,
        width: 1200,
        height: 630,
        alt: 'Powders in Biratnagar - NatureMud',
      },
    ],
    type: 'website',
  },
};

const faqs = [
  {
    q: 'How can I buy NatureMud powders in Biratnagar and Dharan?',
    a: 'You can order online at naturesmud.com or message our WhatsApp order desk at +977-9713888002. We ship daily to Biratnagar, Dharan, Itahari, and Damak with Cash on Delivery (COD).',
  },
  {
    q: 'How long does delivery take to Biratnagar?',
    a: 'Courier delivery typically takes 3 to 4 business days to reach your address in Biratnagar, Dharan, or Itahari. Orders over Rs. 3,000 receive free shipping.',
  },
  {
    q: 'Why are cold-milled powders better than local market alternatives?',
    a: 'Most commercial powdered drinks contain synthetic flavors, high sugar, and maltodextrin. NatureMud powders are 100% single-ingredient whole vegetables and fruits gently dehydrated below 45°C to preserve active phytonutrients and natural fiber.',
  },
  {
    q: 'Can I pay Cash on Delivery in Biratnagar and Dharan?',
    a: 'Yes, Cash on Delivery is available across all major parts of Biratnagar, Dharan, and Itahari, as well as digital payments via eSewa, Khalti, and Fonepay QR.',
  },
];

export default function PowdersInBiratnagarPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const powderProducts = products
    .filter((p) => p.categorySlug === 'powders' && p.isActive !== false)
    .map((p) => normalizeProduct(p));

  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/powders-in-biratnagar#page`,
        url: `${baseUrl}/powders-in-biratnagar`,
        name: 'Pure Powders in Biratnagar & Dharan | NatureMud',
        description:
          'Buy pure superfood and baby powders in Biratnagar and Dharan with Cash on Delivery.',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'Powders in Nepal', item: `${baseUrl}/powders-in-nepal` },
            { '@type': 'ListItem', position: 3, name: 'Powders in Biratnagar', item: `${baseUrl}/powders-in-biratnagar` },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/powders-in-biratnagar#faq`,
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
            <li className="text-[#3A6B35] font-medium" aria-current="page">Biratnagar</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 py-10 md:py-16 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            BIRATNAGAR, DHARAN &amp; ITAHARI · KOSHI PROVINCE DELIVERY
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#242220] font-serif leading-tight mb-4">
            Pure Powders in Biratnagar &amp; Dharan — 100% Whole-Food Flours
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6">
            Looking for authentic Beetroot Powder, Moringa Leaf Powder, or Sweet Potato Powder in Biratnagar, Dharan, or Itahari? NatureMud delivers single-ingredient, cold-milled powders directly to your home in 3–4 business days with Cash on Delivery.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gray-600">
            <span className="flex items-center gap-1"><Truck className="w-4 h-4 text-[#3A6B35]" /> 3–4 Day Courier to Biratnagar &amp; Dharan</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-[#3A6B35]" /> Reusable Airtight Glass Jars</span>
            <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-[#3A6B35]" /> Cash on Delivery (COD)</span>
          </div>
        </section>

        {/* Product Catalog Grid */}
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#242220] font-serif">
                Powders Available for Biratnagar Delivery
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
              Frequently Asked Questions — Powders in Biratnagar
            </h2>
            <p className="text-sm text-gray-500">
              Clear answers regarding ordering, courier shipping, and payments in Koshi Province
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

