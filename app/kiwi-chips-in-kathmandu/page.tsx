import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('kiwi-chips', 'in-kathmandu');

export const metadata = buildLocalSeoMetadata(variant);

export default function KiwiChipsInKathmanduPage() {
  return <ProductLocalSeoPage slug="kiwi-chips" intent="in-kathmandu" />;
}
