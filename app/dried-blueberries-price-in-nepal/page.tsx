import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('dried-blueberries', 'price-in-nepal');

export const metadata = buildLocalSeoMetadata(variant);

export default function DriedBlueberriesPriceInNepalPage() {
  return <ProductLocalSeoPage slug="dried-blueberries" intent="price-in-nepal" />;
}
