'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Sliders,
  Video,
  Check,
  Copy,
  Clock,
  Flame,
  Plus,
  BookOpen,
  ChefHat,
  ArrowRight,
  Youtube,
  Languages,
  Printer,
} from 'lucide-react';
import type { HybridStudioProfile, VideoSourceAnalysis } from '@/lib/data/hybrid-recipe-data';
import type { Recipe } from '@/lib/types';

interface RecipeHybridStudioProps {
  profile: HybridStudioProfile;
  recipe: Recipe & { calories?: string };
  sourceVideoAnalysis?: VideoSourceAnalysis | null;
}

const COMMON_FRACTIONS: Record<string, number> = {
  '1/4': 0.25,
  '1/3': 0.333,
  '1/2': 0.5,
  '2/3': 0.667,
  '3/4': 0.75,
};

function formatScaledNumber(val: number): string {
  const rounded = Math.round(val * 100) / 100;
  if (Math.abs(rounded - 0.25) < 0.02) return '1/4';
  if (Math.abs(rounded - 0.33) < 0.03) return '1/3';
  if (Math.abs(rounded - 0.5) < 0.02) return '1/2';
  if (Math.abs(rounded - 0.67) < 0.03) return '2/3';
  if (Math.abs(rounded - 0.75) < 0.02) return '3/4';
  if (Math.abs(rounded - 1.5) < 0.02) return '1 1/2';
  if (Math.abs(rounded - 2.5) < 0.02) return '2 1/2';
  if (Number.isInteger(rounded)) return String(rounded);
  return String(Math.round(rounded * 10) / 10);
}

function scaleIngredientLine(line: string, multiplier: number): string {
  if (multiplier === 1) return line;
  // Do not scale prices inside parentheses like (Rs. 450 / 100 GM)
  const priceSplit = line.split(/(\(Rs\.[^)]*\))/i);
  return priceSplit
    .map((segment) => {
      if (segment.startsWith('(Rs.') || segment.startsWith('(rs.')) return segment;
      return segment.replace(
        /^(\d+\/\d+|\d+(?:\.\d+)?)\s*(cup|cups|tbsp|tsp|g|gm|ml|piece|pieces|ring|rings|slice|slices|clove|cloves|strands?|drops?|pinch|servings?)\b/i,
        (_, qtyStr: string, unit: string) => {
          const base = COMMON_FRACTIONS[qtyStr] ?? parseFloat(qtyStr);
          if (Number.isNaN(base)) return `${qtyStr} ${unit}`;
          return `${formatScaledNumber(base * multiplier)} ${unit}`;
        }
      );
    })
    .join('');
}

export default function RecipeHybridStudio({
  profile,
  recipe,
  sourceVideoAnalysis,
}: RecipeHybridStudioProps) {
  const [selectedModeIdx, setSelectedModeIdx] = useState(0);
  const [batchScale, setBatchScale] = useState<1 | 2 | 4>(1);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [spicePreference, setSpicePreference] = useState<'Mild / Natural' | 'Balanced' | 'Spiced Masala' | 'Sweet Dessert'>('Balanced');
  const [customNote, setCustomNote] = useState('');
  const [scriptLang, setScriptLang] = useState<'en' | 'np'>('en');
  const [copiedKey, setCopiedKey] = useState<'recipe' | 'script' | null>(null);

  const activeMode = profile.customModes[selectedModeIdx] || profile.customModes[0];
  const scaledIngredients = useMemo(
    () => recipe.ingredients.map((item) => scaleIngredientLine(item, batchScale)),
    [recipe.ingredients, batchScale]
  );

  const toggleAddon = (addon: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addon) ? prev.filter((x) => x !== addon) : [...prev, addon]
    );
  };

  const handleCopy = (kind: 'recipe' | 'script') => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    const text =
      kind === 'recipe'
        ? [
            `${recipe.title} — Customized (${activeMode.label} | ${batchScale}x Batch)`,
            `Genre: ${activeMode.genreTag} | Profile: ${spicePreference}`,
            `Ratio: ${profile.signatureRatio}`,
            `Base Swap: ${activeMode.baseSwap}`,
            `Liquid/Heat: ${activeMode.liquidOrTemp}`,
            `Seasoning: ${activeMode.seasoningMix}`,
            selectedAddons.length > 0 ? `My Add-Ons: ${selectedAddons.join(', ')}` : '',
            customNote.trim() ? `My Kitchen Note: ${customNote.trim()}` : '',
            '',
            'Ingredients:',
            ...scaledIngredients.map((i) => `- ${i}`),
            '',
            'Steps:',
            ...profile.visualSteps.map((s) => `${s.step}. ${s.title} (${s.timing}): ${s.detail}`),
            '',
            `Source: https://naturesmud.com/recipes/${recipe.slug}`,
          ]
            .filter(Boolean)
            .join('\n')
        : scriptLang === 'en'
          ? [
              profile.refinedVideoScript.title,
              profile.refinedVideoScript.hook0to3s,
              profile.refinedVideoScript.transform3to12s,
              profile.refinedVideoScript.build12to25s,
              profile.refinedVideoScript.cta25to35s,
            ].join('\n\n')
          : profile.refinedVideoScript.nepaliVoiceover;

    navigator.clipboard.writeText(text);
    setCopiedKey(kind);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  return (
    <div className="space-y-10 mt-10">
      {/* 1. Original Video Analysis (Shown on Analyzed YouTube Inspiration Recipes) */}
      {sourceVideoAnalysis && (
        <section className="rounded-3xl bg-gradient-to-br from-[#1A3826] via-[#234832] to-[#142D1E] text-white p-6 sm:p-8 shadow-lg border border-emerald-400/20">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/15">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-rose-500/20 border border-rose-400/30">
                <Youtube className="w-5 h-5 text-rose-300" />
              </span>
              <div>
                <p className="text-[11px] font-black uppercase tracking-wider text-amber-300">
                  Video Tutorial Breakdown &rarr; Refined NaturesMud Hybrid
                </p>
                <h2 className="font-heading font-black text-lg sm:text-xl text-white">
                  {sourceVideoAnalysis.videoTitle} ({sourceVideoAnalysis.duration})
                </h2>
              </div>
            </div>
            <a
              href={sourceVideoAnalysis.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-amber-200 border border-white/20 transition-colors"
            >
              Watch Reference ({sourceVideoAnalysis.focusTimestamp.split('—')[0].trim()}) &#8599;
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            <div className="bg-black/25 rounded-2xl p-5 border border-white/10">
              <h3 className="text-xs font-black uppercase tracking-wider text-emerald-300 mb-3">
                What Was Analyzed From The Video
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                {sourceVideoAnalysis.keyFindings.map((finding, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-300 font-black mt-0.5">{idx + 1}.</span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/10 rounded-2xl p-5 border border-amber-300/25">
              <h3 className="text-xs font-black uppercase tracking-wider text-amber-300 mb-3">
                How We Refined It For Your NaturesMud Kitchen
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white leading-relaxed">
                {sourceVideoAnalysis.naturesMudRefinements.map((refinement, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                    <span>{refinement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 2. Golden Formula Bar + Engaging 4-Step Visual Storyboard */}
      <section className="rounded-3xl bg-[#FFFDF9] border border-amber-900/15 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-amber-900/10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#2D5A27] bg-[#2D5A27]/10 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-[#C9982A]" />
              {profile.genre} &middot; Hybrid Kitchen Method
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-gray-900 mt-2">
              Visual Step-by-Step Photo Guide
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
              {profile.creatorResearchSummary}
            </p>
          </div>
          <div className="bg-amber-50 border border-amber-300/70 rounded-2xl px-4 py-3 shrink-0 max-w-sm">
            <p className="text-[10px] font-black uppercase tracking-wider text-amber-900">
              Signature Ratio Formula
            </p>
            <p className="text-xs sm:text-sm font-bold text-gray-900 mt-0.5">
              {profile.signatureRatio}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">
          {profile.visualSteps.map((step) => (
            <div
              key={step.step}
              className="rounded-2xl overflow-hidden bg-white border border-gray-200/80 shadow-xs hover:shadow-md transition-all flex flex-col"
            >
              <div className="relative aspect-[16/9] bg-gray-100 overflow-hidden">
                <img
                  src={step.image}
                  alt={`Step ${step.step}: ${step.title}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 bg-[#1A3826]/90 text-white text-xs font-black px-3 py-1 rounded-full shadow-sm">
                  Step {step.step} &middot; {step.timing}
                </span>
                <span className="absolute bottom-2.5 right-2.5 bg-white/95 backdrop-blur-xs text-[#2D5A27] text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-xs">
                  Cue: {step.cue}
                </span>
              </div>
              <div className="p-4 flex-1">
                <h3 className="font-heading font-black text-base text-gray-900">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Self-Service Hybrid Recipe Customizer ("Customize It Yourself") */}
      <section className="rounded-3xl bg-[#FAF7F0] border-2 border-[#2D5A27]/20 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-gray-200">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-amber-900 bg-amber-100 px-3 py-1 rounded-full">
              <Sliders className="w-3.5 h-3.5 text-amber-700" />
              Interactive Hybrid Studio
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-gray-900 mt-2">
              Customize This Recipe Yourself
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Switch culinary genres, scale batch quantities ({recipe.servings * batchScale} servings), toggle flavor add-ons, and copy your personalized recipe card.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="text-xs font-bold text-gray-600 mr-1">Scale Batch:</span>
            {([1, 2, 4] as const).map((mult) => (
              <button
                key={mult}
                type="button"
                onClick={() => setBatchScale(mult)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  batchScale === mult
                    ? 'bg-[#2D5A27] text-white shadow-sm'
                    : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {mult}x ({recipe.servings * mult} serv)
              </button>
            ))}
          </div>
        </div>

        {/* Genre Mode Tabs */}
        <div className="mt-6">
          <p className="text-xs font-black uppercase tracking-wider text-gray-500 mb-3">
            1. Choose Your Style / Genre Mode
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {profile.customModes.map((mode, idx) => {
              const isSelected = idx === selectedModeIdx;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    setSelectedModeIdx(idx);
                    setSelectedAddons([]);
                  }}
                  className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white border-[#2D5A27] shadow-md ring-2 ring-[#2D5A27]/15'
                      : 'bg-white/70 border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#2D5A27] bg-[#2D5A27]/10 px-2 py-0.5 rounded-full">
                    {mode.genreTag}
                  </span>
                  <p className="font-heading font-bold text-sm text-gray-900 mt-2">
                    {mode.label}
                  </p>
                  <p className="text-[11px] text-gray-500 mt-1 line-clamp-2">{mode.bestFor}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Custom Blueprint Output */}
        <div className="mt-6 bg-white rounded-2xl p-5 sm:p-6 border border-gray-200 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-[#C9982A]">
                Active Hybrid Formula &middot; {activeMode.genreTag}
              </span>
              <h3 className="font-heading font-black text-lg sm:text-xl text-gray-900">
                {activeMode.label}
              </h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl">
              <Flame className="w-4 h-4 text-emerald-700" />
              <span>{activeMode.caloriesDelta}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-amber-900/10">
              <p className="text-[10px] font-black uppercase text-gray-500 mb-1">Base / Flour Swap</p>
              <p className="font-semibold text-gray-900">{activeMode.baseSwap}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-amber-900/10">
              <p className="text-[10px] font-black uppercase text-gray-500 mb-1">Liquid & Heat Method</p>
              <p className="font-semibold text-gray-900">{activeMode.liquidOrTemp}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FAF7F2] border border-amber-900/10">
              <p className="text-[10px] font-black uppercase text-gray-500 mb-1">Seasoning Blend ({spicePreference})</p>
              <p className="font-semibold text-gray-900">{activeMode.seasoningMix}</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs sm:text-sm text-emerald-950 flex items-start gap-2.5">
            <ChefHat className="w-4 h-4 text-[#2D5A27] shrink-0 mt-0.5" />
            <div>
              <strong>Chef Customization Tip:</strong> {activeMode.chefAdjustment}
            </div>
          </div>

          {/* Interactive Spice Preference & Add-ons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-gray-500 mb-2">
                2. Taste & Sweetness Preference
              </p>
              <div className="flex flex-wrap gap-2">
                {(['Mild / Natural', 'Balanced', 'Spiced Masala', 'Sweet Dessert'] as const).map((pref) => (
                  <button
                    key={pref}
                    type="button"
                    onClick={() => setSpicePreference(pref)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      spicePreference === pref
                        ? 'bg-[#C9982A] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {pref}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-black uppercase tracking-wider text-gray-500 mb-2">
                3. Toggle Pantry Boost Add-Ons
              </p>
              <div className="flex flex-wrap gap-2">
                {activeMode.addonSuggestions.map((addon) => {
                  const active = selectedAddons.includes(addon);
                  return (
                    <button
                      key={addon}
                      type="button"
                      onClick={() => toggleAddon(addon)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#2D5A27] text-white border-[#2D5A27]'
                          : 'bg-white text-gray-700 border-gray-200 hover:border-[#2D5A27]'
                      }`}
                    >
                      {active ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>{addon}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Scaled Ingredients Preview + Personal Note */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-gray-100">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-gray-500 mb-2">
                Scaled Shopping / Kitchen Measure ({batchScale}x)
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-gray-800">
                {scaledIngredients.map((line, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#2D5A27] font-black">&bull;</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-3">
              <div>
                <label
                  htmlFor="custom-recipe-note"
                  className="block text-xs font-black uppercase tracking-wider text-gray-500 mb-2"
                >
                  4. Add Your Personal Kitchen Twist / Substitution Note
                </label>
                <textarea
                  id="custom-recipe-note"
                  rows={3}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="e.g., Using Nepali chakki atta + extra ginger + unsalted for toddler..."
                  className="w-full rounded-xl border border-gray-300 px-3.5 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-[#2D5A27]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy('recipe')}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2D5A27] hover:bg-[#23471e] text-white text-xs font-black transition-all cursor-pointer"
                >
                  {copiedKey === 'recipe' ? <Check className="w-4 h-4 text-amber-300" /> : <Copy className="w-4 h-4 text-amber-300" />}
                  <span>{copiedKey === 'recipe' ? 'Custom Recipe Copied!' : 'Copy My Customized Recipe'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-gray-300 hover:bg-gray-50 text-xs font-bold text-gray-800 cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-[#2D5A27]" />
                  <span>Print</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Refined Creator Video Script + Cross-Link to Full Vblog Episode */}
      <section className="rounded-3xl bg-white border border-gray-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-gray-100">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-purple-900 bg-purple-50 px-3 py-1 rounded-full">
              <Video className="w-3.5 h-3.5 text-purple-700" />
              Refined Creator Reel &amp; YouTube Script
            </span>
            <h2 className="font-heading font-black text-xl sm:text-2xl text-gray-900 mt-2">
              {profile.refinedVideoScript.title}
            </h2>
            <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#2D5A27]" />
              <span>{profile.refinedVideoScript.duration} &middot; {profile.refinedVideoScript.tone}</span>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setScriptLang((l) => (l === 'en' ? 'np' : 'en'))}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-800 cursor-pointer"
            >
              <Languages className="w-4 h-4 text-[#2D5A27]" />
              <span>{scriptLang === 'en' ? 'Switch to नेपाली Script' : 'Switch to English Script'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleCopy('script')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2D5A27] hover:bg-[#23471e] text-white text-xs font-bold cursor-pointer"
            >
              {copiedKey === 'script' ? <Check className="w-4 h-4 text-amber-300" /> : <Copy className="w-4 h-4 text-amber-300" />}
              <span>{copiedKey === 'script' ? 'Copied!' : 'Copy Script'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <div className="space-y-3">
            {scriptLang === 'en' ? (
              <>
                {[
                  profile.refinedVideoScript.hook0to3s,
                  profile.refinedVideoScript.transform3to12s,
                  profile.refinedVideoScript.build12to25s,
                  profile.refinedVideoScript.cta25to35s,
                ].map((beat, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-amber-900/10 text-xs sm:text-sm text-gray-800 leading-relaxed">
                    {beat}
                  </div>
                ))}
              </>
            ) : (
              <div lang="ne" className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-sm text-gray-800 whitespace-pre-line leading-relaxed">
                {profile.refinedVideoScript.nepaliVoiceover}
              </div>
            )}
          </div>

          <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200 flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-xs font-black uppercase tracking-wider text-gray-600 mb-3">
                Visual Camera Shot List (For Creators &amp; Home Kitchen Vlogs)
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
                {profile.refinedVideoScript.visualShotList.map((shot, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-5 h-5 rounded-full bg-[#2D5A27] text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{shot}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
              <Link
                href={`/blog/${profile.vblogSlug}`}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-black transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Read Full Video Blog (Vblog)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/vlogs"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-gray-300 hover:bg-gray-100 text-xs font-bold text-gray-800"
              >
                <span>All 38 SKU Vblogs</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
