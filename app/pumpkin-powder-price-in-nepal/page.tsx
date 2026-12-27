import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('pumpkin-powder', 'price-in-nepal');

export const metadata = buildLocalSeoMetadata(variant);

export default function PumpkinPowderPriceInNepalPage() {
  return <ProductLocalSeoPage slug="pumpkin-powder" intent="price-in-nepal" />;
}
