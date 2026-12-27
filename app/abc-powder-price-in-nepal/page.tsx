import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('abc-powder', 'price-in-nepal');

export const metadata = buildLocalSeoMetadata(variant);

export default function AbcPowderPriceInNepalPage() {
  return <ProductLocalSeoPage slug="abc-powder" intent="price-in-nepal" />;
}
