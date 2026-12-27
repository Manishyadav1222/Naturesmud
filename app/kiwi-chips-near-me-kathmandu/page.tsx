import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('kiwi-chips', 'near-me-kathmandu');

export const metadata = buildLocalSeoMetadata(variant);

export default function KiwiChipsNearMeKathmanduPage() {
  return <ProductLocalSeoPage slug="kiwi-chips" intent="near-me-kathmandu" />;
}
