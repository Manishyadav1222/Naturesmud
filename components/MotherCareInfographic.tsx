'use client';

import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  HeartPulse,
  Baby,
  Milk,
  Utensils,
  ShieldAlert,
  CalendarHeart,
} from 'lucide-react';

export interface InfographicStep {
  badge: string;
  badgeNp: string;
  title: string;
  titleNp: string;
  detail: string;
  detailNp: string;
  tone?: 'green' | 'gold' | 'amber' | 'rose' | 'sky';
}

export interface InfographicMetric {
  label: string;
  labelNp: string;
  value: string;
  valueNp: string;
  percent: number;
}

export interface BlogInfographicData {
  theme: 'anc' | 'labor' | 'postpartum' | 'breastfeeding' | 'newborn' | 'weaning' | 'emergency';
  eyebrow: string;
  eyebrowNp: string;
  title: string;
  titleNp: string;
  subtitle: string;
  subtitleNp: string;
  steps: InfographicStep[];
  metrics?: InfographicMetric[];
  doList?: string[];
  doListNp?: string[];
  avoidList?: string[];
  avoidListNp?: string[];
  sourceNote: string;
  sourceNoteNp: string;
}

const THEME_CONFIG: Record<
  BlogInfographicData['theme'],
  {
    border: string;
    headerBg: string;
    badgeBg: string;
    accentText: string;
    barFill: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  anc: {
    border: 'border-emerald-200',
    headerBg: 'from-[#1F401B] via-[#2D5A27] to-[#3A7233]',
    badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    accentText: 'text-[#2D5A27]',
    barFill: 'bg-gradient-to-r from-[#2D5A27] to-[#529948]',
    Icon: CalendarHeart,
  },
  labor: {
    border: 'border-violet-200',
    headerBg: 'from-violet-900 via-purple-800 to-indigo-800',
    badgeBg: 'bg-violet-50 text-violet-900 border-violet-200',
    accentText: 'text-violet-800',
    barFill: 'bg-gradient-to-r from-violet-700 to-purple-500',
    Icon: HeartPulse,
  },
  postpartum: {
    border: 'border-amber-200',
    headerBg: 'from-[#6B3F1D] via-[#8B5A2B] to-[#B07940]',
    badgeBg: 'bg-amber-50 text-amber-900 border-amber-200',
    accentText: 'text-amber-800',
    barFill: 'bg-gradient-to-r from-[#8B5A2B] to-[#C9982A]',
    Icon: Sparkles,
  },
  breastfeeding: {
    border: 'border-teal-200',
    headerBg: 'from-teal-900 via-teal-800 to-emerald-700',
    badgeBg: 'bg-teal-50 text-teal-900 border-teal-200',
    accentText: 'text-teal-800',
    barFill: 'bg-gradient-to-r from-teal-700 to-emerald-500',
    Icon: Milk,
  },
  newborn: {
    border: 'border-sky-200',
    headerBg: 'from-sky-900 via-cyan-800 to-teal-700',
    badgeBg: 'bg-sky-50 text-sky-900 border-sky-200',
    accentText: 'text-sky-800',
    barFill: 'bg-gradient-to-r from-sky-700 to-cyan-500',
    Icon: Baby,
  },
  weaning: {
    border: 'border-emerald-200',
    headerBg: 'from-[#2D5A27] via-emerald-700 to-lime-700',
    badgeBg: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    accentText: 'text-[#2D5A27]',
    barFill: 'bg-gradient-to-r from-[#2D5A27] to-[#C9982A]',
    Icon: Utensils,
  },
  emergency: {
    border: 'border-rose-200',
    headerBg: 'from-rose-900 via-red-800 to-orange-800',
    badgeBg: 'bg-rose-50 text-rose-900 border-rose-200',
    accentText: 'text-rose-800',
    barFill: 'bg-gradient-to-r from-rose-700 to-amber-500',
    Icon: ShieldAlert,
  },
};

const TONE_MAP: Record<NonNullable<InfographicStep['tone']>, string> = {
  green: 'bg-emerald-50/90 border-emerald-200 text-emerald-900',
  gold: 'bg-amber-50/90 border-amber-200 text-amber-950',
  amber: 'bg-orange-50/90 border-orange-200 text-orange-950',
  rose: 'bg-rose-50/90 border-rose-200 text-rose-950',
  sky: 'bg-sky-50/90 border-sky-200 text-sky-950',
};

interface Props {
  data: BlogInfographicData;
  lang: 'en' | 'np';
}

export default function MotherCareInfographic({ data, lang }: Props) {
  const cfg = THEME_CONFIG[data.theme] || THEME_CONFIG.anc;
  const HeaderIcon = cfg.Icon;

  const eyebrow = lang === 'np' ? data.eyebrowNp : data.eyebrow;
  const title = lang === 'np' ? data.titleNp : data.title;
  const subtitle = lang === 'np' ? data.subtitleNp : data.subtitle;
  const doList = lang === 'np' ? data.doListNp : data.doList;
  const avoidList = lang === 'np' ? data.avoidListNp : data.avoidList;
  const sourceNote = lang === 'np' ? data.sourceNoteNp : data.sourceNote;

  return (
    <section
      aria-label={title}
      className={`my-10 rounded-3xl overflow-hidden border-2 ${cfg.border} bg-[#FAF7F2] shadow-xl`}
    >
      {/* Visual Infographic Header */}
      <div className={`bg-gradient-to-r ${cfg.headerBg} text-white px-6 py-6 sm:px-8 sm:py-7 relative overflow-hidden`}>
        <div className="flex items-start justify-between gap-4 relative z-10">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[11px] font-black uppercase tracking-wider text-[#FDE68A]">
              <Sparkles className="w-3.5 h-3.5" />
              {lang === 'np' ? 'मातृ स्याहार इन्फोग्राफिक' : 'MOTHER CARE INFOGRAPHIC'} • {eyebrow}
            </span>
            <h3 className="font-heading font-black text-xl sm:text-2xl lg:text-3xl leading-tight text-white">
              {title}
            </h3>
            <p className="text-white/85 text-xs sm:text-sm max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          </div>
          <div className="hidden sm:flex w-16 h-16 rounded-2xl bg-white/15 border border-white/25 items-center justify-center shrink-0 backdrop-blur-xs">
            <HeaderIcon className="w-8 h-8 text-[#FDE68A]" />
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-8 space-y-6">
        {/* 4-Step Visual Card Timeline */}
        {data.steps && data.steps.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.steps.map((step, idx) => {
              const toneClass = TONE_MAP[step.tone || 'green'];
              const badge = lang === 'np' ? step.badgeNp : step.badge;
              const sTitle = lang === 'np' ? step.titleNp : step.title;
              const sDetail = lang === 'np' ? step.detailNp : step.detail;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border p-4 sm:p-5 bg-white shadow-xs transition-all hover:shadow-md relative overflow-hidden`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${toneClass}`}>
                      {badge}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-[#2D5A27] text-white text-xs font-black flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </span>
                  </div>
                  <h4 className="font-heading font-black text-base sm:text-lg text-gray-900 leading-snug">
                    {sTitle}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">
                    {sDetail}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Quantitative Clinical / Nutrition Bars */}
        {data.metrics && data.metrics.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 space-y-3.5 shadow-2xs">
            <div className="text-[11px] font-black uppercase tracking-wider text-gray-500">
              {lang === 'np' ? 'मुख्य स्वास्थ्य तथा पोषण सूचकहरू' : 'Key Clinical & Nutrition Benchmarks'}
            </div>
            {data.metrics.map((m, idx) => {
              const label = lang === 'np' ? m.labelNp : m.label;
              const val = lang === 'np' ? m.valueNp : m.value;
              const pct = Math.max(12, Math.min(100, m.percent || 50));
              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-gray-800 gap-2">
                    <span>{label}</span>
                    <span className={`${cfg.accentText} font-black shrink-0`}>{val}</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${cfg.barFill}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Side-by-Side Safe Practices vs Red Flags / Myths */}
        {((doList && doList.length > 0) || (avoidList && avoidList.length > 0)) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {doList && doList.length > 0 && (
              <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4 sm:p-5">
                <div className="flex items-center gap-2 text-emerald-900 font-heading font-black text-sm mb-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{lang === 'np' ? 'अवश्य गर्नुहोस् (सुरक्षित अभ्यास)' : 'Safe Best Practices (Do This)'}</span>
                </div>
                <ul className="space-y-2">
                  {doList.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-emerald-950 leading-relaxed">
                      <span className="font-black text-emerald-700 mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {avoidList && avoidList.length > 0 && (
              <div className="rounded-2xl bg-rose-50/70 border border-rose-200 p-4 sm:p-5">
                <div className="flex items-center gap-2 text-rose-900 font-heading font-black text-sm mb-3">
                  <AlertTriangle className="w-4 h-4 text-rose-700 shrink-0" />
                  <span>{lang === 'np' ? 'नगर्नुहोस् / खतराका संकेत' : 'Avoid & Watch Red Flags'}</span>
                </div>
                <ul className="space-y-2">
                  {avoidList.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-rose-950 leading-relaxed">
                      <span className="font-black text-rose-700 mt-0.5">!</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Source & Educational Attribution */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-gray-200/80 text-[11px] text-gray-500">
          <span className="font-medium">{sourceNote}</span>
          <span className="font-bold text-[#2D5A27] shrink-0">
            {lang === 'np' ? 'शैक्षिक जानकारी • चिकित्सक परामर्श अनिवार्य' : 'Educational Visual • Consult SBA/Doctor for Emergencies'}
          </span>
        </div>
      </div>
    </section>
  );
}
