import ProductLocalSeoPage from '@/components/seo/ProductLocalSeoPage';
import {
  buildLocalSeoMetadata,
  getProductLocalSeoVariant,
} from '@/lib/data/product-local-seo-configs';

const variant = getProductLocalSeoVariant('dried-mix-berries', 'in-kathmandu');

export const metadata = buildLocalSeoMetadata(variant);

export default function DriedMixBerriesInKathmanduPage() {
  return <ProductLocalSeoPage slug="dried-mix-berries" intent="in-kathmandu" />;
}
