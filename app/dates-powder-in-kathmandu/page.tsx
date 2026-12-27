import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('dates-powder', 'in-kathmandu');

export const metadata = buildLocalSeoMetadata(variant);

export default function DatesPowderInKathmanduPage() {
  return <ProductLocalSeoPage slug="dates-powder" intent="in-kathmandu" />;
}
