import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('pure-mountain-himalayan-shilajit-resin', 'price-in-nepal');

export const metadata = buildLocalSeoMetadata(variant);

export default function ShilajitPriceInNepalPage() {
  return <ProductLocalSeoPage slug="pure-mountain-himalayan-shilajit-resin" intent="price-in-nepal" />;
}
