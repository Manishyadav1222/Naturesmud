import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChefHat,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Truck,
} from 'lucide-react';
import { siteConfig } from '@/lib/site';
import { products } from '@/lib/data/products';
import { getProductDossier, getNepaliLayer } from '@/lib/data/product-seo-dossier';
import { NEPAL_MAJOR_CITIES } from '@/lib/data/nepal-geo-seo';
import { recipes } from '@/lib/data/recipes';
import { masterBlogCatalog } from '@/lib/data/blogs-database';
import {
  getProductLocalSeoVariant,
  SeoIntentKey,
  TargetProductSlug,
} from '@/lib/data/product-local-seo-configs';

interface ProductLocalSeoPageProps {
  slug: TargetProductSlug;
  intent: SeoIntentKey;
}

export default function ProductLocalSeoPage({ slug, intent }: ProductLocalSeoPageProps) {
  const config = getProductLocalSeoVariant(slug, intent);
  const product = products.find((p) => p.slug === slug);
  const dossier = getProductDossier(slug, product);
  const nepaliLayer = getNepaliLayer(slug);

  const livePrice = product?.price ?? config.price;
  const liveCompareAt = product?.compareAtPrice ?? config.compareAtPrice;
  const liveWeight = product?.weight ?? config.weight;
  const livePacking = product?.packing ?? config.packing;
  const isOutOfStock = Boolean(
    product && (product.inStock === false || (typeof product.stock === 'number' && product.stock <= 0))
  );
  const sku = product?.sku || `NM-${slug.toUpperCase()}-100G`;

  const matchedRecipes = recipes
    .filter((r) => r.productSlugs?.includes(slug))
    .slice(0, 4);

  const matchedBlogs = masterBlogCatalog
    .filter(
      (b) =>
        b.featuredProductSlug === slug ||
        b.slug.includes(slug) ||
        (slug.split('-')[0].length > 3 && slug.split('-')[0] !== 'dried' && b.slug.includes(slug.split('-')[0])) ||
        b.content.some((c) => c.includes(`/products/${slug}`))
    )
    .slice(0, 4);

  const complementaryProducts = (dossier?.complementarySlugs || [])
    .map((cs) => products.find((p) => p.slug === cs))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 3);

  const intentTabs: { key: SeoIntentKey; label: string; href: string }[] = [
    { key: 'price-in-nepal', label: `Price in Nepal (Rs. ${livePrice})`, href: `/${slug}-price-in-nepal` },
    { key: 'in-kathmandu', label: `${config.productName} in Kathmandu`, href: `/${slug}-in-kathmandu` },
    { key: 'near-me-kathmandu', label: `${config.productName} Near Me`, href: `/${slug}-near-me-kathmandu` },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.url },
          { '@type': 'ListItem', position: 2, name: config.productName, item: `${siteConfig.url}/products/${slug}` },
          { '@type': 'ListItem', position: 3, name: config.h1, item: `${siteConfig.url}/${config.routeSlug}` },
        ],
      },
      {
        '@type': 'Product',
        name: `${config.productName} (${liveWeight} ${livePacking})`,
        image: [
          `${siteConfig.url}${config.posterImage}`,
          `${siteConfig.url}${config.productImage}`,
        ],
        description: config.metaDescription,
        sku,
        brand: { '@type': 'Brand', name: 'NaturesMud Nepal' },
        offers: {
          '@type': 'Offer',
          url: `${siteConfig.url}/products/${slug}`,
          priceCurrency: 'NPR',
          price: String(livePrice),
          availability: isOutOfStock ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
          seller: {
            '@type': 'Organization',
            '@id': `${siteConfig.url}/#organization`,
            name: 'NaturesMud Nepal',
            telephone: siteConfig.phone,
            founder: {
              '@type': 'Person',
              '@id': `${siteConfig.url}/#founder`,
              name: siteConfig.founder.name,
              alternateName: siteConfig.founder.alternateNames,
              jobTitle: siteConfig.founder.role,
              url: siteConfig.founder.profileUrl,
            },
          },
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: config.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'LocalBusiness',
        name: 'NaturesMud Nepal — Sitapaila HQ',
        telephone: siteConfig.phone,
        email: siteConfig.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.address,
          addressLocality: 'Kathmandu',
          addressRegion: 'Bagmati',
          addressCountry: 'NP',
        },
        url: `${siteConfig.url}/${config.routeSlug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-ink pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1A3826] via-[#224732] to-[#13291C] text-white py-10 sm:py-14 border-b border-amber-400/20">
        <div className="container-nm max-w-6xl mx-auto px-4">
          <nav className="text-xs text-white/70 mb-5" aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-amber-300">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href={`/products/${slug}`} className="hover:text-amber-300">{config.productName}</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-amber-300 font-bold">{config.badgeText}</li>
            </ol>
          </nav>

          {/* 3-Intent Switcher Bar */}
          <div className="flex flex-wrap gap-2 mb-6">
            {intentTabs.map((tab) => {
              const active = tab.key === intent;
              return (
                <Link
                  key={tab.key}
                  href={tab.href}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
                    active
                      ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-md'
                      : 'bg-white/10 text-white/85 border-white/20 hover:bg-white/20'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{config.nepaliName} · {liveWeight} {livePacking}</span>
              </div>
              <h1 className="font-heading text-2xl sm:text-4xl font-black leading-tight tracking-tight">
                {config.h1}
              </h1>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed">{config.heroSummary}</p>
              <p className="text-xs sm:text-sm text-amber-200 font-medium flex items-center gap-2">
                <Truck className="w-4 h-4 shrink-0" />
                <span>{config.localDeliveryPitch}</span>
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={`/products/${slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-heading font-extrabold text-sm shadow-lg transition-all"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Buy {config.productName} · Rs. {livePrice}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                    `Hello NaturesMud! I want to order ${config.productName} (${liveWeight}, Rs. ${livePrice}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-heading font-bold text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-300" />
                  <span>WhatsApp Quick Order ({siteConfig.phone})</span>
                </a>
              </div>
            </div>

            {/* Dual Visual Showcase Card */}
            <div className="lg:col-span-5">
              <div className="bg-white text-ink rounded-3xl p-4 shadow-2xl border border-white/20">
                <div className="grid grid-cols-5 gap-3 items-center">
                  <div className="col-span-3 relative aspect-[4/3] rounded-2xl overflow-hidden bg-cream-50">
                    <Image
                      src={config.posterImage}
                      alt={`${config.productName} NaturesMud Nepal`}
                      fill
                      sizes="(max-width: 1024px) 60vw, 24vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="col-span-2 relative aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-ink/8">
                    <Image
                      src={config.productImage}
                      alt={`${config.productName} ${liveWeight}`}
                      fill
                      sizes="(max-width: 1024px) 40vw, 16vw"
                      className="object-contain p-2"
                    />
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-ink/8 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-ink/60">Official NaturesMud Price</div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-black text-primary">Rs. {livePrice}</span>
                      <span className="text-xs line-through text-ink/40">Rs. {liveCompareAt}</span>
                    </div>
                  </div>
                  <div className="text-right text-xs">
                    <div className={`font-extrabold ${isOutOfStock ? 'text-red-600' : 'text-emerald-800'}`}>
                      {liveWeight} · {isOutOfStock ? 'Out of Stock' : 'In Stock'}
                    </div>
                    <div className="text-ink/60">{livePacking}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container-nm max-w-6xl mx-auto px-4 mt-10 space-y-12">
        {/* Benefit Cards */}
        <section>
          <h2 className="font-heading text-2xl font-black text-ink mb-5">
            Why Families, Mothers &amp; Athletes Choose {config.productName} (Rs. {livePrice})
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {config.benefitCards.map((b, i) => (
              <div key={b.title} className="bg-white rounded-2xl p-5 border border-ink/8 shadow-xs space-y-2">
                <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-900 font-black text-xs flex items-center justify-center">
                  {i + 1}
                </div>
                <h3 className="font-heading font-extrabold text-sm text-ink">{b.title}</h3>
                <p className="text-xs text-ink/75 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Purity & Price Comparison Table */}
        {dossier && (
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-ink/8 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  Purity &amp; Value Verification
                </span>
                <h2 className="font-heading text-xl sm:text-2xl font-black text-ink mt-1">
                  {dossier.comparisonTitle}
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold">
                Origin: {dossier.originBelt}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-ink/10 text-ink/60">
                    <th className="py-3 pr-4 font-bold">Quality Check</th>
                    <th className="py-3 px-4 font-extrabold text-emerald-900 bg-emerald-50/70 rounded-tl-xl">
                      NaturesMud ({liveWeight} · Rs. {livePrice})
                    </th>
                    <th className="py-3 pl-4 font-bold">Typical Loose / Commercial Market</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/8">
                  {dossier.comparisonRows.map((row) => (
                    <tr key={row.feature}>
                      <td className="py-3.5 pr-4 font-bold text-ink">{row.feature}</td>
                      <td className="py-3.5 px-4 bg-emerald-50/40 text-emerald-950 font-medium">{row.naturesMud}</td>
                      <td className="py-3.5 pl-4 text-ink/70">{row.typicalMarket}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {nepaliLayer && (
              <div className="rounded-2xl bg-[#FAF7F2] p-4 sm:p-5 border border-ink/8 space-y-2">
                <div className="font-heading font-extrabold text-sm text-primary">
                  {nepaliLayer.headingNp}
                </div>
                <p className="text-xs sm:text-sm text-ink/80 leading-relaxed">{nepaliLayer.summaryNp}</p>
                <p className="text-xs text-ink/65">
                  <strong>भण्डारण टिप:</strong> {nepaliLayer.storageNp}
                </p>
              </div>
            )}
          </section>
        )}

        {/* Matched Multi-Genre Recipes */}
        {matchedRecipes.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider">
                  <ChefHat className="w-4 h-4" />
                  Multi-Genre Kitchen &amp; Fitness Recipes
                </span>
                <h2 className="font-heading text-2xl font-black text-ink mt-1">
                  How to Use {config.productName} Across Mother Care, Gym &amp; Kids Tiffins
                </h2>
              </div>
              <Link href="/recipes" className="text-xs font-bold text-primary hover:underline shrink-0">
                All Recipes →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {matchedRecipes.map((rec) => (
                <Link
                  key={rec.id}
                  href={`/recipes/${rec.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-ink/8 hover:border-primary/40 shadow-xs hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-cream-50">
                    <Image
                      src={rec.image}
                      alt={rec.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-900 text-[10px] font-bold mb-1.5">
                        {rec.category}
                      </span>
                      <h3 className="font-heading font-extrabold text-sm text-ink group-hover:text-primary leading-snug">
                        {rec.title}
                      </h3>
                    </div>
                    <div className="text-[11px] text-ink/60 flex items-center gap-2 pt-2 border-t border-ink/5">
                      <Clock className="w-3 h-3" />
                      <span>{rec.prepTime + rec.cookTime} mins · {rec.calories}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Kathmandu Valley & All-Nepal Availability Hubs */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-ink/8 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              <span>Kathmandu Valley Pickup &amp; Dispatch Locations</span>
            </div>
            <h2 className="font-heading text-xl font-black text-ink">
              Buy {config.productName} Near You in Kathmandu &amp; Lalitpur
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-ink/80">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Headquarters (Direct Dispatch &amp; Pickup):</strong> {siteConfig.locationDetails.headquarters} ({siteConfig.phone})</span>
              </li>
              {siteConfig.locationDetails.outlets.map((outlet) => (
                <li key={outlet} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{outlet}</span>
                </li>
              ))}
            </ul>
            <p className="text-[11px] text-ink/60">
              Tip: Message {siteConfig.phone} on WhatsApp before visiting partner outlets to verify fresh glass-jar / pouch availability.
            </p>
          </div>

          <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-ink/8 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-xs uppercase tracking-wider">
              <Truck className="w-4 h-4" />
              <span>Nationwide Courier Across All 77 Districts</span>
            </div>
            <h2 className="font-heading text-xl font-black text-ink">
              Order {config.productName} Online Anywhere in Nepal
            </h2>
            <div className="flex flex-wrap gap-2">
              {NEPAL_MAJOR_CITIES.map((city) => (
                <Link
                  key={city.slug}
                  href={`/nepal/${city.slug}`}
                  className="px-3 py-1.5 rounded-xl bg-[#FAF7F2] hover:bg-emerald-50 border border-ink/8 hover:border-emerald-300 text-xs font-semibold text-ink transition-colors"
                >
                  {city.name} ({city.deliveryEta})
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Illustrated Journal Articles & Bundle Strip */}
        {matchedBlogs.length > 0 && (
          <section className="space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider">
                  <BookOpen className="w-4 h-4" />
                  Deep-Dive Nutrition Blogs &amp; Visual Guides
                </span>
                <h2 className="font-heading text-2xl font-black text-ink mt-1">
                  Read Illustrated Guides for {config.productName}
                </h2>
              </div>
              <Link href="/blog" className="text-xs font-bold text-primary hover:underline shrink-0">
                All Articles →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {matchedBlogs.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-ink/8 hover:border-primary/40 shadow-xs hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-cream-50">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 text-[10px] font-bold mb-1.5">
                        {post.category}
                      </span>
                      <h3 className="font-heading font-extrabold text-sm text-ink group-hover:text-primary leading-snug">
                        {post.title}
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-primary inline-flex items-center gap-1">
                      Read Guide <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FAQs + Complementary Pairings */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-ink/8 shadow-xs space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-black text-ink">
              Frequently Asked Questions — {config.productName}
            </h2>
            <div className="space-y-3">
              {[...config.faqs, ...(dossier?.faqs || []).slice(0, 2)].map((f) => (
                <div key={f.q} className="rounded-2xl bg-[#FAF7F2] p-4 border border-ink/6 space-y-1.5">
                  <h3 className="font-heading font-extrabold text-sm text-ink">{f.q}</h3>
                  <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          {complementaryProducts.length > 0 && (
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-ink/8 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <Tag className="w-4 h-4" />
                <span>Pair to Unlock Free Delivery &gt; Rs. 3,000</span>
              </div>
              <h2 className="font-heading text-xl font-black text-ink">
                Recommended With {config.productName}
              </h2>
              <div className="space-y-3">
                {complementaryProducts.map((cp) => (
                  <Link
                    key={cp.slug}
                    href={`/products/${cp.slug}`}
                    className="flex items-center gap-3 p-3 rounded-2xl bg-[#FAF7F2] hover:bg-emerald-50 border border-ink/6 hover:border-emerald-300 transition-colors"
                  >
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-white shrink-0 border border-ink/8">
                      <Image src={cp.image} alt={cp.name} fill sizes="56px" className="object-contain p-1" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-heading font-extrabold text-sm text-ink truncate">{cp.name}</div>
                      <div className="text-xs text-ink/60">{cp.weight} · {cp.packing}</div>
                    </div>
                    <div className="text-right font-black text-sm text-primary shrink-0">Rs. {cp.price}</div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
