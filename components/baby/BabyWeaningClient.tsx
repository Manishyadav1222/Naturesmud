'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Baby,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Heart,
  ArrowRight,
  Clock,
  Utensils,
  Search,
  ChevronDown,
  ChevronUp,
  Info,
  BookOpen,
  Filter,
  Check,
  Calendar,
  Flame,
  Apple
} from 'lucide-react';
import { BabyProductGuide } from '@/lib/data/baby-feeding-guide';

interface Props {
  products: BabyProductGuide[];
}

const STAGES = [
  'All 37 Baby-Safe Foods',
  'Stage 1 (6M+ First Solids)',
  'Stage 2 (8M+ Flavors & Fats)',
  'Stage 3 (10M+ Milled Nuts & Grains)',
  'Stage 4 (12M+ Toddler & Family)'
] as const;

export default function BabyWeaningClient({ products }: Props) {
  const [selectedStage, setSelectedStage] = useState<string>('All 37 Baby-Safe Foods');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRecipeSlug, setExpandedRecipeSlug] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesStage =
        selectedStage === 'All 37 Baby-Safe Foods' || p.stage === selectedStage;
      const matchesSearch =
        searchQuery === '' ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.nepaliName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.recipeTitle.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStage && matchesSearch;
    });
  }, [products, selectedStage, searchQuery]);

  const toggleRecipe = (slug: string) => {
    setExpandedRecipeSlug(expandedRecipeSlug === slug ? null : slug);
  };

  return (
    <div className="space-y-16">
      {/* Search & Filter Bar */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EAE3D6] shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#F0EAE1]">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#7A5230]">
              Pediatric Filter
            </span>
            <h2 className="text-2xl font-heading font-bold text-[#1A3826] mt-1">
              Browse NatureMud 37 Baby-Safe Whole Foods
            </h2>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search banana, makhana, kheer..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#FAF8F5] border border-[#E0D8CB] text-xs focus:outline-none focus:ring-2 focus:ring-[#1A3826] text-[#2B2B2B]"
            />
          </div>
        </div>

        {/* Stage Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-6">
          {STAGES.map((stg) => (
            <button
              key={stg}
              onClick={() => setSelectedStage(stg)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedStage === stg
                  ? 'bg-[#1A3826] text-white shadow-sm'
                  : 'bg-[#FAF8F5] text-stone-600 hover:bg-[#F2ECE1] border border-[#EAE3D6]'
              }`}
            >
              {stg}
            </button>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section>
        <div className="flex items-baseline justify-between mb-8">
          <p className="text-xs uppercase font-bold text-stone-500 tracking-wider">
            Showing {filteredProducts.length} of {products.length} Baby-Safe Products &amp; Recipes
          </p>
          <span className="text-xs text-[#7A5230] font-semibold">
            100% Single-Ingredient Purity · Glass Jar Sealed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((prod) => {
            const isRecipeOpen = expandedRecipeSlug === prod.slug;
            const isMaternal = false;
            const isToddler = prod.stage === 'Stage 4 (12M+ Toddler & Family)';

            return (
              <div
                key={prod.slug}
                className="rounded-3xl bg-white border border-[#EAE3D6] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden"
              >
                {/* Product Card Top */}
                <div className="relative aspect-4/3 bg-[#FAF7F2] p-6 flex items-center justify-center">
                  <Image
                    src={prod.image}
                    alt={prod.name}
                    fill
                    unoptimized
                    className="object-contain p-4"
                  />
                  <span
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-2xs ${
                      isMaternal
                        ? 'bg-purple-100 text-purple-900 border border-purple-200'
                        : isToddler
                        ? 'bg-blue-100 text-blue-900 border border-blue-200'
                        : 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                    }`}
                  >
                    {prod.ageGroup}
                  </span>
                  <span className="absolute bottom-4 right-4 px-2.5 py-1 rounded-full bg-white/95 text-[11px] font-bold text-[#7A5230] border border-[#EAE3D6]">
                    {prod.weight} · Rs. {prod.price}
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-heading font-bold text-lg text-[#1A3826] leading-snug">
                        {prod.name}
                      </h3>
                    </div>
                    <p className="text-xs text-[#7A5230] font-semibold mt-0.5">
                      {prod.nepaliName} · {prod.category}
                    </p>

                    <div className="mt-3">
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#F2EDE4] text-[#1A3826] text-[10px] font-bold uppercase tracking-wider mb-2">
                        {prod.badge}
                      </span>
                      <p className="text-xs text-stone-600 leading-relaxed">
                        {prod.benefitsForBaby}
                      </p>
                    </div>

                    {/* How to feed block */}
                    <div className="mt-4 p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D6] space-y-2 text-xs">
                      <div>
                        <strong className="text-[#1A3826] font-semibold block text-[11px]">
                          🥣 How to Feed:
                        </strong>
                        <p className="text-stone-700 text-[11px] leading-relaxed mt-0.5">
                          {prod.howToFeed}
                        </p>
                      </div>

                      <div className="pt-1.5 border-t border-[#EAE3D6]">
                        <strong className="text-amber-800 font-semibold block text-[11px] flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 text-amber-600" />
                          <span>Pediatric Safety Note:</span>
                        </strong>
                        <p className="text-amber-900 text-[11px] leading-relaxed mt-0.5">
                          {prod.pediatricSafety}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Recipe Toggle & Buy Buttons */}
                  <div className="pt-2 space-y-2.5">
                    <button
                      onClick={() => toggleRecipe(prod.slug)}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#F0EAE1] hover:bg-[#E5DDD2] text-[#1A3826] font-bold text-xs flex items-center justify-between transition-colors"
                    >
                      <span className="flex items-center gap-1.5">
                        <Utensils className="w-3.5 h-3.5 text-[#7A5230]" />
                        <span>Baby Recipe: {prod.recipeTitle}</span>
                      </span>
                      {isRecipeOpen ? (
                        <ChevronUp className="w-4 h-4 text-stone-600" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-stone-600" />
                      )}
                    </button>

                    {/* Collapsible Recipe Drawer */}
                    {isRecipeOpen && (
                      <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#D9CDB8] text-xs space-y-3 animate-fadeIn">
                        <div className="flex items-center justify-between pb-2 border-b border-[#EAE3D6]">
                          <span className="font-bold text-[#1A3826]">
                            {prod.recipeTitle}
                          </span>
                          <span className="flex items-center gap-1 text-[11px] text-stone-500 font-medium">
                            <Clock className="w-3 h-3 text-stone-400" />
                            <span>{prod.recipePrepTime}</span>
                          </span>
                        </div>

                        <div>
                          <strong className="text-[11px] text-[#7A5230] uppercase font-bold tracking-wider block mb-1">
                            Ingredients:
                          </strong>
                          <ul className="list-disc list-inside space-y-0.5 text-stone-700 text-[11px]">
                            {prod.recipeIngredients.map((ing, i) => (
                              <li key={i}>{ing}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <strong className="text-[11px] text-[#7A5230] uppercase font-bold tracking-wider block mb-1">
                            Step-by-Step Method:
                          </strong>
                          <ol className="list-decimal list-inside space-y-1 text-stone-700 text-[11px]">
                            {prod.recipeInstructions.map((inst, i) => (
                              <li key={i} className="leading-relaxed">
                                {inst}
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>
                    )}

                    <Link
                      href={`/products/${prod.slug}`}
                      className="w-full py-3 rounded-full bg-[#1A3826] hover:bg-[#254d35] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition-all"
                    >
                      <span>Buy 100% Pure {prod.name.replace("Nature's Mud ", "")}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
