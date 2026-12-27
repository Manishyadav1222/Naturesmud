import type { Metadata } from 'next';
import Link from 'next/link';
import { products, normalizeProduct } from '@/lib/data/products';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Dry Fruits Price in Nepal 2026 | Rate List | NatureMud',
  },
  description:
    'Updated dry fruits price in Nepal (2026): Kaju, Badam, Anjeer, Pista, Makhana, Dehydrated Mango & Berries. 100% pure, 0% sugar. Nationwide COD.',
  alternates: {
    canonical: 'https://naturesmud.com/dry-fruits-price-in-nepal',
  },
  openGraph: {
    title: 'Dry Fruits Price in Nepal 2026 — Latest Rate List | NatureMud',
    description:
      'Transparent dry fruits and dehydrated fruits price list in Nepal. Compare wholesale vs retail rates for Cashews, Almonds, Figs, Blueberries, Mango and more.',
    url: 'https://naturesmud.com/dry-fruits-price-in-nepal',
    siteName: 'NatureMud',
    type: 'website',
  },
};

const priceList = [
  {
    nepaliName: 'अञ्जीर (Dry Figs)',
    englishName: 'Dry Figs (Anjeer)',
    packSize: '200 GM',
    priceNpr: 690,
    pricePerKg: 3450,
    slug: 'dry-figs-anjeer',
    highlights: 'Grade-A whole soft dried figs, rich in iron, calcium & dietary fiber',
  },
  {
    nepaliName: 'काँचो काजु (Raw Cashew W240)',
    englishName: 'Raw Cashew Nuts (W240)',
    packSize: '150 GM',
    priceNpr: 750,
    pricePerKg: 5000,
    slug: 'premium-cashewnuts',
    highlights: 'Jumbo W240 grade whole king cashews in sealed glass jar, zero broken pieces',
  },
  {
    nepaliName: 'भुटेको काजु (Oil-Free Roasted Cashew)',
    englishName: 'Roasted Cashew Nuts',
    packSize: '200 GM',
    priceNpr: 750,
    pricePerKg: 3750,
    slug: 'roasted-cashewnuts',
    highlights: 'Oil-free dry roasted whole king cashews with crisp texture',
  },
  {
    nepaliName: 'कागजी/काँचो बदाम (Raw Almonds)',
    englishName: 'Raw Almonds (Badam)',
    packSize: '200 GM',
    priceNpr: 750,
    pricePerKg: 3750,
    slug: 'raw-himalayan-almonds',
    highlights: 'Unroasted whole almonds, rich in natural Vitamin E, ideal for morning soaking',
  },
  {
    nepaliName: 'पिस्ता (Pistachios)',
    englishName: 'Premium Pistachio Roasted & Salted',
    packSize: '200 GM',
    priceNpr: 895,
    pricePerKg: 4475,
    slug: 'premium-pistachio-roasted-salted',
    highlights: 'Naturally opened jumbo pistachios, lightly roasted & salted in glass jar',
  },
  {
    nepaliName: 'सुकेको आलुबखडा (Dried Prunes)',
    englishName: 'Dried Prunes (Alubukhara)',
    packSize: '100 GM',
    priceNpr: 495,
    pricePerKg: 4950,
    slug: 'dried-prunes',
    highlights: '100% pitted whole dried plums, 0% added sugar, gentle digestive fiber',
  },
  {
    nepaliName: 'किवि चिप्स (Kiwi Chips)',
    englishName: 'Dehydrated Kiwi Chips',
    packSize: '100 GM',
    priceNpr: 550,
    pricePerKg: 5500,
    slug: 'kiwi-chips',
    highlights: '100% pure Ilam & Mustang dehydrated kiwi slices, 0% added sugar or green dye',
  },
  {
    nepaliName: 'सुकेको आँप (Dehydrated Mango)',
    englishName: 'Dehydrated Mango',
    packSize: '100 GM',
    priceNpr: 595,
    pricePerKg: 5950,
    slug: 'dehydrated-mango',
    highlights: '100% ripe mango slices, 0% added sugar, 0% sulphur, gentle low-heat dried',
  },
  {
    nepaliName: 'सुकेको भुइँकटहर (Dehydrated Pineapple)',
    englishName: 'Dehydrated Pineapple',
    packSize: '100 GM',
    priceNpr: 590,
    pricePerKg: 5900,
    slug: 'dehydrated-pineapple',
    highlights: 'Chewy sweet & tangy pineapple rings, zero artificial citric acid or syrup',
  },
  {
    nepaliName: 'स्याउको स्लाइस (Dehydrated Apple)',
    englishName: 'Dehydrated Apple Rings',
    packSize: '100 GM',
    priceNpr: 510,
    pricePerKg: 5100,
    slug: 'dehydrated-apple',
    highlights: 'Crispy Himalayan apple rings with peel intact, high pectin fiber',
  },
  {
    nepaliName: 'मिक्स बेरी (Dried Mix Berries)',
    englishName: 'Dried Mix Berries (5-Berry Blend)',
    packSize: '100 GM',
    priceNpr: 650,
    pricePerKg: 6500,
    slug: 'dried-mix-berries',
    highlights: 'Gently dried strawberries, blueberries, raspberries, blackberries & cranberries — 0% preservatives',
  },
  {
    nepaliName: 'ब्लुबेरी (Dried Blueberries)',
    englishName: 'Dried Blueberries',
    packSize: '100 GM',
    priceNpr: 650,
    pricePerKg: 6500,
    slug: 'dried-blueberries',
    highlights: 'High-anthocyanin whole blueberries in glass jar, no artificial blue dyes',
  },
  {
    nepaliName: 'क्र्यानबेरी (Dried Cranberries)',
    englishName: 'Dried Cranberries',
    packSize: '100 GM',
    priceNpr: 415,
    pricePerKg: 4150,
    slug: 'dried-cranberries',
    highlights: 'Tart-sweet whole cranberries for urinary health and morning oats',
  },
  {
    nepaliName: 'नरिवल चिप्स (Coconut Chips)',
    englishName: 'Dehydrated Coconut Chips',
    packSize: '100 GM',
    priceNpr: 475,
    pricePerKg: 4750,
    slug: 'dehydrated-coconut-chips',
    highlights: 'Oil-free gently toasted natural coconut flakes, high MCT healthy fats',
  },
  {
    nepaliName: 'सुकेको मेवा (Dehydrated Papaya)',
    englishName: 'Dehydrated Papaya',
    packSize: '80 GM',
    priceNpr: 450,
    pricePerKg: 5625,
    slug: 'dehydrated-papaya',
    highlights: 'Digestive enzyme rich papaya spears, 0% food coloring or additives',
  },
  {
    nepaliName: 'फुल मखाना (Phool Makhana)',
    englishName: 'Makhana (Fox Nuts)',
    packSize: '50 GM',
    priceNpr: 390,
    pricePerKg: 7800,
    slug: 'makhana-fox-nuts',
    highlights: 'AAA-grade puffed lotus seeds in airtight glass jar, low-calorie fasting snack',
  },
  {
    nepaliName: 'म्याकाडामिया नट्स (Macadamia)',
    englishName: 'Macadamia Nuts',
    packSize: '200 GM',
    priceNpr: 1100,
    pricePerKg: 5500,
    slug: 'macadamia-nuts',
    highlights: 'Creamy whole keto macadamia kernels in sealed glass jar, 0% added oil',
  },
  {
    nepaliName: 'मिक्स ड्राई फ्रुट्स (Trail Mix)',
    englishName: 'Superfood Trail Mix (Nuts & Seeds)',
    packSize: '200 GM',
    priceNpr: 690,
    pricePerKg: 3450,
    slug: 'superfood-trail-mix',
    highlights: 'Balanced blend of whole cashews, almonds, berries & pepitas for treks & energy',
  },
];

const faqs = [
  {
    q: 'What is the current dry fruits price in Nepal (2026)?',
    a: 'NatureMud verified prices in Nepal (2026) start at Rs. 390 for Makhana (50g), Rs. 415 for Dried Cranberries (100g), Rs. 495 for Dried Prunes (100g), Rs. 690 for Dry Figs / Anjeer (200g) & Superfood Trail Mix (200g), Rs. 750 for Raw Cashews (150g), Roasted Cashews (200g), and Almonds (200g), and Rs. 895 for Roasted Salted Pistachios (200g) — delivered across all 77 districts.',
  },
  {
    q: 'What is the price of Kaju (Cashew) in Nepal?',
    a: 'NatureMud offers W240 whole Raw Cashew Nuts in a 150g sealed glass jar for Rs. 750, and Oil-Free Dry Roasted Cashew Nuts in a 200g glass jar for Rs. 750 — zero broken kernels and nationwide COD across Nepal.',
  },
  {
    q: 'What is the price of Badam (Almonds) and Anjeer (Figs) in Nepal?',
    a: 'NatureMud Raw Almonds (200g Glass Jar) and Roasted Almonds (200g Glass Jar) are Rs. 750 each, while Dry Figs (Anjeer, 200g Glass Jar) are Rs. 690 — unbleached, 0% sugar syrup, and delivered to Kathmandu, Pokhara, Madhesh Province, Chitwan, Butwal, and Biratnagar.',
  },
  {
    q: 'What is the price of Dried Prunes (Alubukhara) and Blueberries in Nepal?',
    a: 'NatureMud Dried Prunes (100g Glass Jar) are Rs. 495, Dried Cranberries (100g Glass Jar) are Rs. 415, Dried Blueberries (100g Glass Jar) are Rs. 650, and Dried Mix Berries (100g Glass Jar) are Rs. 650 — all packed without artificial preservatives or synthetic sorbates.',
  },
  {
    q: 'Why do dry fruit prices in Kathmandu fluctuate during Tihar?',
    a: 'During Tihar in Nepal, demand for Bhai Masala dry fruit packs spikes rapidly and loose market rates jump 15%–30%. NatureMud keeps fixed transparent online NPR prices year-round on naturesmud.com.',
  },
  {
    q: 'Is it better to buy sealed glass-jar dry fruits online or loose from Asan?',
    a: 'Loose street dry fruits are exposed to monsoon moisture, dust, and sulphur bleaching. NatureMud seals clean single-origin fruits and nuts in moisture-lock glass jars and delivers Cash on Delivery across Kathmandu Valley (24–48h) and all 77 districts (2–5 days), with free delivery above Rs. 3,000.',
  },
];

export default function DryFruitsPriceInNepalPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const fruitProducts = products
    .filter((p) => (p.categorySlug === 'dried-fruits' || p.categorySlug === 'nuts' || p.slug === 'makhana-fox-nuts') && p.isActive !== false)
    .map((p) => normalizeProduct(p));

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

  const priceTableSchema = {
    '@context': 'https://schema.org',
    '@type': 'Table',
    about: 'Dry Fruits Price List in Nepal 2026',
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
        name: 'Dry Fruits in Nepal',
        item: `${baseUrl}/dry-fruits-in-nepal`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Dry Fruits Price in Nepal 2026',
        item: `${baseUrl}/dry-fruits-price-in-nepal`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(priceTableSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="bg-gradient-to-b from-amber-50/80 via-emerald-50/30 to-white py-12 md:py-16 border-b border-amber-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <nav className="text-xs text-stone-500 mb-4 flex items-center space-x-1.5 flex-wrap">
              <Link href="/" className="hover:text-emerald-700">Home</Link>
              <span>/</span>
              <Link href="/dry-fruits-in-nepal" className="hover:text-emerald-700">Dry Fruits Nepal</Link>
              <span>/</span>
              <span className="text-emerald-800 font-semibold">2026 Price List</span>
            </nav>

            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
              <span>📊 Nepal Market Rate Transparency Ledger (Updated November 2026)</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight mb-4">
              Dry Fruits Price in Nepal (2026 Updated Market Rate List)
            </h1>

            <p className="text-base sm:text-lg text-stone-700 max-w-3xl leading-relaxed mb-6">
              Compare updated retail and wholesale rates for pure dry fruits, dehydrated fruits, and mountain nuts in Nepal. All NatureMud products are 100% single-ingredient, packed in airtight food-grade glass jars with <strong>0% added sugar</strong> and <strong>0% chemical preservatives</strong>. Delivered with Cash on Delivery across all 77 districts of Nepal.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs sm:text-sm">
              <div className="bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
                <span className="font-bold text-stone-900 block">Kaju (Raw Cashew)</span>
                <span className="text-emerald-700 font-bold">Rs. 750 / 150g</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
                <span className="font-bold text-stone-900 block">Badam (Almonds)</span>
                <span className="text-emerald-700 font-bold">Rs. 750 / 200g</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
                <span className="font-bold text-stone-900 block">Anjeer (Dry Figs)</span>
                <span className="text-emerald-700 font-bold">Rs. 690 / 200g</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
                <span className="font-bold text-stone-900 block">Pista (Pistachio)</span>
                <span className="text-emerald-700 font-bold">Rs. 895 / 200g</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
                <span className="font-bold text-stone-900 block">Prunes (Alubukhara)</span>
                <span className="text-emerald-700 font-bold">Rs. 495 / 100g</span>
              </div>
              <div className="bg-white p-3 rounded-xl border border-stone-200 shadow-sm">
                <span className="font-bold text-stone-900 block">Makhana (Fox Nuts)</span>
                <span className="text-emerald-700 font-bold">Rs. 390 / 50g</span>
              </div>
            </div>
          </div>
        </section>

        {/* Master Price Table */}
        <section className="py-12 md:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                Full Rate Sheet
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-1">
                Complete Dry Fruits & Dehydrated Fruits Price List in Nepal
              </h2>
              <p className="text-stone-600 text-sm mt-1">
                Prices in Nepali Rupees (NPR). Includes sealed glass jar packaging and quality guarantee.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-stone-200 shadow-sm bg-white">
              <table className="w-full text-left text-sm">
                <thead className="bg-stone-50 border-b border-stone-200 text-stone-800 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-4 px-4 sm:px-6 font-bold">Product (Nepali / English)</th>
                    <th className="py-4 px-4 font-bold">Pack Size</th>
                    <th className="py-4 px-4 font-bold text-emerald-800">Price (NPR)</th>
                    <th className="py-4 px-4 font-bold text-stone-500">Approx. Per KG</th>
                    <th className="py-4 px-4 sm:px-6 font-bold">Purity & Quality Details</th>
                    <th className="py-4 px-4 font-bold text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-stone-700">
                  {priceList.map((item, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/40 transition-colors">
                      <td className="py-4 px-4 sm:px-6">
                        <span className="font-bold text-stone-900 block">{item.englishName}</span>
                        <span className="text-xs text-stone-500">{item.nepaliName}</span>
                      </td>
                      <td className="py-4 px-4 font-medium">{item.packSize}</td>
                      <td className="py-4 px-4 font-extrabold text-emerald-800 text-base">
                        Rs. {item.priceNpr.toLocaleString()}
                      </td>
                      <td className="py-4 px-4 text-xs text-stone-500 font-mono">
                        Rs. {item.pricePerKg.toLocaleString()}
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-xs text-stone-600 max-w-xs">
                        {item.highlights}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <Link
                          href={`/products/${item.slug}`}
                          className="px-3 py-1.5 bg-emerald-700 text-white font-semibold text-xs rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap inline-block"
                        >
                          Buy Now
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-600 flex flex-col sm:flex-row justify-between items-center gap-2">
              <span>💡 Free delivery across Nepal on orders above <strong>Rs. 3,000</strong>. Flat Rs. 100 inside Kathmandu Valley (24–48h).</span>
              <Link href="/products" className="font-bold text-emerald-700 hover:underline">
                View Full Catalog →
              </Link>
            </div>
          </div>
        </section>

        {/* Product Cards Grid */}
        <section className="py-12 bg-stone-50 border-y border-stone-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                  Shop Directly at Verified Nepal Rates
                </h2>
                <p className="text-stone-600 text-sm mt-1">
                  100% pure, 0% added sugar, delivered fresh to your doorstep.
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-800 bg-white px-3 py-1.5 rounded-lg border border-stone-200">
                Cash on Delivery Available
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
        <section className="py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mb-2">
                Frequently Asked Questions — Dry Fruits Price in Nepal
              </h2>
              <p className="text-stone-600 text-sm">
                Market analysis, festival pricing, wholesale comparisons, and quality benchmarks.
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

            {/* Cross Links */}
            <div className="mt-12 p-6 bg-stone-50 rounded-2xl border border-stone-200 text-center">
              <h3 className="font-bold text-stone-900 text-sm mb-3">Explore Related Hubs</h3>
              <div className="flex flex-wrap justify-center gap-2 text-xs">
                <Link
                  href="/dry-fruits-in-nepal"
                  className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dry Fruits in Nepal (National Hub) →
                </Link>
                <Link
                  href="/dry-fruits-in-kathmandu"
                  className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dry Fruits in Kathmandu Hub →
                </Link>
                <Link
                  href="/dry-fruits-near-me-kathmandu"
                  className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Dry Fruits Near Me Kathmandu →
                </Link>
                <Link
                  href="/wholesale"
                  className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700"
                >
                  Bulk & Wholesale Orders →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

