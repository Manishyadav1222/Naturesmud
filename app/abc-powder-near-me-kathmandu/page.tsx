import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('abc-powder', 'near-me-kathmandu');

export const metadata = buildLocalSeoMetadata(variant);

export default function AbcPowderNearMeKathmanduPage() {
  return <ProductLocalSeoPage slug="abc-powder" intent="near-me-kathmandu" />;
}
