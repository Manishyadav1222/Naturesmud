'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import {
  Store,
  Download,
  Copy,
  Check,
  Search,
  ExternalLink,
  TrendingUp,
  Package,
  ShieldCheck,
  Sparkles,
  Camera,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Baby,
  Truck,
  CheckCircle2,
  Tags,
} from 'lucide-react';
import {
  DARAZ_STORE_CONFIG,
  getDarazAllListings,
  type DarazFullSkuListing,
} from '@/lib/data/daraz-catalog';
import { toast } from 'sonner';

type TabKey = 'catalog' | 'process' | 'seo';

export default function AdminDarazHubPage() {
  const allListings = useMemo(() => getDarazAllListings(), []);
  const [activeTab, setActiveTab] = useState<TabKey>('catalog');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [expandedSlug, setExpandedSlug] = useState<string | null>('dried-prunes');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return allListings.filter((item) => {
      const matchesSearch =
        !search.trim() ||
        item.officialLabelName.toLowerCase().includes(search.toLowerCase()) ||
        item.darazTitle.toLowerCase().includes(search.toLowerCase()) ||
        item.sellerSku.toLowerCase().includes(search.toLowerCase()) ||
        item.nepaliNameRoman.toLowerCase().includes(search.toLowerCase()) ||
        item.nepaliNameDevanagari.includes(search);

      const matchesCat =
        categoryFilter === 'all' ||
        (categoryFilter === 'baby' && item.isBabyWeaning) ||
        (categoryFilter === 'powders' && item.darazCategoryPath.includes('Powders')) ||
        (categoryFilter === 'dried-fruits' && item.darazCategoryPath.includes('Dried Fruits')) ||
        (categoryFilter === 'nuts-seeds' && item.darazCategoryPath.includes('Nuts & Seeds')) ||
        (categoryFilter === 'oils-salts' &&
          (item.darazCategoryPath.includes('Cooking Oils') ||
            item.darazCategoryPath.includes('Salt') ||
            item.darazCategoryPath.includes('Supplements')));

      return matchesSearch && matchesCat;
    });
  }, [allListings, search, categoryFilter]);

  const handleCopy = async (text: string, key: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(`Copied ${label} to clipboard`);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      toast.error('Copy failed — please copy manually');
    }
  };

  const avgNetMargin = useMemo(() => {
    if (allListings.length === 0) return 0;
    const sum = allListings.reduce((acc, i) => acc + i.financialBreakdown.estimatedNetMarginPercent, 0);
    return Math.round(sum / allListings.length);
  }, [allListings]);

  const renderCopyButton = (text: string, key: string, label: string, compact = false) => {
    const isCopied = copiedKey === key;
    return (
      <button
        type="button"
        onClick={() => handleCopy(text, key, label)}
        className={`inline-flex items-center gap-1.5 rounded-lg border font-semibold transition-all cursor-pointer ${
          compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs'
        } ${
          isCopied
            ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300'
        }`}
      >
        {isCopied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
        <span>{isCopied ? 'Copied' : label}</span>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-orange-50 text-orange-600 border border-orange-200">
              <Store className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Daraz Nepal (daraz.com.np) Seller &amp; SEO Hub
              </h1>
              <p className="text-sm text-slate-500 mt-0.5">
                Connected Seller ID: <strong>{DARAZ_STORE_CONFIG.sellerId}</strong> · Short Code:{' '}
                <strong>{DARAZ_STORE_CONFIG.shortCode}</strong> · Pricing: <strong>+20% vs Website</strong> · Clean Search-First Titles
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="/api/merchant-feed?format=daraz_all_csv"
            download="naturesmud-daraz-all-34-sku-listings.csv"
            className="inline-flex items-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 text-xs font-bold shadow-sm transition-colors"
          >
            <Download className="h-4 w-4" />
            <span>Download All {allListings.length}-SKU Bulk CSV</span>
          </a>
          <a
            href={DARAZ_STORE_CONFIG.storeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-slate-50 text-orange-700 border border-orange-200 px-3.5 py-2 text-xs font-bold shadow-2xs transition-colors"
          >
            <Store className="h-3.5 w-3.5" />
            <span>View Daraz Store</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="https://sellercenter.daraz.com.np"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 text-xs font-semibold transition-colors"
          >
            <span>Open Daraz Seller Center</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Connected Store & Upload Readiness Banner */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-950 space-y-1">
          <p className="font-bold">
            Seller ID {DARAZ_STORE_CONFIG.sellerId} (Short Code: {DARAZ_STORE_CONFIG.shortCode}) · Ready for Daraz Seller Center Upload
          </p>
          <p className="leading-relaxed text-amber-900">
            All <strong>{allListings.length} SKUs</strong> use search-first SEO titles (starting directly with <em>Dried Prunes</em>, <em>Amla Powder</em>, <em>Dried Blueberries</em>, <em>Raw Almonds</em>—no brand/filler prefix) and <strong>+20% Daraz pricing</strong> above website prices to protect your net margins. Log into <strong>sellercenter.daraz.com.np</strong> in Chrome (with <code className="bg-white/70 px-1 rounded">chrome://inspect/#remote-debugging</code> enabled) or download the bulk CSV above to publish live.
          </p>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Daraz Ready SKUs</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{allListings.length} / {allListings.length}</p>
          <p className="text-xs text-emerald-700 font-medium mt-1">Includes Prunes &amp; Amla Powder</p>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Estimated Avg Net Payout</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{avgNetMargin}%</p>
          <p className="text-xs text-slate-500 mt-1">After 9% Comm + 13% VAT + 1.5% Fee + Box</p>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Dispatch Model</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">FBM / FBD</p>
          <p className="text-xs text-slate-500 mt-1">Sitapaila, Nagarjun-4 → Kalanki Hub</p>
        </div>
        <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Daraz Content Score</p>
          <p className="text-2xl font-extrabold text-emerald-700 mt-1">95% Ready</p>
          <p className="text-xs text-slate-500 mt-1">Trilingual SEO + 6 Bullets + HTML</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('catalog')}
          className={`px-4 py-2 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
            activeTab === 'catalog' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          1. All {allListings.length} SKU Copy-Paste &amp; Payouts
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('process')}
          className={`px-4 py-2 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
            activeTab === 'process' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          2. Daraz Nepal Listing Process (Step-by-Step)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('seo')}
          className={`px-4 py-2 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
            activeTab === 'seo' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          3. Daraz SEO &amp; #1 Ranking Strategy
        </button>
      </div>

      {/* TAB 1: CATALOG */}
      {activeTab === 'catalog' && (
        <div className="space-y-4">
          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center bg-white p-4 rounded-2xl border border-slate-200">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search SKU, product name, Amala, Prunes, Nepali..."
                className="w-full pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { key: 'all', label: `All (${allListings.length})` },
                { key: 'baby', label: 'Baby Weaning' },
                { key: 'powders', label: 'Powders' },
                { key: 'dried-fruits', label: 'Dried Fruits' },
                { key: 'nuts-seeds', label: 'Nuts & Seeds' },
                { key: 'oils-salts', label: 'Oils, Salts & Shilajit' },
              ].map((btn) => (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setCategoryFilter(btn.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    categoryFilter === btn.key
                      ? 'bg-orange-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product Accordion Cards */}
          <div className="space-y-3">
            {filtered.map((item: DarazFullSkuListing) => {
              const isExpanded = expandedSlug === item.slug;
              const fin = item.financialBreakdown;
              const keywordsText = item.searchKeywords.join(', ');
              const highlightsText = item.shortHighlights.map((h) => `• ${h}`).join('\n');

              return (
                <div
                  key={item.sellerSku}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs transition-shadow hover:shadow-sm"
                >
                  {/* Row Summary */}
                  <div
                    onClick={() => setExpandedSlug(isExpanded ? null : item.slug)}
                    className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/70"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="relative h-14 w-14 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                        <Image
                          src={item.primaryImageUrl.replace('https://naturesmud.com', '')}
                          alt={item.officialLabelName}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                            #{item.skuIndex} · {item.sellerSku}
                          </span>
                          {(item.slug === 'dried-prunes' || item.slug === 'amla-powder') && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200">
                              NEW SKU
                            </span>
                          )}
                          {item.isBabyWeaning && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                              <Baby className="h-3 w-3" /> Baby Friendly
                            </span>
                          )}
                          <span className="text-[11px] text-slate-500">{item.netWeight} · {item.packingType}</span>
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 mt-1 truncate">
                          {item.darazTitle}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">
                          Category: {item.darazCategoryPath}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between lg:justify-end gap-5 shrink-0 border-t lg:border-t-0 pt-3 lg:pt-0">
                      <div className="text-left lg:text-right">
                        <p className="text-xs text-slate-500">
                          Web Rs. {fin.websitePriceNpr.toLocaleString()} &rarr; Daraz (+20%) / Payout
                        </p>
                        <p className="text-sm font-extrabold text-slate-900">
                          Rs. {fin.retailPriceNpr.toLocaleString()}{' '}
                          <span className="text-emerald-700 font-bold">→ Rs. {fin.netEstimatedPayoutNpr.toLocaleString()}</span>{' '}
                          <span className="text-xs font-semibold text-slate-500">({fin.estimatedNetMarginPercent}%)</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                        {renderCopyButton(item.darazTitle, `title-${item.slug}`, 'Copy Title', true)}
                        <button
                          type="button"
                          onClick={() => setExpandedSlug(isExpanded ? null : item.slug)}
                          className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                          aria-label="Toggle SKU Details"
                        >
                          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Seller Center Copy-Paste Workbench */}
                  {isExpanded && (
                    <div className="border-t border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-5">
                      {/* Title & Category */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-700">
                              Daraz Product Name ({item.darazTitle.length}/255 chars)
                            </span>
                            {renderCopyButton(item.darazTitle, `exp-title-${item.slug}`, 'Copy Title', true)}
                          </div>
                          <p className="text-xs text-slate-800 bg-slate-50 p-2.5 rounded-lg border border-slate-100 font-medium">
                            {item.darazTitle}
                          </p>
                        </div>

                        <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-700">
                              Exact Daraz Category Path &amp; Parcel Specs
                            </span>
                            {renderCopyButton(item.darazCategoryPath, `cat-${item.slug}`, 'Copy Category', true)}
                          </div>
                          <p className="text-xs text-slate-800 font-medium">{item.darazCategoryPath}</p>
                          <div className="flex flex-wrap gap-3 text-[11px] text-slate-600 pt-1">
                            <span><strong>Shipping Wt:</strong> {item.shippingPackageWeightKg} kg</span>
                            <span><strong>Box Dims:</strong> {item.packageDimensionsCm}</span>
                            <span><strong>Shelf Life:</strong> {item.shelfLife}</span>
                            <span><strong>Brand:</strong> {item.brandName}</span>
                          </div>
                        </div>
                      </div>

                      {/* Bullets & Keywords */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-700">Highlights (Bullet Points)</span>
                            {renderCopyButton(highlightsText, `hl-${item.slug}`, 'Copy Highlights', true)}
                          </div>
                          <ul className="text-xs text-slate-700 space-y-1 list-disc pl-4">
                            {item.shortHighlights.map((h, i) => (
                              <li key={i}>{h}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-700">
                              Daraz Search Tags / Keywords (EN + Romanized + NP)
                            </span>
                            {renderCopyButton(keywordsText, `kw-${item.slug}`, 'Copy Keywords', true)}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {item.searchKeywords.map((kw, i) => (
                              <span
                                key={i}
                                className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-800 border border-orange-100 text-[11px] font-medium"
                              >
                                {kw}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* HTML Description & Payout Breakdown */}
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        <div className="lg:col-span-2 bg-white p-3.5 rounded-xl border border-slate-200 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-700">
                              Daraz Long Description (QC-Safe HTML · Paste in HTML Source Editor)
                            </span>
                            {renderCopyButton(item.htmlDescription, `html-${item.slug}`, 'Copy HTML', true)}
                          </div>
                          <pre className="text-[11px] text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100 overflow-x-auto max-h-40 whitespace-pre-wrap font-mono">
                            {item.htmlDescription}
                          </pre>
                        </div>

                        <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2.5 text-xs">
                          <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                            <TrendingUp className="h-3.5 w-3.5 text-emerald-600" /> Daraz Fee &amp; Payout Estimator
                          </span>
                          <dl className="space-y-1.5 text-xs">
                            <div className="flex justify-between">
                              <dt className="text-slate-500">Website Retail Price</dt>
                              <dd className="font-semibold text-slate-700">Rs. {fin.websitePriceNpr}</dd>
                            </div>
                            <div className="flex justify-between">
                              <dt className="text-slate-500">Daraz Price (+20%, Compare: Rs. {item.compareAtPriceNpr})</dt>
                              <dd className="font-bold text-slate-900">Rs. {fin.retailPriceNpr}</dd>
                            </div>
                            <div className="flex justify-between">
                              <dt className="text-slate-500">Daraz Commission (~{fin.darazCommissionRatePct}%)</dt>
                              <dd className="text-rose-600 font-medium">- Rs. {fin.darazCommissionNpr}</dd>
                            </div>
                            <div className="flex justify-between">
                              <dt className="text-slate-500">13% VAT on Commission</dt>
                              <dd className="text-rose-600 font-medium">- Rs. {fin.vatOnCommissionNpr}</dd>
                            </div>
                            <div className="flex justify-between">
                              <dt className="text-slate-500">Payment Processing (1.5%)</dt>
                              <dd className="text-rose-600 font-medium">- Rs. {fin.paymentFeeNpr}</dd>
                            </div>
                            <div className="flex justify-between">
                              <dt className="text-slate-500">Bubble Wrap &amp; Box Est.</dt>
                              <dd className="text-rose-600 font-medium">- Rs. {fin.packagingCostNpr}</dd>
                            </div>
                            <div className="flex justify-between border-t border-slate-200 pt-1.5 font-extrabold text-sm">
                              <dt className="text-slate-800">Estimated Net Payout</dt>
                              <dd className="text-emerald-700">Rs. {fin.netEstimatedPayoutNpr} ({fin.estimatedNetMarginPercent}%)</dd>
                            </div>
                          </dl>
                        </div>
                      </div>

                      {/* Image URLs */}
                      <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                            <Camera className="h-3.5 w-3.5 text-blue-600" /> Direct HTTPS Image URLs (For Daraz Media Center / CSV)
                          </span>
                          {renderCopyButton(item.galleryImageUrls.join('\n'), `img-${item.slug}`, 'Copy Image URLs', true)}
                        </div>
                        <div className="space-y-1 text-[11px] font-mono text-slate-600">
                          {item.galleryImageUrls.map((url, idx) => (
                            <div key={idx} className="truncate">
                              Slot {idx + 1}: <a href={url} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">{url}</a>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: STEP-BY-STEP PROCESS */}
      {activeTab === 'process' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-600" /> Phase 1: Seller Onboarding &amp; Compliance (Nepal)
            </h2>
            <ol className="space-y-3 text-sm text-slate-700 list-decimal pl-5">
              <li>
                <strong>Register Corporate Seller Account:</strong> Visit <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">sellercenter.daraz.com.np</code> and choose <strong>Corporate / Business Seller</strong> (needed to sell Food, Baby Food &amp; Herbal Supplements cleanly).
              </li>
              <li>
                <strong>Submit Required Nepal Documents:</strong>
                <ul className="list-disc pl-5 mt-1 text-xs text-slate-600 space-y-1">
                  <li>Company Registration Certificate (OCR / Gharelu) &amp; <strong>PAN / VAT Certificate</strong></li>
                  <li>Cancelled Cheque / Bank Letter matching company name (for bi-weekly payouts)</li>
                  <li>Warehouse Pickup Address: <strong>Sitapaila, Nagarjun-4, Kathmandu 44600</strong></li>
                </ul>
              </li>
              <li>
                <strong>Brand Authorization / Trademark:</strong> Submit your NaturesMud logo/brand declaration inside Seller Center &rarr; Brand Portal so you can select <strong>Brand: NaturesMud</strong> instead of &ldquo;No Brand&rdquo; (and eventually qualify for <strong>DarazMall</strong>).
              </li>
              <li>
                <strong>Category Gating Approval:</strong> Request approval for <code className="text-xs bg-slate-100 px-1 rounded">Mother &amp; Baby &gt; Baby Food</code> (Dates, Sweet Potato, Banana, Carrot Powders) and <code className="text-xs bg-slate-100 px-1 rounded">Food Supplements</code> (Shilajit Resin). Supply DFTQC/food label photos if prompted.
              </li>
            </ol>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Package className="h-5 w-5 text-orange-600" /> Phase 2: Uploading Products &amp; Fulfillment (Sitapaila Hub)
            </h2>
            <ol className="space-y-3 text-sm text-slate-700 list-decimal pl-5">
              <li>
                <strong>Choose Bulk Excel or Manual Add:</strong> Inside Daraz Seller Center &rarr; <em>Products &rarr; Manage Products &rarr; Import</em>, download Daraz&rsquo;s category-specific Excel template and map columns from our <strong>34-SKU CSV Export</strong> (or use the copy-paste buttons in Tab 1 for single clean uploads).
              </li>
              <li>
                <strong>Configure 3+ High-Res Images &amp; 20s Video:</strong> Upload pure white background shot for Image Slot 1, ingredient closeup for Slot 2, purity badges (0% Sugar) for Slot 3, plus a 9:16 vertical unboxing/spoon video.
              </li>
              <li>
                <strong>Select FBM (Fulfilled by Merchant) Drop-Off:</strong> Print the 4x6 AWB shipping label within 24 hours of order, wrap glass jars in 2 layers of bubble wrap inside a corrugated box, and drop off at the nearest <strong>Kalanki / Swoyambhu Daraz Hub</strong> from Sitapaila (or use FBD Thapathali for top 5 fast movers later).
              </li>
              <li>
                <strong>Monitor QC Review (24–48 hrs):</strong> Once Daraz Quality Control approves each SKU, join <em>Free Shipping Max</em> or Store Vouchers (Rs. 50 off over Rs. 1,500) to spike initial impressions.
              </li>
            </ol>
          </div>
        </div>
      )}

      {/* TAB 3: DARAZ SEO STRATEGY */}
      {activeTab === 'seo' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-purple-600" /> Daraz Nepal Search Algorithm &amp; SEO Ranking Playbook
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                How Daraz ranks listings in Nepal and how NaturesMud dominates search queries.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" /> Trilingual (EN + Romanized + NP) Ready
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Tags className="h-4 w-4 text-orange-600" /> 1. Trilingual Title Indexing
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Nepali shoppers search Daraz in 3 scripts: English (<em>&ldquo;amla powder&rdquo;</em>, <em>&ldquo;blueberries&rdquo;</em>, <em>&ldquo;almonds&rdquo;</em>), Romanized Nepali (<em>&ldquo;amala ko dhulo&rdquo;</em>, <em>&ldquo;kacho badam&rdquo;</em>, <em>&ldquo;bhuteko kaju&rdquo;</em>), and Devanagari (<em>&ldquo;अमला पाउडर&rdquo;</em>). Every generated title in Tab 1 places the exact searchable product name + Net Weight first (no brand/filler prefixes), followed by Romanized &amp; Devanagari keywords.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> 2. Content Score &ge; 90%
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Daraz demotes listings with missing mandatory attributes. Always fill <strong>Country of Origin</strong> (Nepal), <strong>Shelf Life</strong>, <strong>Packaging Type</strong> (Glass Jar), <strong>Specialty</strong> (Sugar Free / Organic / Additive-Free), at least <strong>4 gallery images</strong>, and formatted HTML description with bullets.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Truck className="h-4 w-4 text-blue-600" /> 3. Conversion, Price Anchor &amp; Reviews
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Setting a strikethrough <strong>Special Price</strong> (e.g., Compare Rs. 714 &rarr; Rs. 594 for Dried Prunes &amp; Amla Powder, i.e., +20% above website price Rs. 495) adds a discount badge that lifts CTR while keeping your net payout healthy. Combine with Store Follow Vouchers and honest 5-star photo reviews to lock Page 1 rank.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/60 space-y-2 text-xs text-rose-950">
            <p className="font-bold flex items-center gap-1.5">
              <AlertTriangle className="h-4 w-4 text-rose-600" /> Strict Daraz QC Rules (Already Fixed in Your Export)
            </p>
            <ul className="list-disc pl-5 space-y-1 text-rose-900">
              <li><strong>Zero External Contact Diversion:</strong> Never paste WhatsApp numbers (+977-9713888002) or website URLs (naturesmud.com) into online Daraz titles, descriptions, or gallery images—Daraz rejects those automatically.</li>
              <li><strong>Exact Weight Match:</strong> Keep title weights aligned with physical jars (e.g., Moringa 200 GM, Carrot 80 GM, Chia &amp; Pumpkin Seeds 300 GM, Dried Prunes 100 GM, Amla Powder 100 GM) to avoid buyer return penalties.</li>
              <li><strong>No Medical Cure Claims:</strong> Use nutritional support wording (&ldquo;rich in natural Vitamin C&rdquo;, &ldquo;dietary fiber for digestion&rdquo;) instead of medical cure claims (&ldquo;cures diabetes&rdquo;), complying with both Daraz QC and DFTQC standards.</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
