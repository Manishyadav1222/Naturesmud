import type { Metadata } from 'next';
import Link from 'next/link';
import { products, normalizeProduct } from '@/lib/data/products';
import { ProductCard } from '@/components/ProductCard';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Dry Fruits in Nepal | Dehydrated Fruits Online | NatureMud',
  },
  description:
    'Buy pure dry fruits & dehydrated fruits in Nepal: Mango, Apple, Pineapple, Figs, Blueberries & Cranberries. 0% preservatives. Rs. 415–690. 77-district COD.',
  alternates: {
    canonical: 'https://naturesmud.com/dry-fruits-in-nepal',
  },
  openGraph: {
    title: 'Dry Fruits in Nepal | Dehydrated Fruits Online | NatureMud',
    description:
      'Buy pure dry fruits & dehydrated fruits in Nepal — 0% sugar, 0% sulphur. Cash on delivery across all 77 districts of Nepal.',
    url: 'https://naturesmud.com/dry-fruits-in-nepal',
    siteName: 'NatureMud',
    type: 'website',
  },
};

const faqs = [
  {
    q: 'Where to buy dry fruits in Nepal?',
    a: 'You can buy 100% pure dry fruits and dehydrated fruits in Nepal at NatureMud — online at naturesmud.com with home delivery, or from our Sitapaila, Nagarjun-4 HQ and partner outlets in Gongabu Arya Complex, Kupondol Lalitpur, Kapan, Chabahil, Pokhara, Hetauda, and Surkhet. We deliver Cash on Delivery to all 77 districts of Nepal.',
  },
  {
    q: 'What is the price of dry fruits in Nepal?',
    a: 'NatureMud dry fruits and dehydrated fruits range from Rs. 415 (Dried Cranberries 100g) and Rs. 495 (Dried Prunes 100g) up to Rs. 690 (Dry Figs/Anjeer 200g). All products are 100% pure with 0% sulphur, 0% preservatives, and 0% artificial preservatives. Dehydrated Mango is Rs. 595/100g, Dehydrated Apple Rs. 510/100g, and Dried Blueberries Rs. 650/100g.',
  },
  {
    q: 'What is the difference between dry fruits and dehydrated fruits?',
    a: 'Traditional "dry fruits" sold in Nepal are often candied — soaked in sugar syrup (50-70% sugar) and treated with sulphur dioxide (E220) for colour preservation. NatureMud dehydrated fruits are made using gentle low-temperature dehydration (under 45°C), retaining nutrients with 0% added sugar and 0% sulphur. Only the natural water content is removed.',
  },
  {
    q: 'Are these dry fruits organic?',
    a: 'NatureMud dry fruits and dehydrated fruits are made from naturally grown fruits with no pesticide residues, no artificial colours, and no chemical preservatives. While not all varieties are certified organic, every product contains only one ingredient — the fruit itself.',
  },
  {
    q: 'Do you deliver dry fruits in Kathmandu?',
    a: 'Yes! We offer 24–48 hour delivery of dry fruits and dehydrated fruits across the entire Kathmandu Valley — Kathmandu, Lalitpur, and Bhaktapur — for a flat delivery fee of Rs. 100. Orders above Rs. 3,000 get free delivery across Nepal, with partner outlets across Kathmandu Valley.',
  },
  {
    q: 'What are the healthiest dry fruits to eat in Nepal?',
    a: 'The healthiest options available in Nepal are pure dehydrated and dried fruits: Dried Prunes (rich in fiber), Dried Blueberries (rich in antioxidants), Dry Figs/Anjeer (high in fibre and calcium), Dried Cranberries (supports urinary health), and Dehydrated Mango (vitamins A & C). All available at NatureMud with 0% artificial preservatives.',
  },
  {
    q: 'Can I pay cash on delivery for dry fruits in Nepal?',
    a: 'Yes! NatureMud offers Cash on Delivery (COD) for dry fruit orders across all 77 districts of Nepal — including Kathmandu Valley (24–48h) and Pokhara, Madhesh Province (Janakpur, Birgunj), Chitwan, Butwal, Biratnagar, Dharan, Nepalgunj, Surkhet, and Dhangadhi (2–5 business days). Digital payments via eSewa, Khalti, and Fonepay are also accepted.',
  },
  {
    q: 'What is the difference between candied dry fruits and dehydrated fruits?',
    a: 'Candied dry fruits are soaked in heavy sugar syrup (50-70% added refined sugar) and often contain sulphur dioxide as a preservative — making them essentially a sugary confection. Pure dehydrated fruits like NatureMud\'s products contain 0% added sugar — only the natural moisture is removed, keeping all natural fibre, vitamins, and minerals intact.',
  },
  {
    q: 'How long do dry fruits last in Nepal\'s climate?',
    a: 'NatureMud dry fruits and dehydrated fruits, when stored in our airtight food-grade glass jars or standup pouches in a cool, dry place away from direct sunlight, stay fresh for 6 to 12 months. Nepal\'s monsoon humidity can degrade improperly stored dry fruits quickly — always reseal tightly after use.',
  },
  {
    q: 'Where to buy dry fruits near me in Kathmandu?',
    a: 'NatureMud is headquartered in Sitapaila, Nagarjun-4, Kathmandu 44600, with partner locations across Gongabu Arya Complex, Kupondol Lalitpur, Kapan, and Chabahil. You can also order online at naturesmud.com for 24–48 hour home delivery across the valley.',
  },
];

const deliveryData = [
  { city: 'Kathmandu', time: '24–48 hours', fee: 'Rs. 100', province: 'Bagmati' },
  { city: 'Lalitpur', time: '24–48 hours', fee: 'Rs. 100', province: 'Bagmati' },
  { city: 'Bhaktapur', time: '24–48 hours', fee: 'Rs. 100', province: 'Bagmati' },
  { city: 'Madhesh Province (Janakpur / Birgunj)', time: '2–4 days', fee: 'Rs. 150', province: 'Madhesh' },
  { city: 'Pokhara', time: '2–3 days', fee: 'Rs. 150', province: 'Gandaki' },
  { city: 'Chitwan', time: '1–3 days', fee: 'Rs. 150', province: 'Bagmati' },
  { city: 'Butwal & Bhairahawa', time: '2–4 days', fee: 'Rs. 150', province: 'Lumbini' },
  { city: 'Biratnagar, Dharan & Itahari', time: '2–4 days', fee: 'Rs. 150', province: 'Koshi' },
  { city: 'Nepalgunj, Surkhet & Dhangadhi', time: '3–5 days', fee: 'Rs. 150–200', province: 'Lumbini / Karnali / Sudurpashchim' },
];

export default function DryFruitsInNepalPage() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  const fruitProducts = products
    .filter((p) => (p.categorySlug === 'dried-fruits' || p.categorySlug === 'nuts' || p.slug === 'makhana-fox-nuts') && p.isActive !== false)
    .map((p) => normalizeProduct(p));

  const pageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${baseUrl}/#organization`,
        name: 'NatureMud',
        url: baseUrl,
        founder: {
          '@type': 'Person',
          '@id': `${baseUrl}/#founder`,
          name: siteConfig.founder.name,
          alternateName: siteConfig.founder.alternateNames,
          jobTitle: siteConfig.founder.role,
          url: siteConfig.founder.profileUrl,
        },
        telephone: '+977-9713888002',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Sitapaila, Nagarjun-4',
          addressLocality: 'Kathmandu',
          postalCode: '44600',
          addressCountry: 'NP',
        },
      },
      {
        '@type': 'CollectionPage',
        '@id': `${baseUrl}/dry-fruits-in-nepal#page`,
        url: `${baseUrl}/dry-fruits-in-nepal`,
        name: 'Dry Fruits in Nepal | Dehydrated Fruits Online | NatureMud',
        description:
          'Buy pure dry fruits & dehydrated fruits in Nepal — Mango, Apple, Pineapple, Papaya, Figs, Blueberries & Cranberries. 0% sulphur, 0% preservatives. Rs. 415–690.',
        breadcrumb: {
          '@type': 'BreadcrumbList',
          '@id': `${baseUrl}/dry-fruits-in-nepal#breadcrumb`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
            { '@type': 'ListItem', position: 2, name: 'Dry Fruits in Nepal', item: `${baseUrl}/dry-fruits-in-nepal` },
          ],
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${baseUrl}/dry-fruits-in-nepal#products`,
        name: 'Dry Fruits & Dehydrated Fruits Available in Nepal',
        numberOfItems: fruitProducts.length,
        itemListElement: fruitProducts.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: p.name,
          url: `${baseUrl}/products/${p.slug}`,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${baseUrl}/dry-fruits-in-nepal#faq`,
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

      <main className="min-h-screen bg-green-50">
        {/* Breadcrumb */}
        <nav className="max-w-7xl mx-auto px-4 pt-6 pb-2 text-sm text-gray-500" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="hover:text-green-700">Home</Link></li>
            <li className="text-gray-300">/</li>
            <li className="text-green-700 font-medium" aria-current="page">Dry Fruits in Nepal</li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="max-w-7xl mx-auto px-4 py-10 md:py-14">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-green-700 text-white mb-4 uppercase tracking-wider">
              100% Pure · 0% Sugar · 0% Sulphur · COD All 77 Districts
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Pure Dry Fruits &amp; Dehydrated Fruits in Nepal — 0% Sugar, 0% Sulphur
            </h1>
            <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
              NatureMud is Nepal&rsquo;s most trusted source for 100% pure dry fruits and dehydrated fruits. Shop online from Kathmandu, Pokhara, Lalitpur, Bhaktapur, Chitwan, Butwal, Biratnagar, and all 77 districts of Nepal — with Cash on Delivery. Our dry fruits in Nepal are made with zero added sugar, zero sulphur, and zero artificial preservatives.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-green-800 font-medium">
              <span>🚚 24h Valley Delivery</span>
              <span>💵 Cash on Delivery Nationwide</span>
              <span>🏪 5 Kathmandu Showrooms</span>
              <span>🌿 0% Added Sugar</span>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="max-w-7xl mx-auto px-4 pb-14">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Shop Dry Fruits in Nepal</h2>
              <p className="text-sm text-gray-500 mt-1">Pure dehydrated fruits — single ingredient, no additives</p>
            </div>
            <Link href="/category/dried-fruits" className="text-sm font-semibold text-green-700 hover:underline">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {fruitProducts.map((p) => (
              <ProductCard key={p.id || p.slug} product={p} />
            ))}
          </div>
          {fruitProducts.length === 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: 'Dry Figs (Anjeer)', slug: 'dry-figs-anjeer', price: 'Rs. 690', weight: '250g' },
                { name: 'Dehydrated Mango', slug: 'dehydrated-mango', price: 'Rs. 595', weight: '100g' },
                { name: 'Dehydrated Pineapple', slug: 'dehydrated-pineapple', price: 'Rs. 590', weight: '100g' },
                { name: 'Dehydrated Apple', slug: 'dehydrated-apple', price: 'Rs. 510', weight: '100g' },
                { name: 'Dehydrated Coconut Chips', slug: 'dehydrated-coconut-chips', price: 'Rs. 475', weight: '100g' },
                { name: 'Dehydrated Papaya', slug: 'dehydrated-papaya', price: 'Rs. 450', weight: '100g' },
                { name: 'Dried Blueberries', slug: 'dried-blueberries', price: 'Rs. 650', weight: '100g' },
                { name: 'Dried Cranberries', slug: 'dried-cranberries', price: 'Rs. 415', weight: '100g' },
              ].map((item) => (
                <Link key={item.slug} href={`/products/${item.slug}`} className="bg-white rounded-2xl p-4 border border-green-100 shadow-sm hover:shadow-md transition-shadow group">
                  <div className="bg-green-50 rounded-xl h-32 mb-3 flex items-center justify-center text-3xl">🫐</div>
                  <h3 className="font-semibold text-gray-900 text-sm group-hover:text-green-700 transition-colors">{item.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{item.weight}</p>
                  <p className="text-green-700 font-bold mt-1">{item.price}</p>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Delivery Table */}
        <section className="bg-white border-y border-gray-200 py-12">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
              Dry Fruits Delivery Across Nepal
            </h2>
            <p className="text-gray-500 text-sm text-center mb-8">
              We deliver pure dry fruits to every city in Nepal. Free delivery on orders above Rs. 3,000.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-sm text-left">
                <thead className="bg-green-700 text-white">
                  <tr>
                    <th className="py-3 px-5 font-semibold">City</th>
                    <th className="py-3 px-5 font-semibold">Province</th>
                    <th className="py-3 px-5 font-semibold">Delivery Time</th>
                    <th className="py-3 px-5 font-semibold">Delivery Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {deliveryData.map((row) => (
                    <tr key={row.city} className="hover:bg-green-50 transition-colors">
                      <td className="py-3 px-5 font-medium text-gray-900">{row.city}</td>
                      <td className="py-3 px-5 text-gray-600">{row.province}</td>
                      <td className="py-3 px-5 text-gray-700">{row.time}</td>
                      <td className="py-3 px-5 font-semibold text-green-700">{row.fee}</td>
                    </tr>
                  ))}
                  <tr className="bg-amber-50">
                    <td className="py-3 px-5 font-bold text-gray-900">All 77 Districts</td>
                    <td className="py-3 px-5 text-gray-600">Nationwide</td>
                    <td className="py-3 px-5 text-gray-700">2–5 days</td>
                    <td className="py-3 px-5 font-bold text-green-700">Rs. 150 (Free on Rs. 2000+)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Why NatureMud */}
        <section className="max-w-5xl mx-auto px-4 py-14">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Why Choose NatureMud for Dry Fruits in Nepal?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-green-100 shadow-sm">
              <div className="text-3xl mb-3">🌿</div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">0% Added Sugar</h3>
              <p className="text-sm text-gray-600">Most dry fruits sold in Nepal's supermarkets are candied — soaked in 50-70% sugar syrup. NatureMud dry fruits contain absolutely zero added sugar. Perfect for diabetics, fitness enthusiasts, and children.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-green-100 shadow-sm">
              <div className="text-3xl mb-3">🧪</div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">0% Sulphur &amp; Chemicals</h3>
              <p className="text-sm text-gray-600">Zero sulphur dioxide (E220), zero sodium benzoate, zero artificial colours. Our dehydrated fruits in Nepal use only gentle heat — real fruit, real nutrition, nothing else.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-green-100 shadow-sm">
              <div className="text-3xl mb-3">📦</div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Reusable Glass Jars</h3>
              <p className="text-sm text-gray-600">Packed in airtight food-grade reusable glass jars — not single-use plastic pouches. Ideal for Nepal's monsoon climate, keeping dry fruits fresh for 6–12 months.</p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="bg-green-50 py-14">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-2">
              Frequently Asked Questions — Dry Fruits in Nepal
            </h2>
            <p className="text-sm text-gray-500 text-center mb-10">
              Everything you need to know about buying dry fruits online in Nepal
            </p>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 border border-green-100 shadow-sm">
                  <h3 className="font-semibold text-gray-900 text-base mb-2">{faq.q}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-green-800 text-white py-12 text-center">
          <div className="max-w-2xl mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">Order Dry Fruits in Nepal Today</h2>
            <p className="text-green-100 mb-6 text-sm sm:text-base">Cash on Delivery · Free shipping on orders Rs. 3,000+ · 24h Kathmandu Valley delivery</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/category/dried-fruits" className="bg-white text-green-800 font-bold px-6 py-3 rounded-full hover:bg-green-50 transition-colors">
                Shop Dry Fruits
              </Link>
              <Link href="/dry-fruits-in-kathmandu" className="border border-white text-white font-semibold px-6 py-3 rounded-full hover:bg-green-700 transition-colors">
                Kathmandu Delivery &amp; Showrooms →
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
