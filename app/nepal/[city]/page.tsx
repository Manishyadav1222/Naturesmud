import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { MapPin, Truck, ShieldCheck, CreditCard, MessageCircle, Globe2 } from 'lucide-react';
import { products, normalizeProduct } from '@/lib/data/products';
import { categories } from '@/lib/data/categories';
import {
  NEPAL_MAJOR_CITIES,
  getCityProfile,
  getProductGeoProfile,
  normalizeWeightDisplay,
} from '@/lib/data/nepal-geo-seo';
import { siteConfig } from '@/lib/site';
import { ProductCard } from '@/components/ProductCard';

type Props = {
  params: Promise<{ city: string }>;
};

export async function generateStaticParams() {
  return NEPAL_MAJOR_CITIES.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getCityProfile(citySlug);
  if (!city) return { title: 'Location Not Found | NatureMud Nepal' };

  const shortCity = city.name.replace(/\s*\(.*?\)\s*/g, '').trim();
  const baseUrl = siteConfig.url || 'https://naturesmud.com';
  const canonicalUrl = `${baseUrl}/nepal/${city.slug}`;
  const fullCandidate = `Dry Fruits & Superfoods in ${shortCity} | NatureMud`;
  const compactCandidate = `${shortCity} Dry Fruits & Powders | NatureMud`;
  const title =
    fullCandidate.length <= 60
      ? fullCandidate
      : compactCandidate.length <= 60
        ? compactCandidate
        : `${shortCity.slice(0, 34).trim()} Dry Fruits | NatureMud`;
  const rawDesc = `Order pure Superfood Powders, Dried Fruits, Nuts & Seeds in ${shortCity}, ${city.province}. ${city.deliveryEta}. Free delivery over Rs. 3,000.`;
  const description = rawDesc.length <= 155 ? rawDesc : `${rawDesc.slice(0, 152).trim()}...`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en-NP': canonicalUrl,
        'ne-NP': canonicalUrl,
        'x-default': canonicalUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'NatureMud',
      locale: 'en_NP',
      type: 'website',
      images: [
        {
          url: `${baseUrl}/products/naturesmud-all-products-100g.jpg`,
          width: 1200,
          height: 630,
          alt: `NatureMud Pure Dry Fruits & Superfood Powders Delivery in ${city.name}, Nepal`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

const FEATURED_SLUGS = [
  'dried-mix-berries',
  'abc-powder',
  'kiwi-chips',
  'pumpkin-powder',
  'dates-powder',
  'amla-powder',
  'dried-prunes',
  'banana-powder',
  'moringa-leaf-powder',
  'beetroot-powder',
  'dry-figs-anjeer',
  'premium-cashewnuts',
  'raw-himalayan-almonds',
  'chia-seeds',
  'virgin-coconut-oil-180ml',
  'pure-mountain-himalayan-shilajit-resin',
];

export default async function NepalCityPage({ params }: Props) {
  const { city: citySlug } = await params;
  const city = getCityProfile(citySlug);
  if (!city) notFound();

  const baseUrl = siteConfig.url || 'https://naturesmud.com';
  const activeProducts = products
    .filter((p) => p.isActive !== false)
    .map((p) => normalizeProduct(p));

  const featuredProducts = FEATURED_SLUGS.map((slug) =>
    activeProducts.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const cityFaqs = [
    {
      q: `Where can I buy NaturesMud Dates Powder, Dry Fruits, and Superfood Powders in ${city.name}?`,
      a: `You can order all ${activeProducts.length} NaturesMud Nepal products directly on naturesmud.com or WhatsApp (${siteConfig.phone}) with delivery to ${city.name} (${city.popularDistricts.slice(0, 5).join(', ')}). ${city.deliveryEta}; ${city.shippingFee}.`,
    },
    {
      q: `How long does NatureMud delivery take to ${city.name}, ${city.province}?`,
      a: `Estimated delivery to ${city.name} is ${city.deliveryEta}. Shipping is ${city.shippingFee} across ${city.province}, dispatched directly from our ${siteConfig.address} facility.`,
    },
    {
      q: `Is Cash on Delivery (COD) available in ${city.name} for Dates Powder, Prunes & Cashews?`,
      a: `Yes! ${city.paymentOptions} are accepted across ${city.name} (${city.localLandmarkOrHub}).`,
    },
    {
      q: `What are the most popular NatureMud products ordered in ${city.name}?`,
      a: `${city.localNuance} All items are 100% pure whole foods packed in sealed glass jars or standup zip pouches with 0% added sugar and 0% preservatives.`,
    },
  ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Buy Online Nepal', item: `${baseUrl}/buy-online-nepal` },
      { '@type': 'ListItem', position: 3, name: `${city.name}, Nepal`, item: `${baseUrl}/nepal/${city.slug}` },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `NatureMud Products Delivered in ${city.name}, Nepal`,
    description: city.heroSummary,
    url: `${baseUrl}/nepal/${city.slug}`,
    numberOfItems: activeProducts.length,
    itemListElement: activeProducts.map((p, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: `${p.official_label_name || p.name} (${normalizeWeightDisplay(p.weight)}) - Rs. ${p.price}`,
      url: `${baseUrl}/products/${p.slug}`,
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: cityFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    name: `NatureMud Nepal — ${city.name} Delivery`,
    url: `${baseUrl}/nepal/${city.slug}`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sitapaila, Nagarjun-4',
      addressLocality: 'Kathmandu',
      postalCode: '44600',
      addressCountry: 'NP',
    },
    areaServed: {
      '@type': city.regionType === 'Province' ? 'AdministrativeArea' : 'City',
      name: `${city.name}, ${city.province}, Nepal`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, itemListSchema, faqSchema, localBusinessSchema]),
        }}
      />

      <main className="min-h-screen bg-[#FAF7F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
          {/* Breadcrumb */}
          <nav className="text-xs sm:text-sm text-stone-500" aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-[#3A6B35]">Home</Link></li>
              <li>/</li>
              <li><Link href="/buy-online-nepal" className="hover:text-[#3A6B35]">Nepal Delivery</Link></li>
              <li>/</li>
              <li className="text-[#3A6B35] font-semibold" aria-current="page">{city.name}</li>
            </ol>
          </nav>

          {/* Hero Section */}
          <section className="rounded-3xl bg-white border border-[#EAE3D6] p-6 sm:p-10 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3A6B35]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3A6B35]/10">
                <MapPin className="w-3.5 h-3.5" />
                {city.province} · {city.regionType} Hub
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200/70">
                Free Shipping Over Rs. 3,000
              </span>
            </div>

            <div className="space-y-3 max-w-4xl">
              <h1 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-[#1A3826] leading-tight">
                Pure Dry Fruits, Superfood Powders &amp; Nuts in {city.name}, Nepal
              </h1>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                {city.heroSummary}
              </p>
            </div>

            {/* Key Logistics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              <div className="rounded-2xl bg-[#FAF8F5] border border-stone-200/70 p-4 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-[#3A6B35] uppercase">
                  <Truck className="w-4 h-4" />
                  <span>Delivery ETA</span>
                </div>
                <p className="text-sm font-semibold text-stone-900">{city.deliveryEta}</p>
              </div>
              <div className="rounded-2xl bg-[#FAF8F5] border border-stone-200/70 p-4 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-[#3A6B35] uppercase">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Delivery Charge</span>
                </div>
                <p className="text-sm font-semibold text-stone-900">{city.shippingFee}</p>
              </div>
              <div className="rounded-2xl bg-[#FAF8F5] border border-stone-200/70 p-4 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-[#3A6B35] uppercase">
                  <CreditCard className="w-4 h-4" />
                  <span>Payment Options</span>
                </div>
                <p className="text-sm font-semibold text-stone-900">{city.paymentOptions}</p>
              </div>
              <div className="rounded-2xl bg-[#FAF8F5] border border-stone-200/70 p-4 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-[#3A6B35] uppercase">
                  <Globe2 className="w-4 h-4" />
                  <span>Service Hub</span>
                </div>
                <p className="text-xs font-medium text-stone-800">{city.localLandmarkOrHub}</p>
              </div>
            </div>

            {/* Covered Neighborhoods / Districts */}
            <div className="pt-2 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                Popular Areas Served Across {city.name}:
              </p>
              <div className="flex flex-wrap gap-2">
                {city.popularDistricts.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1 rounded-full bg-[#F6F2E9] border border-[#EAE3D6] text-xs font-medium text-stone-700"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Local Buying Nuance / Entity Block */}
          <section className="rounded-3xl bg-[#1A3826] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D9A441]">
                Why {city.name} Families Choose NaturesMud Nepal
              </span>
              <p className="text-sm sm:text-base text-emerald-50 leading-relaxed">
                {city.localNuance}
              </p>
            </div>
            <a
              href={`https://api.whatsapp.com/send?phone=9779713888002&text=${encodeURIComponent(
                `Hello NaturesMud Nepal! I want to order dry fruits / superfood powders for delivery in ${city.name}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-sm shrink-0 transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Order for {city.name} on WhatsApp</span>
            </a>
          </section>

          {/* Featured Bestsellers in City */}
          <section className="space-y-6">
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#3A6B35]">
                  Fast Moving in {city.name}
                </span>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#1A3826] mt-1">
                  Most Ordered Superfoods &amp; Dry Fruits in {city.name}
                </h2>
              </div>
              <Link href="/products" className="text-sm font-semibold text-[#3A6B35] hover:underline">
                Browse All {activeProducts.length} Products →
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          </section>

          {/* Complete 38-SKU Price & Available Options Table for City */}
          <section className="bg-white rounded-3xl border border-[#EAE3D6] p-6 sm:p-8 shadow-sm space-y-5">
            <div className="space-y-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#3A6B35]">
                Verified {activeProducts.length}-SKU Price Sheet
              </span>
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#1A3826]">
                All Available Options &amp; Prices in {city.name}, Nepal
              </h2>
              <p className="text-xs sm:text-sm text-stone-600">
                Single-ingredient whole foods with 0% added sugar, 0% sulphur, and nationwide delivery across all 77 districts of Nepal.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-stone-200/80">
              <table className="w-full text-left text-xs sm:text-sm text-stone-700 border-collapse min-w-[720px]">
                <thead>
                  <tr className="bg-[#F6F2E9] text-[#1A3826] border-b border-stone-200 font-semibold">
                    <th scope="col" className="p-3.5">Product Name &amp; Nepali Alias</th>
                    <th scope="col" className="p-3.5">Category</th>
                    <th scope="col" className="p-3.5">Pack &amp; Net Weight</th>
                    <th scope="col" className="p-3.5">Price in {city.name}</th>
                    <th scope="col" className="p-3.5">Key Use</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {activeProducts.map((p) => {
                    const pGeo = getProductGeoProfile(p.slug, p);
                    return (
                      <tr key={p.slug} className="hover:bg-[#FAF7F2]/60 transition-colors">
                        <td className="p-3.5 font-medium">
                          <Link
                            href={`/products/${p.slug}`}
                            className="font-bold text-[#1A3826] hover:text-[#3A6B35] hover:underline block"
                          >
                            NaturesMud {p.official_label_name || p.name}
                          </Link>
                          <span className="text-[11px] text-stone-500">
                            {pGeo.nepaliAliases.slice(0, 2).join(', ')} ({pGeo.nepaliScript})
                          </span>
                        </td>
                        <td className="p-3.5">
                          <Link
                            href={`/category/${p.categorySlug}`}
                            className="text-xs font-medium text-[#3A6B35] hover:underline"
                          >
                            {p.category}
                          </Link>
                        </td>
                        <td className="p-3.5 whitespace-nowrap">
                          {normalizeWeightDisplay(p.weight)} · {p.packing || 'Glass Jar'}
                        </td>
                        <td className="p-3.5 font-bold text-[#3A6B35] whitespace-nowrap">
                          Rs. {Number(p.price).toLocaleString('en-IN')}
                        </td>
                        <td className="p-3.5 text-xs text-stone-600">{pGeo.aiOverviewUses}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* Categories Cross-links */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl text-[#1A3826]">
              Shop by Category in {city.name}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}`}
                  className="p-4 rounded-2xl bg-white border border-stone-200/80 hover:border-[#3A6B35] text-center font-semibold text-sm text-[#1A3826] hover:text-[#3A6B35] transition-colors"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </section>

          {/* FAQs */}
          <section className="bg-white rounded-3xl border border-[#EAE3D6] p-6 sm:p-8 space-y-6">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#1A3826]">
              Frequently Asked Questions in {city.name}, Nepal
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cityFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#FAF8F5] border border-stone-200/80 p-5 space-y-2"
                >
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#1A3826]">
                    {faq.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Other Major Cities in Nepal */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl text-[#1A3826]">
              Explore NatureMud Across Other Cities &amp; Provinces in Nepal
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {NEPAL_MAJOR_CITIES.filter((c) => c.slug !== city.slug).map((otherCity) => (
                <Link
                  key={otherCity.slug}
                  href={`/nepal/${otherCity.slug}`}
                  className="p-3 rounded-2xl bg-white border border-stone-200/80 hover:border-[#3A6B35] transition-colors"
                >
                  <span className="block font-bold text-xs text-[#1A3826]">
                    {otherCity.name}
                  </span>
                  <span className="block text-[11px] text-stone-500 mt-0.5 truncate">
                    {otherCity.province}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
