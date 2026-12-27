import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('dried-mix-berries', 'near-me-kathmandu');

export const metadata = buildLocalSeoMetadata(variant);

export default function DriedMixBerriesNearMeKathmanduPage() {
  return <ProductLocalSeoPage slug="dried-mix-berries" intent="near-me-kathmandu" />;
}
