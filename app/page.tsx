import type { Metadata } from 'next';
import HomePageClient from '@/components/HomePageClient';
import { fetchLiveProducts, fetchLiveCategories } from '@/lib/live-catalog';
import { siteConfig } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const HOME_TITLE = 'NatureMud | Pure Dry Fruits & Superfood Powders Nepal';
const HOME_DESCRIPTION =
  'Buy 100% pure superfood powders, dehydrated fruits, raw dry fruits, seeds & cold-pressed oils in Nepal. Fast delivery from Sitapaila, Kathmandu.';

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: siteConfig.url,
    languages: {
      'en-NP': siteConfig.url,
      'ne-NP': siteConfig.url,
      'x-default': siteConfig.url,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [
      {
        url: `${siteConfig.url}/products/naturesmud-all-products-100g.jpg`,
        width: 1200,
        height: 630,
        alt: HOME_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [`${siteConfig.url}/products/naturesmud-all-products-100g.jpg`],
  },
};

export default async function HomePage() {
  const liveProducts = await fetchLiveProducts();
  const liveCategories = await fetchLiveCategories(liveProducts);
  const featured = liveProducts.filter((p) => p.isFeatured);
  const featuredList = (featured.length > 0 ? featured : liveProducts).slice(0, 16);

  const featuredProductsJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${siteConfig.url}/#featured-products`,
    name: 'NatureMud Featured Pure Foods & Superfoods Nepal',
    numberOfItems: featuredList.length,
    itemListElement: featuredList.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: product.official_label_name || product.name,
      url: `${siteConfig.url}/products/${product.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(featuredProductsJsonLd) }}
      />
      <HomePageClient initialProducts={liveProducts} initialCategories={liveCategories} />
    </>
  );
}
