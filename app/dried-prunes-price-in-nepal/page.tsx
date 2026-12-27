import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('dried-prunes', 'price-in-nepal');

export const metadata = buildLocalSeoMetadata(variant);

export default function DriedPrunesPriceInNepalPage() {
  return <ProductLocalSeoPage slug="dried-prunes" intent="price-in-nepal" />;
}
