import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('pumpkin-powder', 'in-kathmandu');

export const metadata = buildLocalSeoMetadata(variant);

export default function PumpkinPowderInKathmanduPage() {
  return <ProductLocalSeoPage slug="pumpkin-powder" intent="in-kathmandu" />;
}
