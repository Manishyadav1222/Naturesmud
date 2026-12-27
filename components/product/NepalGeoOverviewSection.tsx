import Link from 'next/link';
import { MapPin, CheckCircle2, Globe2, Truck } from 'lucide-react';
import type { Product } from '@/lib/types';
import type { ProductSeoDossier } from '@/lib/data/product-seo-dossier';
import {
  getProductGeoProfile,
  buildProductAiOverviewParagraph,
  buildAvailableOptionSpec,
  NEPAL_MAJOR_CITIES,
} from '@/lib/data/nepal-geo-seo';

interface NepalGeoOverviewSectionProps {
  product: Product;
  dossier?: ProductSeoDossier | null;
}

export function NepalGeoOverviewSection({ product, dossier }: NepalGeoOverviewSectionProps) {
  const geo = getProductGeoProfile(product.slug, product);
  const officialName = product.official_label_name || product.name;
  const aiOverviewParagraph = buildProductAiOverviewParagraph(product, dossier, geo);
  const availableOptionSpec = buildAvailableOptionSpec(product, dossier, geo);
  const aliasesPreview = geo.nepaliAliases.slice(0, 2).join(' / ');

  return (
    <section
      aria-labelledby="nepal-availability-heading"
      className="mt-12 rounded-3xl bg-[#FAF8F5] border border-[#EAE3D6] p-6 sm:p-8 space-y-6"
    >
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3A6B35]">
          <Globe2 className="w-3.5 h-3.5" />
          <span>Nepal Availability &amp; Product Guide · All 77 Districts</span>
        </div>
        <h2
          id="nepal-availability-heading"
          className="font-heading font-bold text-xl sm:text-2xl text-[#1A3826]"
        >
          {officialName} ({aliasesPreview || geo.nepaliScript}) in Nepal
        </h2>
        <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
          {aiOverviewParagraph}
        </p>
      </div>

      {/* Exact Structured Specification Mirroring AI Overview Format */}
      <div className="rounded-2xl bg-white border border-stone-200/80 p-5 space-y-3">
        <h3 className="font-heading font-bold text-base sm:text-lg text-[#1A3826] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#3A6B35] shrink-0" />
          <span>Available Option in Nepal</span>
        </h3>
        <ul className="space-y-2 text-sm text-stone-700 leading-relaxed">
          <li className="flex items-start gap-2.5">
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#3A6B35] shrink-0" />
            <span>{availableOptionSpec}</span>
          </li>
        </ul>
        <div className="flex flex-wrap gap-2 pt-1 text-xs">
          {geo.nepaliAliases.map((alias) => (
            <span
              key={alias}
              className="px-2.5 py-1 rounded-full bg-[#F6F2E9] border border-[#EAE3D6] text-stone-700 font-medium"
            >
              {alias}
            </span>
          ))}
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 font-medium">
            {geo.nepaliScript}
          </span>
        </div>
      </div>

      {/* Major Cities & All 7 Provinces Quick Delivery Links */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h3 className="font-heading font-semibold text-sm sm:text-base text-stone-900 flex items-center gap-1.5">
            <Truck className="w-4 h-4 text-[#3A6B35]" />
            <span>Cash on Delivery Across Major Cities &amp; Provinces in Nepal</span>
          </h3>
          <span className="text-xs text-stone-500">Free Shipping Above Rs. 3,000</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {NEPAL_MAJOR_CITIES.map((city) => (
            <Link
              key={city.slug}
              href={`/nepal/${city.slug}`}
              className="group rounded-xl bg-white border border-stone-200/80 hover:border-[#3A6B35] p-2.5 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1A3826] group-hover:text-[#3A6B35]">
                <MapPin className="w-3 h-3 text-[#3A6B35] shrink-0" />
                <span className="truncate">{city.name}</span>
              </div>
              <span className="text-[11px] text-stone-500 mt-1 truncate">
                {city.deliveryEta.split('(')[0].trim()}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
