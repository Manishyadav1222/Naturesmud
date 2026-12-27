import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { fetchLiveProducts, fetchLiveCategories } from '@/lib/live-catalog';
import { getCategoryBySlug } from '@/lib/data/categories';
import { PRODUCT_SEO_DOSSIERS } from '@/lib/data/product-seo-dossier';
import {
  CATEGORY_GEO_PROFILES,
  NEPAL_MAJOR_CITIES,
  NEPAL_SEVEN_PROVINCES,
  buildCategoryAiOverviewParagraph,
  buildAvailableOptionSpec,
  getProductGeoProfile,
  normalizeWeightDisplay,
} from '@/lib/data/nepal-geo-seo';
import { siteConfig } from '@/lib/site';
import { ProductCard } from '@/components/ProductCard';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// SEO metadata per category
const categoryMeta: Record<string, {
  title: string;
  description: string;
  h1: string;
  subtitle: string;
  nepali: string;
  faqs: { q: string; a: string }[];
}> = {
  'powders': {
    title: 'Pure Superfood & Baby Powders in Nepal | NatureMud',
    description: 'Shop pure superfood powders in Nepal: Dates (Khajur), Amla, Beetroot, Moringa, Banana & Carrot. 0 additives, fast Kathmandu & nationwide COD.',
    h1: 'Pure Superfood & Food Powders in Nepal — Kathmandu, Pokhara & Nationwide',
    subtitle: 'Cold-milled & freeze-dried whole-food powders sourced from Nepal with 24–48h Kathmandu express delivery & all 77 districts COD',
    nepali: 'नेपाल तथा काठमाडौँमा सुपरफूड पाउडर — १००% शुद्ध र प्राकृतिक',
    faqs: [
      { q: 'Where can I buy pure superfood powders in Nepal and Kathmandu?', a: 'NatureMud (naturesmud.com) is Nepal\'s leading whole-food powder brand. Shop Dates Powder (Khajur/Chhokada), Amla Powder, Beetroot Powder, Moringa Leaf Powder, Sweet Potato Powder, Banana Powder, Carrot Powder, Avocado Powder, and Strawberry Powder online with 24–48h delivery across Kathmandu Valley, or visit Sitapaila HQ and partner showrooms in Gongabu Arya Complex, Kapan, Chabahil, Kupondol, Pokhara, Hetauda, and Surkhet.' },
      { q: 'What is the price of superfood powders in Nepal?', a: 'NatureMud superfood powders range from Rs. 400 (Dates Powder 100g) to Rs. 1,395 (Freeze-Dried Strawberry Powder 80g), with Amla Powder (100g) at Rs. 495. All contain 100% single ingredients with 0 added white sugar, 0 preservatives, and 0 maltodextrin fillers.' },
      { q: 'Do you deliver powders to Madhesh Province, Pokhara, Chitwan, Butwal and outside Kathmandu?', a: 'Yes! We deliver in 24–48 hours across Kathmandu Valley and within 2–4 business days across all 7 provinces — including Madhesh Province (Janakpur, Birgunj, Bardibas), Pokhara, Chitwan, Butwal, Bhairahawa, Biratnagar, Dharan, Itahari, Nepalgunj, Surkhet, and Dhangadhi with Cash on Delivery.' },
      { q: 'Are NatureMud powders safe for baby weaning in Nepal?', a: 'Yes. Single-ingredient Banana Powder, Sweet Potato Powder, Carrot Powder, Freeze-Dried Avocado Powder, and Dates Powder contain zero added sugar, salt, or preservatives — suitable for homemade lito and jaulo from 6 months, as advised by your pediatrician.' },
    ],
  },
  'dried-fruits': {
    title: 'Dry Fruits & Dehydrated Fruits in Nepal | NatureMud',
    description: 'Buy pure dry fruits & dehydrated fruits in Nepal: Prunes, Figs (Anjeer), Mango, Apple, Blueberries & Cranberries. 0% preservatives. Rs. 415–690. 77-district COD.',
    h1: 'Dry Fruits & Dehydrated Fruits in Nepal — 0% Sugar, 0% Sulphur',
    subtitle: 'Pure dehydrated & naturally dried fruits delivered across Kathmandu, Pokhara, Madhesh Province & all 77 districts of Nepal',
    nepali: 'नेपालमा सुकेको फल किन्नुहोस् — शून्य थपिएको चिनी, शून्य सल्फर',
    faqs: [
      { q: 'Where to buy pure dry fruits in Nepal?', a: 'NatureMud offers pure whole dry fruits and dehydrated fruits — Dried Prunes (Alubukhara), Dry Figs (Anjeer), Dehydrated Mango, Apple Rings, Pineapple, Papaya, Coconut Chips, Dried Blueberries, and Cranberries — online at naturesmud.com with 24–48h delivery in Kathmandu Valley and delivery across all 77 districts.' },
      { q: 'What is the price of dry fruits and dehydrated fruits in Nepal?', a: 'NatureMud dry fruits and dehydrated fruits range from Rs. 415 (Dried Cranberries 100g) and Rs. 495 (Dried Prunes 100g) up to Rs. 690 (Dry Figs/Anjeer 200g). All contain 0% sulphur dioxide and 0% artificial colour.' },
      { q: 'What is the difference between candied dry fruits and dehydrated fruits in Nepal?', a: 'Most commercial dry fruits in Nepal are soaked in sugar syrup or treated with sulphur dioxide (E220). NatureMud dehydrated fruits remove only water at gentle temperatures below 45°C with zero additives, preserving natural vitamins, fiber, and minerals.' },
      { q: 'Do you deliver dry fruits in Kathmandu Valley and across Nepal?', a: 'Yes! NatureMud delivers dry fruits within 24–48 hours across Kathmandu, Lalitpur (Patan), and Bhaktapur (Rs. 100, free over Rs. 3,000), and ships in 2–4 business days across Madhesh Province (Janakpur, Birgunj), Pokhara, Chitwan, Butwal, Biratnagar, Nepalgunj, Surkhet, and Dhangadhi.' },
    ],
  },
  'nuts': {
    title: 'Buy Cashew, Almonds & Pistachio in Nepal | NatureMud',
    description: 'Shop W240 cashew (Kaju), raw & roasted almonds (Badam), pistachios (Pista), macadamia & trail mix in Nepal. Rs. 690–1,100. Fast COD delivery.',
    h1: 'Premium Nuts & Dry Fruits in Nepal — Cashews, Almonds, Pistachios & Trail Mix',
    subtitle: 'Hand-selected W240 cashews (Kaju), whole almonds (Badam), pistachios (Pista), macadamia nuts & trail mix delivered fresh across Nepal',
    nepali: 'नेपालमा काजु, बदाम, पिस्ता किन्नुहोस् — सर्वोत्तम गुणस्तर',
    faqs: [
      { q: 'Where to buy premium cashew nuts (Kaju) in Nepal?', a: 'NatureMud offers W240-grade whole cashew nuts in raw (150g, Rs. 750) and oil-free dry-roasted (200g, Rs. 750) variants sealed in glass jars. Order online at naturesmud.com with Cash on Delivery across all 77 districts of Nepal.' },
      { q: 'What is the price of almonds (Badam) and pistachios in Nepal?', a: 'NatureMud Raw Almonds (200g) and Oil-Free Roasted Almonds (200g) are Rs. 750 each; Roasted & Salted Pistachios (200g) are Rs. 895; Superfood Trail Mix (200g) is Rs. 690; and Macadamia Nuts (200g) are Rs. 1,100.' },
      { q: 'Are NatureMud nuts roasted in oil?', a: 'No. Our Roasted Almonds and Roasted Cashews are slow dry-roasted without refined vegetable or palm oil, preserving clean nutty flavor and crispness.' },
    ],
  },
  'seeds': {
    title: 'Chia, Pumpkin, Flax Seeds & Makhana Nepal | NatureMud',
    description: 'Shop triple-cleaned Chia Seeds (Rs. 495), Pumpkin Seeds (Rs. 650), Flax Seeds (Rs. 570) & Phool Makhana (Rs. 390) in Nepal with fast COD.',
    h1: 'Pure Superfood Seeds & Phool Makhana in Nepal — Chia, Pumpkin & Flax',
    subtitle: 'Triple-cleaned Chia Seeds, Pumpkin Pepitas, Flax Seeds (Alash) & Jumbo Phool Makhana delivered across Nepal',
    nepali: 'नेपालमा चिया सिड, आलस, फर्सीको बियाँ र मखाना किन्नुहोस्',
    faqs: [
      { q: 'What is the price of chia seeds and flax seeds in Nepal?', a: 'NatureMud Chia Seeds (300g, Plastic Jar) are Rs. 495 and Flax Seeds / Alash (200g, Glass Jar) are Rs. 570 — triple-cleaned and rich in plant Omega-3 ALA with Cash on Delivery across Nepal at naturesmud.com.' },
      { q: 'Where to buy makhana fox nuts in Nepal?', a: 'NatureMud Himalayan Makhana / Phool Makhana (50g, Glass Jar) is listed at Rs. 390 on naturesmud.com with 24–48h Kathmandu delivery and 2–4 day delivery to Janakpur, Birgunj, Pokhara, Chitwan, Butwal, and Biratnagar.' },
      { q: 'What is the price of pumpkin seeds in Nepal?', a: 'NatureMud Raw Hulless Pumpkin Seeds (300g, Plastic Jar) are Rs. 650 — 100% green pepita kernels rich in zinc, magnesium, and plant protein with zero added oil or salt.' },
    ],
  },
  'oils': {
    title: 'Cold-Pressed Virgin Coconut Oil Nepal | NatureMud',
    description: 'Buy 100% pure cold-pressed extra virgin coconut oil in Nepal: 500ml family glass bottle (Rs. 1,750) & 180ml jar (Rs. 650). Zero hexane.',
    h1: 'Cold-Pressed Virgin Coconut Oil in Nepal — Unrefined, 0 Hexane',
    subtitle: 'Centrifuge-extracted edible virgin coconut oil — for baby massage (malish), daily cooking, oil pulling & hair care',
    nepali: 'नेपालमा कोल्ड-प्रेस्ड एक्स्ट्रा भर्जिन नरिवलको तेल किन्नुहोस्',
    faqs: [
      { q: 'What is the price of cold-pressed extra virgin coconut oil in Nepal?', a: 'NatureMud Cold-Pressed Extra Virgin Coconut Oil is available in 500ml glass bottles at Rs. 1,750 and 180ml baby/skincare glass bottles at Rs. 650 on naturesmud.com — zero-hexane, unrefined, and delivered across all 77 districts of Nepal.' },
      { q: 'Is the 180ml coconut oil safe for baby massage and edible baby food?', a: 'Yes. NatureMud Extra Virgin Coconut Oil (180ml & 500ml) is food-grade, unbleached, non-deodorized, and free of mineral oil or chemical solvents — safe for newborn massage and drizzling into cooked baby porridge.' },
      { q: 'What is the difference between virgin and refined coconut oil?', a: 'Cold-pressed virgin coconut oil retains natural lauric acid (MCTs) and fresh coconut aroma. Refined/RBD oil undergoes chemical bleaching and high-heat deodorizing.' },
    ],
  },
  'salts-spices': {
    title: 'Himalayan Pink Salt, Bire Noon & Shilajit | NatureMud',
    description: 'Shop Himalayan Pink Salt / Sidhe Noon (Rs. 250), Black Salt / Bire Noon (Rs. 220) & Pure Himalayan Shilajit Resin (Rs. 1,995) across Nepal.',
    h1: 'Himalayan Pink Salt, Bire Noon & Shilajit Resin in Nepal',
    subtitle: 'Authentic Sidhe Noon, Ayurvedic Black Salt (Bire Noon) & High-Altitude Himalayan Shilajit Resin delivered nationwide',
    nepali: 'नेपालमा सिधे नुन, बिरे नुन र शुद्ध हिमालयन शिलाजित किन्नुहोस्',
    faqs: [
      { q: 'What is the price of Himalayan pink salt and Bire Noon in Nepal?', a: 'NatureMud Himalayan Pink Salt / Sidhe Noon (200g Glass Jar) is Rs. 250 and Pure Himalayan Black Salt / Bire Noon (200g Glass Jar) is Rs. 220 — unrefined rock minerals with zero synthetic anti-caking agents.' },
      { q: 'Where to buy authentic Himalayan Shilajit Resin in Nepal?', a: 'NatureMud Pure Mountain Himalayan Shilajit Resin (20g Glass Jar) is listed at Rs. 1,995 on naturesmud.com with Cash on Delivery across Kathmandu, Pokhara, Madhesh Province, Chitwan, Butwal, Biratnagar, and all 77 districts.' },
      { q: 'What is the difference between Himalayan Pink Salt (Sidhe Noon) and regular table salt?', a: 'Himalayan Pink Salt contains natural trace minerals and zero synthetic bleaching or ferrocyanide anti-caking chemicals, making it widely preferred for daily cooking and vrat/fasting dishes across Nepal.' },
    ],
  },
};

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const liveCategories = await fetchLiveCategories();
  const cat = liveCategories.find((c) => c.slug === slug) || getCategoryBySlug(slug);
  if (!cat) return { title: 'Category Not Found' };

  const meta = categoryMeta[slug];
  const baseUrl = siteConfig.url || 'https://naturesmud.com';
  const canonicalUrl = `${baseUrl}/category/${slug}`;
  const resolvedTitle = cat.metaTitle || meta?.title || `${cat.name} in Nepal | NatureMud`;
  const resolvedDescription = cat.metaDescription || meta?.description || cat.description;

  return {
    title: { absolute: resolvedTitle },
    description: resolvedDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en-NP': canonicalUrl,
        'ne-NP': canonicalUrl,
        'x-default': canonicalUrl,
      },
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: canonicalUrl,
      siteName: 'NatureMud',
      images: [
        {
          url: cat.image?.startsWith('http') ? cat.image : `${baseUrl}${cat.image || '/products/naturesmud-all-products-100g.jpg'}`,
          width: 1200,
          height: 630,
          alt: `${cat.name} in Nepal — NatureMud Pure ${cat.name}`,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description: resolvedDescription,
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const liveProducts = await fetchLiveProducts();
  const categories = await fetchLiveCategories(liveProducts);
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();

  const meta = categoryMeta[slug] || {
    h1: `Pure ${cat.name} in Nepal`,
    subtitle: cat.description,
    nepali: 'नेपालमा सर्वोत्तम उत्पादन',
    faqs: [],
  };

  const catProducts = liveProducts.filter(
    (p) => p.categorySlug === slug && p.isActive !== false
  );

  const catGeo = CATEGORY_GEO_PROFILES[slug];
  const aiOverviewParagraph = buildCategoryAiOverviewParagraph(slug, catProducts);
  const combinedFaqs = [
    ...meta.faqs,
    {
      q: `What are all available ${cat.name.toLowerCase()} options and prices in Nepal from NaturesMud?`,
      a: `${aiOverviewParagraph} Available Options in Nepal: ${catProducts
        .map((p) => buildAvailableOptionSpec(p, PRODUCT_SEO_DOSSIERS[p.slug]))
        .join(' | ')}`,
    },
  ];

  const baseUrl = siteConfig.url || 'https://naturesmud.com';

  // JSON-LD schemas
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Products', item: `${baseUrl}/products` },
      { '@type': 'ListItem', position: 3, name: cat.name, item: `${baseUrl}/category/${slug}` },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `NatureMud ${cat.name} in Nepal`,
    description: aiOverviewParagraph,
    url: `${baseUrl}/category/${slug}`,
    numberOfItems: catProducts.length,
    itemListElement: catProducts.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${p.official_label_name || p.name} (${normalizeWeightDisplay(p.weight)}) - Rs. ${p.price}`,
      url: `${baseUrl}/products/${p.slug}`,
      image: p.image?.startsWith('http') ? p.image : `${baseUrl}${p.image}`,
    })),
  };

  const faqSchema = combinedFaqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: combinedFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  } : null;

  const productListSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: meta.h1,
    description: meta.subtitle,
    url: `${baseUrl}/category/${slug}`,
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbSchema.itemListElement,
    },
  };

  return (
    <>
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productListSchema) }}
      />

      <main className="min-h-screen bg-[#FAF7F2]">
        {/* Breadcrumb */}
        <nav className="max-w-7xl mx-auto px-4 pt-6 pb-2 text-sm text-gray-500" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="hover:text-[#3A6B35] transition-colors">Home</Link></li>
            <li className="text-gray-300">/</li>
            <li><Link href="/products" className="hover:text-[#3A6B35] transition-colors">Products</Link></li>
            <li className="text-gray-300">/</li>
            <li className="text-[#3A6B35] font-medium" aria-current="page">{cat.name}</li>
          </ol>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 py-10 md:py-14">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-semibold tracking-widest text-[#3A6B35]/70 uppercase mb-3">
              {meta.nepali}
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#242220] leading-tight mb-4 font-serif">
              {meta.h1}
            </h1>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              {meta.subtitle}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
              <span className="bg-[#3A6B35]/10 text-[#3A6B35] text-xs font-semibold px-3 py-1.5 rounded-full">
                ✓ 0 Additives
              </span>
              <span className="bg-[#3A6B35]/10 text-[#3A6B35] text-xs font-semibold px-3 py-1.5 rounded-full">
                ✓ 0 Preservatives
              </span>
              <span className="bg-[#3A6B35]/10 text-[#3A6B35] text-xs font-semibold px-3 py-1.5 rounded-full">
                ✓ 0 Added Sugar
              </span>
              <span className="bg-amber-50 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                🚚 Fast Nepal Delivery
              </span>
            </div>
          </div>

          {/* Product count */}
          <p className="text-sm text-gray-500 mb-6">
            Showing <span className="font-semibold text-[#242220]">{catProducts.length}</span> products
          </p>

          {/* Product Grid */}
          {catProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
              {catProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 text-gray-400">
              <p className="text-lg">No products found in this category yet.</p>
              <Link href="/products" className="mt-4 inline-block text-[#3A6B35] hover:underline font-medium">
                Browse all products →
              </Link>
            </div>
          )}

          {/* City Hubs for Powders in Nepal */}
          {slug === 'powders' && (
            <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#3A6B35] bg-[#3A6B35]/10 px-3 py-1 rounded-full">
                    Nepal Major Cities Network
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#242220] font-serif mt-2">
                    Buy Pure Powders in Kathmandu &amp; Major Cities
                  </h2>
                </div>
                <Link
                  href="/powders-in-nepal"
                  className="text-xs sm:text-sm font-semibold text-[#3A6B35] hover:underline"
                >
                  View Complete Nepal Powders Guide &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { name: 'Kathmandu', href: '/powders-in-kathmandu', desc: 'Sitapaila HQ, Gongabu, Kapan, Chabahil (24–48h Delivery)' },
                  { name: 'Pokhara', href: '/powders-in-pokhara', desc: 'Kids Kottage Pokhara Showroom & 2–3d Delivery' },
                  { name: 'Chitwan', href: '/powders-in-chitwan', desc: 'Bharatpur & Narayangarh (1–3d Courier COD)' },
                  { name: 'Butwal', href: '/powders-in-butwal', desc: 'Butwal, Tilottama & Bhairahawa (2–4d COD)' },
                  { name: 'Biratnagar', href: '/powders-in-biratnagar', desc: 'Biratnagar, Dharan & Itahari (2–4d COD)' },
                ].map((city) => (
                  <Link
                    key={city.name}
                    href={city.href}
                    className="p-4 rounded-2xl bg-[#FAF7F2] border border-stone-200 hover:border-[#3A6B35] hover:shadow-sm transition-all group"
                  >
                    <h3 className="font-bold text-sm text-[#242220] group-hover:text-[#3A6B35] font-serif">
                      Powders in {city.name}
                    </h3>
                    <p className="text-[11px] text-gray-500 mt-1 line-clamp-2">
                      {city.desc}
                    </p>
                    <span className="mt-2 inline-flex items-center text-xs font-semibold text-[#3A6B35]">
                      Explore {city.name} &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Dry Fruits & Dehydrated Fruits City Matrix */}
          {slug === 'dried-fruits' && (
            <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/80 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <span className="text-[11px] font-bold tracking-widest text-[#3A6B35] uppercase">
                    Nepal Delivery &amp; Store Network
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#242220] font-serif">
                    Dry Fruits &amp; Dehydrated Fruits Delivery Across Nepal
                  </h2>
                </div>
                <Link
                  href="/dry-fruits-in-nepal"
                  className="text-xs sm:text-sm font-semibold text-[#3A6B35] hover:underline"
                >
                  View Complete Nepal Dry Fruits Guide &rarr;
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { name: 'Kathmandu', href: '/dry-fruits-in-kathmandu', desc: 'Sitapaila HQ + Gongabu, Kupondol, Kapan, Chabahil Outlets (24–48h Delivery)' },
                  { name: 'Near Me Kathmandu', href: '/dry-fruits-near-me-kathmandu', desc: 'Find your closest partner showroom or order express doorstep delivery' },
                  { name: 'Pokhara', href: '/dry-fruits-in-pokhara', desc: 'Kids Kottage Lakeside Showroom & 2–3d Annapurna Trekker Delivery' },
                  { name: 'Dehydrated Fruits Kathmandu', href: '/dehydrated-fruits-in-kathmandu', desc: '100% Pure, 0% Added Sugar, 0% Sulphur (Rs. 415–690)' },
                ].map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="p-4 rounded-2xl bg-[#FAF7F2] border border-stone-200 hover:border-[#3A6B35] hover:shadow-sm transition-all group"
                  >
                    <h3 className="font-bold text-sm text-[#242220] group-hover:text-[#3A6B35] font-serif">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-gray-500 mt-1 line-clamp-2">
                      {item.desc}
                    </p>
                    <span className="mt-2 inline-flex items-center text-xs font-semibold text-[#3A6B35]">
                      Explore {item.name} &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Available Options in Nepal + All 7 Provinces & 17 Major Cities Matrix */}
          <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-white border border-stone-200/80 shadow-sm space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] font-bold tracking-widest text-[#3A6B35] uppercase">
                Nepal Buying &amp; Price Guide · All 77 Districts
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#242220] font-serif">
                {catGeo?.title || cat.name} — Available Options in Nepal
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {aiOverviewParagraph}
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-stone-200/80">
              <table className="w-full text-left text-xs sm:text-sm text-stone-700 border-collapse">
                <thead>
                  <tr className="bg-[#F6F2E9] text-[#1A3826] border-b border-stone-200 font-semibold">
                    <th scope="col" className="p-3.5">Product (Nepali Alias)</th>
                    <th scope="col" className="p-3.5">Pack &amp; Net Weight</th>
                    <th scope="col" className="p-3.5">Nepal Price</th>
                    <th scope="col" className="p-3.5">Key Nepal Use &amp; Purity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 bg-white">
                  {catProducts.map((p) => {
                    const pGeo = getProductGeoProfile(p.slug, p);
                    return (
                      <tr key={p.slug} className="hover:bg-[#FAF7F2]/60 transition-colors">
                        <td className="p-3.5 font-medium">
                          <Link href={`/products/${p.slug}`} className="text-[#1A3826] font-bold hover:text-[#3A6B35] hover:underline block">
                            NaturesMud {p.official_label_name || p.name}
                          </Link>
                          <span className="text-[11px] text-stone-500">
                            {pGeo.nepaliAliases.slice(0, 2).join(' · ')} ({pGeo.nepaliScript})
                          </span>
                        </td>
                        <td className="p-3.5 whitespace-nowrap">
                          {normalizeWeightDisplay(p.weight)} · {p.packing || 'Glass Jar'}
                        </td>
                        <td className="p-3.5 font-bold text-[#3A6B35] whitespace-nowrap">
                          Rs. {Number(p.price).toLocaleString('en-IN')}
                        </td>
                        <td className="p-3.5 text-xs text-stone-600">
                          {pGeo.purityStatement}; ideal as {pGeo.aiOverviewUses}.
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="font-heading font-bold text-base text-[#1A3826]">
                Nationwide Delivery Hubs Across All 7 Provinces (77 Districts COD)
              </h3>
              <p className="text-xs text-stone-500">
                Serving {NEPAL_SEVEN_PROVINCES.join(' · ')}. Click your city or province for local COD rates and delivery timelines:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                {NEPAL_MAJOR_CITIES.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/nepal/${city.slug}`}
                    className="p-3 rounded-xl bg-[#FAF7F2] border border-stone-200 hover:border-[#3A6B35] transition-colors"
                  >
                    <span className="block text-xs font-bold text-[#1A3826]">
                      {city.name}
                    </span>
                    <span className="block text-[11px] text-stone-500 mt-0.5 truncate">
                      {city.province.replace(' Province', '')} · {city.deliveryEta.split('(')[0].trim()}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Strip */}
          <div className="mt-14 bg-[#3A6B35] rounded-2xl p-8 text-center text-white">
            <h2 className="text-xl md:text-2xl font-bold mb-2">
              Shop All NatureMud Products in Nepal
            </h2>
            <p className="text-white/80 text-sm mb-5">
              100% pure superfoods, dehydrated fruits, nuts, seeds & cold-pressed oils — delivered across all 77 districts.
            </p>
            <Link
              href="/products"
              className="inline-block bg-white text-[#3A6B35] font-bold px-6 py-3 rounded-xl text-sm hover:bg-amber-50 transition-colors"
            >
              View All Products →
            </Link>
          </div>
        </section>

        {/* FAQ Section */}
        {combinedFaqs.length > 0 && (
          <section className="bg-white py-14">
            <div className="max-w-3xl mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-bold text-[#242220] mb-8 font-serif text-center">
                Frequently Asked Questions
              </h2>
              <div className="space-y-6">
                {combinedFaqs.map((faq, i) => (
                  <div key={i} className="border-b border-gray-100 pb-6">
                    <h3 className="text-base md:text-lg font-semibold text-[#242220] mb-2">
                      {faq.q}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Category Cross-links */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          <h2 className="text-xl font-bold text-[#242220] mb-6 font-serif">
            Explore Other Categories
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {categories
              .filter((c) => c.slug !== slug)
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}`}
                  className="text-center p-4 bg-white rounded-xl border border-gray-100 hover:border-[#3A6B35]/30 hover:shadow-sm transition-all group"
                >
                  <span className="text-sm font-medium text-gray-700 group-hover:text-[#3A6B35] transition-colors">
                    {c.name}
                  </span>
                </Link>
              ))}
          </div>
        </section>
      </main>
    </>
  );
}

