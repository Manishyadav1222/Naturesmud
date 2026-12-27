import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('kiwi-chips', 'price-in-nepal');

export const metadata = buildLocalSeoMetadata(variant);

export default function KiwiChipsPriceInNepalPage() {
  return <ProductLocalSeoPage slug="kiwi-chips" intent="price-in-nepal" />;
}
