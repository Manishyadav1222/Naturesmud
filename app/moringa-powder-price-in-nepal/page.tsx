import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('moringa-leaf-powder', 'price-in-nepal');

export const metadata = buildLocalSeoMetadata(variant);

export default function MoringaPowderPriceInNepalPage() {
  return <ProductLocalSeoPage slug="moringa-leaf-powder" intent="price-in-nepal" />;
}
