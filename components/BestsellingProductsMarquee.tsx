'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Flame, ArrowUpRight, Star } from 'lucide-react';
import { Product } from '@/lib/types';
import { resolveImageUrl, calculateDiscount } from '@/lib/utils';

const FALLBACK_IMAGE = '/products/naturesmud-all-products-100g.jpg';

const CARD_GLOWS = [
  'from-amber-500/10 via-orange-500/5 to-transparent',
  'from-emerald-500/10 via-teal-500/5 to-transparent',
  'from-rose-500/10 via-pink-500/5 to-transparent',
  'from-purple-500/10 via-indigo-500/5 to-transparent',
  'from-cyan-500/10 via-teal-500/5 to-transparent',
  'from-lime-500/10 via-emerald-500/5 to-transparent',
];

function BestsellerTile({
  product,
  glow,
  duplicate = false,
}: {
  product: Product;
  glow: string;
  duplicate?: boolean;
}) {
  const initialImg = resolveImageUrl(product.image || product.images?.[0] || FALLBACK_IMAGE);
  const [imgSrc, setImgSrc] = useState(initialImg);
  const displayName = product.official_label_name || product.name;
  const discount = calculateDiscount(product.price, product.compareAtPrice);

  return (
    <Link
      href={`/products/${product.slug}`}
      tabIndex={duplicate ? -1 : undefined}
      aria-hidden={duplicate || undefined}
      className="group relative flex flex-col justify-between w-[132px] sm:w-[158px] lg:w-[178px] shrink-0 bg-[#FAF7F2] rounded-2xl p-2 sm:p-3 lg:p-3.5 border border-[#EAE3D6]/70 shadow-2xs hover:shadow-md hover:border-[#1A3826]/40 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 overflow-hidden"
    >
      {/* Subtle Ambient Color Glow Behind Image */}
      <div className={`absolute inset-0 bg-gradient-to-b ${glow} opacity-60 pointer-events-none`} />

      {/* Product Image */}
      <div className="relative aspect-square w-full rounded-xl lg:rounded-2xl overflow-hidden bg-white mb-2 z-10">
        <Image
          src={imgSrc}
          alt={duplicate ? '' : `${displayName} — Bestselling NatureMud Product`}
          fill
          unoptimized
          sizes="(max-width: 640px) 132px, (max-width: 1024px) 158px, 178px"
          onError={() => setImgSrc(FALLBACK_IMAGE)}
          className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
        />

        {/* Compact Bestseller Badge */}
        <div className="absolute top-1.5 left-1.5 inline-flex items-center gap-0.5 bg-[#1A3826]/90 text-amber-300 text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-xs">
          <Star className="w-2.5 h-2.5 fill-amber-300 text-amber-300" />
          <span>{discount ? `-${discount}%` : 'Best'}</span>
        </div>

        {/* Arrow Icon in Top Right (Matches Shop by Category) */}
        <div className="absolute top-1.5 right-1.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xs">
          <ArrowUpRight className="w-3 h-3 text-[#1A3826]" />
        </div>
      </div>

      {/* Product Name & Price */}
      <div className="relative z-10 text-center">
        <h3 className="font-heading font-extrabold text-[11px] sm:text-xs lg:text-sm text-[#242220] leading-tight line-clamp-1 group-hover:text-[#1A3826] transition-colors">
          {displayName}
        </h3>
        <div className="mt-0.5 flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] lg:text-xs leading-tight">
          <span className="font-extrabold text-[#1A3826]">
            Rs. {Number(product.price).toLocaleString()}
          </span>
          {product.compareAtPrice && product.compareAtPrice > product.price ? (
            <span className="text-[9px] sm:text-[10px] text-[#242220]/45 line-through">
              Rs. {Number(product.compareAtPrice).toLocaleString()}
            </span>
          ) : product.weight ? (
            <span className="text-[9px] sm:text-[10px] text-[#242220]/60 font-medium">
              · {product.weight}
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}

export default function BestsellingProductsMarquee({ products }: { products: Product[] }) {
  const bestsellers = useMemo(() => {
    const active = products.filter(
      (p) => p && p.isActive !== false && p.isPublished !== false && p.slug
    );
    const tagged = active.filter(
      (p) => Boolean(p.isBestSeller) || (Array.isArray(p.badges) && p.badges.includes('bestseller'))
    );
    const pool = tagged.length > 0 ? tagged : active.slice(0, 12);
    const spotlight = ['roasted-makhana-powder-200gm', 'nuts-and-seeds-powder'];
    return [...pool].sort((a, b) => {
      const aIdx = spotlight.indexOf(a.slug);
      const bIdx = spotlight.indexOf(b.slug);
      if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
      if (aIdx !== -1) return -1;
      if (bIdx !== -1) return 1;
      return 0;
    });
  }, [products]);

  if (bestsellers.length === 0) return null;

  const durationSeconds = Math.max(36, bestsellers.length * 2.6);

  return (
    <section
      aria-label="Bestselling Products"
      className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-8 lg:px-12 mt-2 sm:mt-3 lg:mt-4 pb-2"
    >
      <div className="bg-white/85 backdrop-blur-md rounded-3xl p-3.5 sm:p-5 lg:p-6 border border-[#EAE3D6] shadow-sm overflow-hidden">
        {/* Header Row — matches Shop by Category */}
        <div className="flex items-end justify-between mb-3.5 px-1">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] lg:text-xs font-bold uppercase tracking-[0.18em] text-[#7A5230]">
              <Flame className="w-3.5 h-3.5 text-[#1A3826]" />
              <span>Customer Favorites</span>
            </div>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-heading font-extrabold text-[#242220] tracking-tight mt-0.5">
              Bestselling Products
            </h2>
          </div>

          <Link
            href="/products?sort=popular"
            className="group inline-flex items-center gap-1 text-xs lg:text-sm font-bold text-[#1A3826] hover:text-primary transition-colors py-1 pl-2 shrink-0"
          >
            <span>View All ({bestsellers.length})</span>
            <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Auto-Scrolling Seamless Marquee Track (pauses on hover, active press, or keyboard focus) */}
        <div className="relative overflow-hidden -mx-1 px-1 py-1">
          {/* Soft Edge Fade Masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-4 sm:w-8 bg-gradient-to-r from-white/95 to-transparent z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-4 sm:w-8 bg-gradient-to-l from-white/95 to-transparent z-20" />

          <div
            className="marquee-left-track gap-2 sm:gap-3 lg:gap-4 pr-2 sm:pr-3 lg:pr-4 motion-reduce:animate-none focus-within:[animation-play-state:paused] active:[animation-play-state:paused]"
            style={{ animationDuration: `${durationSeconds}s` }}
          >
            {bestsellers.map((product, idx) => (
              <BestsellerTile
                key={`bs-a-${product.id || product.slug}`}
                product={product}
                glow={CARD_GLOWS[idx % CARD_GLOWS.length]}
              />
            ))}
            {bestsellers.map((product, idx) => (
              <BestsellerTile
                key={`bs-b-${product.id || product.slug}`}
                product={product}
                glow={CARD_GLOWS[idx % CARD_GLOWS.length]}
                duplicate
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
