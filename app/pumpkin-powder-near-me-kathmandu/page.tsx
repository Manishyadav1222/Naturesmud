import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('pumpkin-powder', 'near-me-kathmandu');

export const metadata = buildLocalSeoMetadata(variant);

export default function PumpkinPowderNearMeKathmanduPage() {
  return <ProductLocalSeoPage slug="pumpkin-powder" intent="near-me-kathmandu" />;
}
