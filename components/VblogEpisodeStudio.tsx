'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Video,
  Sparkles,
  Copy,
  Check,
  Languages,
  ChefHat,
  ArrowRight,
  Youtube,
  Clapperboard,
} from 'lucide-react';
import type { HybridStudioProfile, VideoSourceAnalysis } from '@/lib/data/hybrid-recipe-data';

interface VblogEpisodeStudioProps {
  profile: HybridStudioProfile;
  videoAnalysis?: VideoSourceAnalysis | null;
}

export default function VblogEpisodeStudio({ profile, videoAnalysis }: VblogEpisodeStudioProps) {
  const [scriptLang, setScriptLang] = useState<'en' | 'np'>('en');
  const [copied, setCopied] = useState(false);

  const handleCopyScript = () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    const text =
      scriptLang === 'en'
        ? [
            profile.refinedVideoScript.title,
            profile.refinedVideoScript.hook0to3s,
            profile.refinedVideoScript.transform3to12s,
            profile.refinedVideoScript.build12to25s,
            profile.refinedVideoScript.cta25to35s,
            '',
            'Shot List:',
            ...profile.refinedVideoScript.visualShotList,
          ].join('\n\n')
        : profile.refinedVideoScript.nepaliVoiceover;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="my-10 rounded-3xl bg-gradient-to-br from-[#FAF7F2] via-white to-amber-50/40 border-2 border-[#C9982A]/35 p-6 sm:p-8 shadow-md space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-900/10 pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider bg-[#1A3826] text-amber-300 px-3 py-1 rounded-full">
              <Video className="w-3.5 h-3.5" />
              Vblog Studio &middot; {profile.genre}
            </span>
            <span className="text-xs font-bold text-[#2D5A27] bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
              {profile.productName} ({profile.weight} &middot; Rs. {profile.price})
            </span>
          </div>
          <h3 className="font-heading font-black text-xl sm:text-2xl text-gray-900 mt-2">
            Refined Creator Script, Photo Storyboard &amp; Hybrid Recipe Link
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Signature Kitchen Formula: <strong className="text-gray-900">{profile.signatureRatio}</strong>
          </p>
        </div>

        <Link
          href={`/recipes/${profile.recipeSlug}`}
          className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#2D5A27] hover:bg-[#23471e] text-white text-xs sm:text-sm font-black shadow-md transition-all"
        >
          <ChefHat className="w-4 h-4 text-amber-300" />
          <span>Customize Hybrid Recipe</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Optional YouTube Analysis Strip */}
      {videoAnalysis && (
        <div className="rounded-2xl bg-[#1A3826] text-white p-4 sm:p-5 border border-emerald-400/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Youtube className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <p className="font-black text-amber-300">
                Analyzed Video Reference: {videoAnalysis.videoTitle} ({videoAnalysis.duration})
              </p>
              <p className="text-emerald-100/90 mt-1 leading-relaxed">
                {videoAnalysis.naturesMudRefinements[0]}
              </p>
            </div>
          </div>
          <a
            href={videoAnalysis.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold text-amber-200 text-center"
          >
            Source @ t=45 &#8599;
          </a>
        </div>
      )}

      {/* 4-Panel Engaging Picture Storyboard */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {profile.visualSteps.map((step) => (
          <div key={step.step} className="rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-2xs">
            <div className="relative aspect-[16/10] bg-gray-100">
              <img
                src={step.image}
                alt={step.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <span className="absolute top-2 left-2 bg-black/75 text-white text-[10px] font-black px-2 py-0.5 rounded-full">
                {step.step}. {step.timing}
              </span>
            </div>
            <div className="p-2.5">
              <p className="font-heading font-bold text-xs text-gray-900 line-clamp-1">{step.title}</p>
              <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1">{step.cue}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Script Box with EN/NP Switcher */}
      <div className="rounded-2xl bg-white border border-gray-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Clapperboard className="w-4 h-4 text-[#2D5A27]" />
            <span className="text-xs sm:text-sm font-black text-gray-900">
              Timed Reel / Vblog Voiceover Script ({profile.refinedVideoScript.duration})
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setScriptLang((l) => (l === 'en' ? 'np' : 'en'))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-800 cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-[#2D5A27]" />
              <span>{scriptLang === 'en' ? 'नेपाली Script' : 'English Script'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopyScript}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2D5A27] text-white text-xs font-bold cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-amber-300" /> : <Copy className="w-3.5 h-3.5 text-amber-300" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {scriptLang === 'en' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-gray-700">
            {[
              profile.refinedVideoScript.hook0to3s,
              profile.refinedVideoScript.transform3to12s,
              profile.refinedVideoScript.build12to25s,
              profile.refinedVideoScript.cta25to35s,
            ].map((beat, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-[#FAF7F2] border border-amber-900/10 leading-relaxed">
                {beat}
              </div>
            ))}
          </div>
        ) : (
          <div lang="ne" className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs sm:text-sm text-gray-800 whitespace-pre-line leading-relaxed">
            {profile.refinedVideoScript.nepaliVoiceover}
          </div>
        )}

        {/* Genre Customizations Preview Pills */}
        <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-gray-500 inline-flex items-center gap-1 mr-1">
              <Sparkles className="w-3.5 h-3.5 text-[#C9982A]" />
              Hybrid Customizer Modes:
            </span>
            {profile.customModes.map((m) => (
              <Link
                key={m.id}
                href={`/recipes/${profile.recipeSlug}`}
                className="text-[11px] font-bold text-[#2D5A27] bg-[#2D5A27]/10 hover:bg-[#2D5A27]/20 px-2.5 py-1 rounded-full transition-colors"
              >
                {m.label}
              </Link>
            ))}
          </div>
          <Link href="/vlogs" className="text-xs font-bold text-[#2D5A27] hover:underline">
            Explore All 38 Genre Vblogs &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
