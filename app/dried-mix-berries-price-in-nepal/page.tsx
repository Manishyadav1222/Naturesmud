import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('dried-mix-berries', 'price-in-nepal');

export const metadata = buildLocalSeoMetadata(variant);

export default function DriedMixBerriesPriceInNepalPage() {
  return <ProductLocalSeoPage slug="dried-mix-berries" intent="price-in-nepal" />;
}
