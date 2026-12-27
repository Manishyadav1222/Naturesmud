'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Video,
  Search,
  Sparkles,
  ChefHat,
  ArrowRight,
  Youtube,
  Clapperboard,
  ShoppingBag,
} from 'lucide-react';
import {
  HYBRID_GENRES,
  PUMPKIN_VIDEO_ANALYSIS,
  type HybridStudioProfile,
  type RecipeGenre,
} from '@/lib/data/hybrid-recipe-data';

interface VlogsHubClientProps {
  profiles: HybridStudioProfile[];
}

export default function VlogsHubClient({ profiles }: VlogsHubClientProps) {
  const [selectedGenre, setSelectedGenre] = useState<'ALL' | RecipeGenre>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = profiles.filter((p) => {
    const matchesGenre = selectedGenre === 'ALL' || p.genre === selectedGenre;
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.productName.toLowerCase().includes(q) ||
      p.nepaliName.toLowerCase().includes(q) ||
      p.genre.toLowerCase().includes(q) ||
      p.signatureRatio.toLowerCase().includes(q) ||
      p.creatorResearchSummary.toLowerCase().includes(q);
    return matchesGenre && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B2B2B] w-full max-w-full overflow-x-hidden">
      {/* Hero Spotlight */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1A3826] via-[#234832] to-[#142D1E] text-white py-12 lg:py-16">
        <div className="container-nm px-4 max-w-6xl mx-auto">
          <nav className="text-xs sm:text-sm text-white/70 mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-[#EBC164]">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-[#EBC164] font-bold">Video Blogs &amp; Hybrid Scripts</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9982A]/20 text-[#EBC164] border border-[#C9982A]/40 text-xs font-black uppercase tracking-wider mb-4">
                <Clapperboard className="w-3.5 h-3.5" />
                <span>38 Products &middot; 8 Genres &middot; Bilingual Scripts &amp; Hybrid Recipes</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading leading-tight">
                NaturesMud Video Blogs (Vblogs) &amp; Hybrid Recipe Studio
              </h1>
              <p className="text-emerald-100/90 text-sm sm:text-base mt-3 leading-relaxed">
                Every single product reimagined across 8 kitchen &amp; lifestyle genres — featuring real preparation ratios, timed EN/नेपाली Reels &amp; YouTube shooting scripts, photo step storyboards, and customizable recipes you can adapt yourself.
              </p>

              {/* Search Input */}
              <div className="mt-6 max-w-xl relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search product, genre, or ratio (e.g. Pumpkin, Flax Egg, Shilajit, Trail Mix)..."
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white text-gray-900 placeholder-gray-400 text-sm font-medium focus:outline-none shadow-lg"
                />
                <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Analyzed YouTube Spotlight Card */}
            <div className="lg:col-span-5 bg-white/10 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-white/20 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-300">
                  <Youtube className="w-4 h-4 text-rose-300" />
                  Featured Video Analysis (@t=45)
                </span>
                <span className="text-[11px] font-bold bg-black/30 px-2.5 py-0.5 rounded-full">
                  {PUMPKIN_VIDEO_ANALYSIS.duration}
                </span>
              </div>
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/15">
                <img
                  src="/images/recipes/pumpkin-skillet-flatbread-hero.jpg"
                  alt="5-Minute Pumpkin Powder Puree & Skillet Flatbread"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-heading font-black text-lg text-white">
                  {PUMPKIN_VIDEO_ANALYSIS.videoTitle} &rarr; 5-Min Hybrid Flatbread
                </h2>
                <p className="text-xs text-emerald-100/85 mt-1 leading-relaxed">
                  Rehydrate <strong>3 tbsp Pumpkin Powder + 1 cup water</strong> into velvet puree, then customize across Homestead Cinnamon Bread, Nepali Atta Paratha, Gym Wrap, or Baby Mini-Cakes.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/recipes/5-minute-pumpkin-powder-puree-skillet-flatbread"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#C9982A] hover:brightness-110 text-[#142D1E] text-xs font-black transition-all"
                >
                  <ChefHat className="w-4 h-4" />
                  <span>Customize Flatbread Recipe</span>
                </Link>
                <Link
                  href="/blog/pumpkin-powder-video-blog-skillet-flatbread-script-recipe"
                  className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors"
                >
                  Read Vblog Script
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Genre Filter Bar */}
      <section className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-xs">
        <div className="container-nm px-4 py-3 max-w-6xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setSelectedGenre('ALL')}
            className={`px-4 py-1.5 rounded-full text-xs font-black whitespace-nowrap cursor-pointer transition-all ${
              selectedGenre === 'ALL'
                ? 'bg-[#2D5A27] text-white shadow-sm'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Genres ({profiles.length})
          </button>
          {HYBRID_GENRES.map((g) => {
            const count = profiles.filter((p) => p.genre === g.id).length;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedGenre(g.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer transition-all ${
                  selectedGenre === g.id
                    ? 'bg-[#2D5A27] text-white shadow-sm'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {g.shortLabel} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* Grid of 38 Multi-Genre Product Vblogs + Scripts */}
      <main className="container-nm px-4 py-10 sm:py-14 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs sm:text-sm font-bold text-gray-600">
            Showing <span className="text-[#2D5A27]">{filtered.length}</span> product video blogs &amp; customizable hybrid recipes
          </p>
          <Link href="/recipes" className="text-xs font-bold text-[#2D5A27] hover:underline">
            Browse All Recipes Grid &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article
              key={item.productSlug}
              className="rounded-3xl bg-white border border-gray-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-gray-100 overflow-hidden">
                  <Image
                    src={item.heroImage}
                    alt={`${item.productName} Vblog`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-[#1A3826]/90 text-amber-300 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {item.genre}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 bg-white/95 text-[#2D5A27] text-[11px] font-black px-2.5 py-0.5 rounded-lg shadow-xs">
                    Rs. {item.price} &middot; {item.weight}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <h2 className="font-heading font-black text-lg text-gray-900 leading-snug">
                    {item.productName}
                  </h2>
                  <p className="text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200/70 rounded-xl px-3 py-1.5">
                    {item.signatureRatio}
                  </p>
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                    {item.refinedVideoScript.hook0to3s.replace('[0–3s Visual Contrast Hook] ', '')}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-3 border-t border-gray-100 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href={`/blog/${item.vblogSlug}`}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#2D5A27] hover:bg-[#23471e] text-white text-xs font-bold transition-colors"
                  >
                    <Video className="w-3.5 h-3.5 text-amber-300" />
                    <span>Vblog Script</span>
                  </Link>
                  <Link
                    href={`/recipes/${item.recipeSlug}`}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Hybrid Recipe</span>
                  </Link>
                </div>
                <Link
                  href={`/products/${item.productSlug}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-800 text-xs font-bold transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#2D5A27]" />
                  <span>Shop {item.productName}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
