import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { fetchLiveProducts, fetchLiveCategories } from '@/lib/live-catalog';
import { siteConfig } from '@/lib/site';
import { ArrowRight, Sparkles, ShieldCheck, Truck, Leaf } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: {
    absolute: 'Shop Superfoods, Dry Fruits & Seeds by Category | NatureMud',
  },
  description:
    'Browse NatureMud categories: 100% pure dehydrated fruits, superfood powders, premium nuts, seeds, cold-pressed oils & Himalayan salts across Nepal.',
  alternates: {
    canonical: `${siteConfig.url || 'https://naturesmud.com'}/category`,
  },
  openGraph: {
    title: 'Shop Superfoods by Category in Nepal | NatureMud',
    description:
      'Explore pure dehydrated fruits, superfood powders, nuts, seeds, virgin coconut oil & Himalayan salts in Nepal. 0 additives, 0 added sugar.',
    url: `${siteConfig.url || 'https://naturesmud.com'}/category`,
    siteName: 'NatureMud',
    images: [
      {
        url: `${siteConfig.url || 'https://naturesmud.com'}/naturesmud-og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'NatureMud Categories - Pure Superfoods Nepal',
      },
    ],
    type: 'website',
  },
};

const HIDDEN_CATEGORY_SLUGS = new Set(['combos', 'ayurveda', 'healthy-snacks', 'spices']);

export default async function CategoryIndexPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';
  const liveProducts = await fetchLiveProducts();
  const categories = (await fetchLiveCategories(liveProducts)).filter(
    (cat) => !HIDDEN_CATEGORY_SLUGS.has(String(cat.slug || '').trim().toLowerCase())
  );

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Categories', item: `${baseUrl}/category` },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'NatureMud Superfood Categories in Nepal',
    description:
      'Shop 100% pure dehydrated fruits, powders, nuts, seeds, oils and Himalayan salts delivered across Nepal.',
    url: `${baseUrl}/category`,
    hasPart: categories.map((cat) => ({
      '@type': 'WebPage',
      name: cat.name,
      description: cat.description,
      url: `${baseUrl}/category/${cat.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <main className="min-h-screen bg-[#FAF7F2]">
        {/* Breadcrumb */}
        <nav className="max-w-7xl mx-auto px-4 pt-6 pb-2 text-sm text-gray-500" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[#3A6B35] transition-colors">
                Home
              </Link>
            </li>
            <li className="text-gray-300">/</li>
            <li className="text-[#3A6B35] font-medium" aria-current="page">
              Categories
            </li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="max-w-7xl mx-auto px-4 py-10 md:py-14 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            100% PURE · 0 ADDITIVES · 0 PRESERVATIVES
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-[#242220] font-serif mb-4 leading-tight">
            Explore Pure Superfoods by Category in Nepal
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg">
            From single-ingredient vegetable &amp; fruit powders to naturally dehydrated fruits and Himalayan mineral salts — discover whole foods crafted for health-conscious Nepali families.
          </p>
        </section>

        {/* Categories Grid */}
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="group bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between hover:border-[#3A6B35]/40"
              >
                <div>
                  <div className="relative w-full h-48 rounded-xl overflow-hidden mb-5 bg-[#FAF7F2]">
                    <Image
                      src={cat.image || '/products/naturesmud-all-products-100g.jpg'}
                      alt={`${cat.name} in Nepal - NatureMud`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-bold text-[#242220] group-hover:text-[#3A6B35] transition-colors font-serif">
                      {cat.name}
                    </h2>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#3A6B35]/10 text-[#3A6B35]">
                      {cat.productCount} Products
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {cat.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-100 flex items-center text-sm font-semibold text-[#3A6B35] group-hover:translate-x-1 transition-transform">
                  Browse {cat.name} in Nepal
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Value Proposition Highlights */}
        <section className="bg-white border-y border-gray-200/70 py-12">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#3A6B35]/10 text-[#3A6B35]">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-[#242220]">100% Pure &amp; Clean</h3>
                <p className="text-xs text-gray-500 mt-1">Zero sugar, zero preservatives, and zero artificial colors in every jar.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#3A6B35]/10 text-[#3A6B35]">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-[#242220]">Fast Nepal Delivery</h3>
                <p className="text-xs text-gray-500 mt-1">24–48h in Kathmandu Valley. Nationwide delivery to all 77 districts.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#3A6B35]/10 text-[#3A6B35]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-[#242220]">Lab-Tested Quality</h3>
                <p className="text-xs text-gray-500 mt-1">Hygienically packaged in food-grade glass jars for peak shelf freshness.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#3A6B35]/10 text-[#3A6B35]">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-[#242220]">Cash on Delivery</h3>
                <p className="text-xs text-gray-500 mt-1">Pay with Cash on Delivery or digital wallets (eSewa, Khalti, Fonepay).</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

