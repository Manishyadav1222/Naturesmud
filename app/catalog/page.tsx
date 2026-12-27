import { Metadata } from 'next';
import CatalogClient from './CatalogClient';
import { fetchLiveProducts, fetchLiveCategories } from '@/lib/live-catalog';

export const metadata: Metadata = {
  title: {
    absolute: 'Product Catalog & Price List 2026 | NatureMud',
  },
  description:
    'Browse the official 2026 product catalog & price list for NatureMud Nepal. Pure dehydrated fruits, superfood powders, nuts & seeds. Fast Nepal delivery.',
  alternates: {
    canonical: 'https://naturesmud.com/catalog',
  },
  openGraph: {
    title: 'Product Catalog & Price List 2026 | NatureMud',
    description:
      'Browse the official 2026 product catalog & price list for NatureMud Nepal. Pure dehydrated fruits, superfood powders, nuts & seeds. Fast Nepal delivery.',
    url: 'https://naturesmud.com/catalog',
    siteName: 'NatureMud',
    images: [
      {
        url: 'https://naturesmud.com/products/naturesmud-all-products-100g.jpg',
        width: 1200,
        height: 630,
        alt: 'NatureMud Nepal Product Catalog',
      },
    ],
    type: 'website',
  },
};

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function CatalogPage() {
  const allProducts = await fetchLiveProducts();
  const allCategories = await fetchLiveCategories(allProducts);

  return <CatalogClient initialProducts={allProducts} categories={allCategories} />;
}
