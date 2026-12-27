import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('dates-powder', 'price-in-nepal');

export const metadata = buildLocalSeoMetadata(variant);

export default function DatesPowderPriceInNepalPage() {
  return <ProductLocalSeoPage slug="dates-powder" intent="price-in-nepal" />;
}
