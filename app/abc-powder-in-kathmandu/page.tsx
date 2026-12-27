import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('abc-powder', 'in-kathmandu');

export const metadata = buildLocalSeoMetadata(variant);

export default function AbcPowderInKathmanduPage() {
  return <ProductLocalSeoPage slug="abc-powder" intent="in-kathmandu" />;
}
