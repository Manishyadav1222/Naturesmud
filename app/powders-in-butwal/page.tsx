import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { products, normalizeProduct } from '@/lib/data/products';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';
import { Sparkles, ShieldCheck, Truck, CheckCircle2, ArrowRight, MapPin, PhoneCall } from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'Superfood Powders in Butwal & Bhairahawa | NatureMud',
  },
  description:
    'Buy pure superfood & baby powders in Butwal & Bhairahawa: Beetroot, Moringa, Sweet Potato, Banana & Avocado. 2–4 day COD home delivery.',
  alternates: {
    canonical: `${siteConfig.url || 'https://naturesmud.com'}/powders-in-butwal`,
    languages: {
      'en-NP': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-butwal`,
      'ne-NP': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-butwal`,
      'x-default': `${siteConfig.url || 'https://naturesmud.com'}/powders-in-butwal`,
    },
  },
  openGraph: {
    title: 'Buy Pure Powders in Butwal & Bhairahawa — NatureMud',
    description:
      'Single-ingredient whole-food powders in Butwal, Tilottama & Bhairahawa. 0 additives. Fast express courier delivery across Rupandehi with Cash on Delivery.',
    url: `${siteConfig.url || 'https://naturesmud.com'}/powders-in-butwal`,
    siteName: 'NatureMud',
    images: [
      {
        url: `${siteConfig.url || 'https://naturesmud.com'}/products/strawberry-powder-v2.jpg`,
        width: 1200,
        height: 630,
        alt: 'Powders in Butwal - NatureMud',
      },
    ],
    type: 'website',
  },
};

const faqs = [
  {
    q: 'How do I order NatureMud powders in Butwal and Bhairahawa?',
    a: 'You can order online at naturesmud.com or message our customer support team on WhatsApp at +977-9713888002. We deliver to Butwal, Tilottama, Manigram, and Bhairahawa via express courier with Cash on Delivery (COD).',
  },
  {
    q: 'How long does delivery take to Butwal?',
    a: 'Courier delivery typically takes 2 to 4 business days to reach your address in Butwal and Bhairahawa. Orders over Rs. 3,000 receive free shipping.',
  },
  {
    q: 'Why should I choose cold-milled powders over imported health mixes?',
    a: 'Most commercial powdered supplements in Nepal contain maltodextrin bulking fillers, artificial flavoring, and high sugar. NatureMud powders are 100% single-ingredient whole vegetables and fruits gently dehydrated below 45°C to preserve natural vitamins, iron, and dietary fiber.',
  },
  {
    q: 'Can I pay Cash on Delivery in Butwal?',
    a: 'Yes, Cash on Delivery is available across all major parts of Butwal and Bhairahawa, in addition to digital payments via eSewa, Khalti, and Fonepay QR.',
  },
];

export default function PowdersInButwalPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const powderProducts = products
    .filter((p) => p.categorySlug === 'powders' && p.isActive !== false)
    .map((p) => normalizeProduct(p));

  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/powders-in-butwal#page`,
        url: `${baseUrl}/powders-in-butwal`,
        name: 'Pure Powders in Butwal & Bhairahawa | NatureMud',
        description:
          'Buy pure superfood and baby powders in Butwal with Cash on Delivery.',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'Powders in Nepal', item: `${baseUrl}/powders-in-nepal` },
            { '@type': 'ListItem', position: 3, name: 'Powders in Butwal', item: `${baseUrl}/powders-in-butwal` },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/powders-in-butwal#faq`,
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
            <li className="text-[#3A6B35] font-medium" aria-current="page">Butwal</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 py-10 md:py-16 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            BUTWAL &amp; BHAIRAHAWA · RUPANDEHI HOME DELIVERY
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#242220] font-serif leading-tight mb-4">
            Pure Powders in Butwal &amp; Bhairahawa — Whole-Food Superfoods
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6">
            Looking for authentic Beetroot Powder, Moringa Leaf Powder, or Sweet Potato Powder in Butwal or Bhairahawa? NatureMud delivers single-ingredient, cold-milled powders directly to your home in 2–4 business days with Cash on Delivery.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gray-600">
            <span className="flex items-center gap-1"><Truck className="w-4 h-4 text-[#3A6B35]" /> 2–4 Day Courier to Butwal &amp; Bhairahawa</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-[#3A6B35]" /> Reusable Airtight Glass Jars</span>
            <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-[#3A6B35]" /> Cash on Delivery (COD)</span>
          </div>
        </section>

        {/* Product Catalog Grid */}
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#242220] font-serif">
                Powders Available for Butwal Delivery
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
              Frequently Asked Questions — Powders in Butwal
            </h2>
            <p className="text-sm text-gray-500">
              Clear answers regarding ordering, courier shipping, and payments in Rupandehi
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

