import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { products, normalizeProduct } from '@/lib/data/products';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';
import { Sparkles, ShieldCheck, Truck, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'Dehydrated & Dry Fruits in Nepal | 0% Sugar | NatureMud',
  },
  description:
    'Buy pure dry fruits & dehydrated fruits online in Nepal: Mango, Apple, Figs, Blueberries & Cranberries. 0% sulphur, 0% preservatives. Rs. 415–690.',
  alternates: {
    canonical: `${siteConfig.url || 'https://naturesmud.com'}/dehydrated-fruits-nepal`,
  },
  openGraph: {
    title: 'Dry Fruits & Dehydrated Fruits Online in Nepal — 0 Added Sugar | NatureMud',
    description:
      'Pure dry fruits and dehydrated fruits in Nepal with zero preservatives, zero added sugar, and zero sulphur. Fast home delivery in Kathmandu Valley and nationwide.',
    url: `${siteConfig.url || 'https://naturesmud.com'}/dehydrated-fruits-nepal`,
    siteName: 'NatureMud',
    images: [
      {
        url: `${siteConfig.url || 'https://naturesmud.com'}/products/authentic-dehydrated-mango.jpg`,
        width: 1200,
        height: 630,
        alt: 'Pure Dehydrated Fruits in Nepal - NatureMud',
      },
    ],
    type: 'website',
  },
};

const faqs = [
  {
    q: 'Where can I buy pure dehydrated fruits online in Nepal?',
    a: 'You can order 100% pure dehydrated fruits online directly at naturesmud.com. We offer Dehydrated Mango, Apple Rings, Pineapple, Papaya, Coconut Chips, Dried Prunes, Cranberries, and Blueberries with Cash on Delivery across Kathmandu, Pokhara, Madhesh Province (Janakpur, Birgunj), Chitwan, Butwal, Biratnagar, and all 77 districts of Nepal.',
  },
  {
    q: 'What is the price of dehydrated fruits in Nepal?',
    a: 'NatureMud dehydrated fruits and dried fruits range from Rs. 415 (Dried Cranberries 100g) to Rs. 690 (Dry Figs 200g), including Dried Prunes 100g at Rs. 495. Prices reflect 100% pure fruit with zero sulphur dioxide and zero artificial coloring.',
  },
  {
    q: 'What is the difference between dehydrated fruits and candied dry fruits in Nepal?',
    a: 'Most commercial "dry fruits" sold in supermarkets in Nepal are candied fruits soaked in 50%–70% refined cane sugar syrup and treated with sulphur dioxide (E220) to prevent browning. NatureMud dehydrated fruits contain 0% added sugar, 0% sulphur, and only the natural water is removed at gentle temperatures (<45°C).',
  },
  {
    q: 'How long do dehydrated fruits stay fresh in Nepal monsoon weather?',
    a: 'When kept tightly sealed in our reusable glass jars or standup zip pouches in a cool, dry place, NatureMud dehydrated fruits stay fresh for 6 to 12 months. Always use a clean, dry spoon or fingers to prevent moisture from entering the pack.',
  },
  {
    q: 'Do you offer Cash on Delivery (COD) in Kathmandu and outside the valley?',
    a: 'Yes! We deliver within 24 to 48 hours across Kathmandu, Lalitpur, and Bhaktapur with Cash on Delivery. For outside valley orders (Madhesh Province, Pokhara, Chitwan, Butwal, Biratnagar, Dharan, Nepalgunj, Surkhet, Dhangadhi), we ship via reliable courier partners with Cash on Delivery or digital payment (eSewa / Khalti / Fonepay).',
  },
  {
    q: 'What dry fruits and dehydrated fruits are available in Nepal?',
    a: 'NatureMud offers 9 pure varieties: Dehydrated Mango (Rs. 595/100g), Dehydrated Pineapple (Rs. 590/100g), Dehydrated Apple Rings (Rs. 510/100g), Dehydrated Coconut Chips (Rs. 475/100g), Dehydrated Papaya (Rs. 450/80g), Dried Prunes (Rs. 495/100g), Dried Blueberries (Rs. 650/100g), Dried Cranberries (Rs. 415/100g), and Dry Figs / Anjeer (Rs. 690/200g). All contain 0% sulphur and 0% artificial preservatives.',
  },
  {
    q: 'Where can I find dry fruits near me in Kathmandu?',
    a: 'NatureMud is headquartered in Sitapaila, Nagarjun-4, Kathmandu 44600, with partner stockists across Gongabu Arya Complex, Kupondol Lalitpur, Kapan, and Chabahil. Order online for 24–48 hour home delivery across the valley.',
  },
];

export default function DehydratedFruitsNepalPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const fruitProducts = products
    .filter((p) => p.categorySlug === 'dried-fruits' && p.isActive !== false)
    .map((p) => normalizeProduct(p));

  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/dehydrated-fruits-nepal#page`,
        url: `${baseUrl}/dehydrated-fruits-nepal`,
        name: 'Buy Pure Dehydrated Fruits Online in Nepal | NatureMud',
        description:
          'Shop 100% pure dehydrated fruits in Nepal with 0% added sugar and 0% preservatives.',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'Dehydrated Fruits Nepal', item: `${baseUrl}/dehydrated-fruits-nepal` },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/dehydrated-fruits-nepal#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${baseUrl}/dehydrated-fruits-nepal#products`,
        name: 'Dehydrated Fruits Available in Nepal',
        numberOfItems: fruitProducts.length,
        itemListElement: fruitProducts.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.name,
          url: `${baseUrl}/products/${p.slug}`,
          image: p.image?.startsWith('http') ? p.image : `${baseUrl}${p.image}`,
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
            <li><Link href="/category/dried-fruits" className="hover:text-[#3A6B35]">Dried Fruits</Link></li>
            <li className="text-gray-300">/</li>
            <li className="text-[#3A6B35] font-medium" aria-current="page">Dehydrated Fruits Nepal</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 py-10 md:py-16">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#3A6B35]/10 text-[#3A6B35] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              100% PURE · 0% ADDED SUGAR · 0% SULPHUR
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#242220] font-serif leading-tight mb-4">
              Pure Dehydrated Fruits in Nepal — Real Fruit, Zero Sugar Added
            </h1>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-6">
              Experience authentic sun-dried and gently dehydrated whole fruits straight from Himalayan and Nepali orchards. Naturally sweet, preservative-free, and sealed in reusable food-grade glass jars.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gray-500">
              <span className="flex items-center gap-1"><Truck className="w-4 h-4 text-[#3A6B35]" /> 24h Valley Delivery</span>
              <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-[#3A6B35]" /> Cash on Delivery Nationwide</span>
              <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-[#3A6B35]" /> 0% Added White Sugar</span>
            </div>
          </div>
        </section>

        {/* Product Catalog Grid */}
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#242220] font-serif">
                Shop Dehydrated Fruits in Nepal
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Showing {fruitProducts.length} single-ingredient pure fruit varieties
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
            {fruitProducts.map((p) => (
              <ProductCard key={p.id || p.slug} product={p} />
            ))}
          </div>
        </section>

        {/* Education & Comparison Section */}
        <section className="bg-white border-y border-gray-200/70 py-16">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#242220] font-serif mb-4">
                The Truth About &ldquo;Dry Fruits&rdquo; in Nepal
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
                Why thousands of conscious families across Kathmandu and Nepal are replacing supermarket candied fruits with NatureMud pure dehydrated fruits.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-12">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#FAF7F2] text-xs font-semibold text-gray-600 uppercase border-b border-gray-200">
                  <tr>
                    <th className="py-4 px-6">Quality Factor</th>
                    <th className="py-4 px-6 text-red-600">Standard Supermarket Candied Fruits</th>
                    <th className="py-4 px-6 text-[#3A6B35]">NatureMud Pure Dehydrated Fruits</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <tr className="hover:bg-gray-50/50">
                    <td className="py-4 px-6 font-medium text-gray-900">Added Sugar</td>
                    <td className="py-4 px-6 text-gray-600 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
                      50%–70% added cane sugar syrup
                    </td>
                    <td className="py-4 px-6 text-[#3A6B35] font-semibold flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#3A6B35] shrink-0" />
                      0% added sugar — 100% natural fruit
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50/50">
                    <td className="py-4 px-6 font-medium text-gray-900">Chemical Preservatives</td>
                    <td className="py-4 px-6 text-gray-600">Sulphur Dioxide (E220) &amp; Sodium Benzoate</td>
                    <td className="py-4 px-6 text-[#3A6B35] font-semibold">0% chemical preservatives or additives</td>
                  </tr>
                  <tr className="hover:bg-gray-50/50">
                    <td className="py-4 px-6 font-medium text-gray-900">Drying Process</td>
                    <td className="py-4 px-6 text-gray-600">High-heat industrial oven baking (destroys vitamins)</td>
                    <td className="py-4 px-6 text-[#3A6B35] font-semibold">Gentle low-temperature dehydration (&lt;45°C)</td>
                  </tr>
                  <tr className="hover:bg-gray-50/50">
                    <td className="py-4 px-6 font-medium text-gray-900">Packaging</td>
                    <td className="py-4 px-6 text-gray-600">Single-use thin plastic pouches (leaches chemicals)</td>
                    <td className="py-4 px-6 text-[#3A6B35] font-semibold">Airtight food-grade reusable glass jars</td>
                  </tr>
                  <tr className="hover:bg-gray-50/50">
                    <td className="py-4 px-6 font-medium text-gray-900">Suitable For</td>
                    <td className="py-4 px-6 text-gray-600">High sugar confectionary only</td>
                    <td className="py-4 px-6 text-[#3A6B35] font-semibold">Toddlers, diabetics, fitness &amp; daily healthy snacking</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Practical Snack Ideas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-gray-200/80">
                <h3 className="font-bold text-[#242220] font-serif text-lg mb-2">School &amp; Office Tiffin</h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Pack chewy dehydrated mango strips and apple rings in lunchboxes for energy without the post-sugar crash caused by biscuits or chocolate bars.
                </p>
              </div>
              <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-gray-200/80">
                <h3 className="font-bold text-[#242220] font-serif text-lg mb-2">Morning Oatmeal &amp; Chia Bowls</h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Chop dehydrated pineapple and cranberries into morning porridge or overnight chia seed pudding for vibrant tropical aroma and natural chew.
                </p>
              </div>
              <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-gray-200/80">
                <h3 className="font-bold text-[#242220] font-serif text-lg mb-2">Himalayan Trekking Fuel</h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Lightweight, calorie-dense nutrition for Annapurna and Everest Base Camp trails that won&rsquo;t freeze, crush, or leak in backpacks.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto px-4 py-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#242220] font-serif mb-2">
              Frequently Asked Questions — Dehydrated Fruits Nepal
            </h2>
            <p className="text-sm text-gray-500">
              Clear answers on buying, storage, delivery, and nutrition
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
            {/* Quick Links */}
            <div className="mt-12 p-6 bg-[#FAF7F2] rounded-2xl border border-stone-200 text-center">
              <h3 className="font-bold text-stone-900 text-sm mb-3">Explore Regional Dry Fruits & Delivery Hubs</h3>
              <div className="flex flex-wrap justify-center gap-2 text-xs">
                <Link
                  href="/dry-fruits-in-nepal"
                  className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700 font-medium"
                >
                  Dry Fruits in Nepal (Pillar Guide) →
                </Link>
                <Link
                  href="/dry-fruits-in-kathmandu"
                  className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700 font-medium"
                >
                  Dry Fruits in Kathmandu Hub →
                </Link>
                <Link
                  href="/dry-fruits-near-me-kathmandu"
                  className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700 font-medium"
                >
                  Dry Fruits Near Me Kathmandu →
                </Link>
                <Link
                  href="/dry-fruits-in-pokhara"
                  className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700 font-medium"
                >
                  Dry Fruits in Pokhara →
                </Link>
                <Link
                  href="/dehydrated-fruits-in-kathmandu"
                  className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg hover:border-emerald-600 hover:text-emerald-700 font-medium"
                >
                  Dehydrated Fruits in Kathmandu →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

