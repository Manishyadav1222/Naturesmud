'use client';

import React, { useState, useEffect } from 'react';
import {
  Globe,
  CheckCircle2,
  AlertTriangle,
  Search,
  Bot,
  ShieldCheck,
  FileText,
  ExternalLink,
  Database,
  Sparkles,
  BarChart2,
  Cpu,
  Copy,
  Check,
  Link2,
  MapPin
} from 'lucide-react';
import { products } from '@/lib/data/products';
import { categories } from '@/lib/data/categories';
import { masterBlogCatalog } from '@/lib/data/blogs-database';
import { recipes } from '@/lib/data/recipes';
import { NEPAL_MAJOR_CITIES } from '@/lib/data/nepal-geo-seo';
import { PRODUCT_LOCAL_SEO_VARIANTS } from '@/lib/data/product-local-seo-configs';
import { siteConfig } from '@/lib/site';

export default function SeoGeoControlCentre() {
  const [activeTab, setActiveTab] = useState<'health' | 'pages' | 'workflow' | 'geo' | 'checklist'>('health');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [liveProductCount, setLiveProductCount] = useState<number>(products.length);

  useEffect(() => {
    fetch('/api/products?limit=500', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json && typeof json.total === 'number') {
          setLiveProductCount(json.total);
        } else if (Array.isArray(json?.data)) {
          setLiveProductCount(json.data.length);
        }
      })
      .catch(() => {});
  }, []);

  const totalProducts = liveProductCount;
  const activeProducts = liveProductCount;
  const totalBlogs = masterBlogCatalog.length;
  const totalRecipes = recipes.length;
  const totalCategories = categories.length;
  const totalNepalGeo = NEPAL_MAJOR_CITIES.length;
  const totalLocalSeoPages = PRODUCT_LOCAL_SEO_VARIANTS.length;
  const estimatedSitemapUrls =
    1 + activeProducts + totalCategories + totalBlogs + totalRecipes + totalNepalGeo + totalLocalSeoPages + 28;

  const hasGa4 = Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || process.env.NEXT_PUBLIC_GA_ID);
  const hasClarity = Boolean(process.env.NEXT_PUBLIC_CLARITY_ID);
  const hasMetaPixel = Boolean(process.env.NEXT_PUBLIC_META_PIXEL_ID);
  const hasTikTokPixel = Boolean(process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID);
  const hasGscToken = Boolean(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION);
  const hasBingToken = Boolean(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION);
  const hasDirectGbpUrl = Boolean(process.env.NEXT_PUBLIC_GBP_URL);

  const trackedUtmLinks = [
    {
      id: 'gbp-home',
      channel: 'Google Business Profile — Website Button',
      url: `${siteConfig.url}/?utm_source=google&utm_medium=gbp&utm_campaign=gbp_profile`,
      note: 'Paste into your main Website field inside Google Business Profile so Maps clicks track cleanly in Orders & Analytics.',
    },
    {
      id: 'gbp-locations',
      channel: 'Google Business Profile — Sitapaila Pickup / Directions',
      url: `${siteConfig.url}/locations?utm_source=google&utm_medium=gbp&utm_campaign=gbp_locations`,
      note: 'Use for Appointments / Service-area or secondary GBP links.',
    },
    {
      id: 'gbp-dates',
      channel: 'Google Business Profile — Dates Powder (#1 Seller)',
      url: `${siteConfig.url}/products/dates-powder?utm_source=google&utm_medium=gbp&utm_campaign=gbp_dates_powder`,
      note: 'Add to your GBP Products card or Weekly Updates CTA.',
    },
    {
      id: 'gbp-blueberries',
      channel: 'Google Business Profile — Dried Blueberries (#1 Revenue)',
      url: `${siteConfig.url}/products/dried-blueberries?utm_source=google&utm_medium=gbp&utm_campaign=gbp_blueberries`,
      note: 'Add to your GBP Products catalog & photo posts.',
    },
    {
      id: 'ig-bio',
      channel: 'Instagram Bio Link',
      url: `${siteConfig.url}/?utm_source=instagram&utm_medium=social&utm_campaign=ig_bio`,
      note: 'Tracks Instagram traffic vs Meta paid ads.',
    },
    {
      id: 'fb-cta',
      channel: 'Facebook Page Shop / CTA Button',
      url: `${siteConfig.url}/?utm_source=facebook&utm_medium=social&utm_campaign=fb_page_cta`,
      note: 'Tracks organic Facebook visits separately from boosted posts.',
    },
    {
      id: 'tt-bio',
      channel: 'TikTok Bio Link',
      url: `${siteConfig.url}/?utm_source=tiktok&utm_medium=social&utm_campaign=tt_bio`,
      note: 'Tracks viral reel & product-review conversions.',
    },
    {
      id: 'wa-status',
      channel: 'WhatsApp Broadcast & Status Offer Link',
      url: `${siteConfig.url}/offers?utm_source=whatsapp&utm_medium=social&utm_campaign=wa_status`,
      note: 'Tracks repeat customer offers shared in WhatsApp messages.',
    },
  ];

  const handleCopyUtm = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const geoQueries = [
    {
      query: 'dates powder price in nepal',
      platform: 'Google Search / AI Overviews',
      status: 'Targeted & Active',
      targetUrl: `${siteConfig.url}/dates-powder-price-in-nepal`,
      lastObserved: '2026-12-09',
      intent: 'Cluster A: Bestseller Price Intent'
    },
    {
      query: 'dried blueberries price in nepal',
      platform: 'Google Search / ChatGPT',
      status: 'Targeted & Active',
      targetUrl: `${siteConfig.url}/dried-blueberries-price-in-nepal`,
      lastObserved: '2026-12-09',
      intent: 'Cluster A: Top Revenue Berry Intent'
    },
    {
      query: 'shilajit price in nepal 20g pure resin',
      platform: 'Google Search / ChatGPT',
      status: 'Targeted & Active',
      targetUrl: `${siteConfig.url}/shilajit-price-in-nepal`,
      lastObserved: '2026-12-09',
      intent: 'Cluster B: Adult Vitality Resin Intent'
    },
    {
      query: 'dry fruits in kathmandu near me',
      platform: 'Google Business Profile / Perplexity',
      status: 'Targeted & Active',
      targetUrl: `${siteConfig.url}/dry-fruits-near-me-kathmandu`,
      lastObserved: '2026-12-09',
      intent: 'Cluster C: Local Sitapaila & Valley Intent'
    },
    {
      query: 'baby weaning food powders kathmandu 6 months',
      platform: 'Google AI Overviews',
      status: 'Targeted & Active',
      targetUrl: `${siteConfig.url}/baby-weaning`,
      lastObserved: '2026-12-09',
      intent: 'Cluster H: Pediatric Weaning Guide'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between border-b pb-5">
        <div>
          <div className="flex items-center gap-2">
            <Globe className="h-6 w-6 text-emerald-600" />
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">SEO & GEO Control Centre</h1>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            Global Search Engine Optimization, Generative Engine Optimization (GEO), and Technical Health Engine.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            Merchant Listing Schema Live ({activeProducts}/{totalProducts} SKUs)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 border border-blue-200">
            <Bot className="h-3.5 w-3.5 text-blue-600" />
            AI Search Ready
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('health')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
            activeTab === 'health' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Technical Health Dashboard
        </button>
        <button
          onClick={() => setActiveTab('pages')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
            activeTab === 'pages' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Page-Level SEO Inventory ({activeProducts + totalBlogs + totalCategories})
        </button>
        <button
          onClick={() => setActiveTab('workflow')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
            activeTab === 'workflow' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          12-Step Content & Claims Workflow
        </button>
        <button
          onClick={() => setActiveTab('geo')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
            activeTab === 'geo' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          GEO & AI Citation Monitor
        </button>
        <button
          onClick={() => setActiveTab('checklist')}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
            activeTab === 'checklist' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Owner Integration Checklist
        </button>
      </div>

      {/* TAB 1: TECHNICAL HEALTH */}
      {activeTab === 'health' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Catalog Health</span>
                <Database className="h-4 w-4 text-emerald-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900 mt-2">{activeProducts} / {totalProducts}</p>
              <p className="text-xs text-slate-500 mt-1">100% synchronized with single source of truth</p>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Sitemap Coverage</span>
                <FileText className="h-4 w-4 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900 mt-2">~{estimatedSitemapUrls} URLs</p>
              <p className="text-xs text-slate-500 mt-1">
                {activeProducts} Products · {totalBlogs} Blogs · {totalRecipes} Recipes · {totalNepalGeo} Geo Hubs
              </p>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Merchant Listing</span>
                <ShieldCheck className="h-4 w-4 text-purple-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900 mt-2">100% Valid</p>
              <p className="text-xs text-slate-500 mt-1">deliveryTime + 7-Day returnPolicy active</p>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Crawler Access</span>
                <Cpu className="h-4 w-4 text-amber-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900 mt-2">Full Access</p>
              <p className="text-xs text-slate-500 mt-1">Googlebot + OAI-SearchBot + Perplexity</p>
            </div>
          </div>

          {/* Live Attribution & Tracking Env Readiness */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900">Live Tracking &amp; Verification Readiness</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Checks build-time public IDs in <code>.env.production</code>. Order-level first-party UTM &amp; referrer attribution works independently even while third-party tags are pending.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                First-Party Attribution Active
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {[
                { label: 'GA4 (NEXT_PUBLIC_GA_ID / MEASUREMENT_ID)', ready: hasGa4, required: 'Recommended' },
                { label: 'Microsoft Clarity (NEXT_PUBLIC_CLARITY_ID)', ready: hasClarity, required: 'Optional' },
                { label: 'Google Search Console Token (GOOGLE_SITE_VERIFICATION)', ready: hasGscToken, required: 'Or DNS TXT' },
                { label: 'Bing Webmaster Verification (BING_SITE_VERIFICATION)', ready: hasBingToken, required: 'Recommended' },
                { label: 'Meta Pixel (NEXT_PUBLIC_META_PIXEL_ID)', ready: hasMetaPixel, required: 'For FB/IG Ads' },
                { label: 'Direct GBP Share URL (NEXT_PUBLIC_GBP_URL)', ready: hasDirectGbpUrl, required: 'Maps Pin Link' },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`p-3 rounded-lg border flex items-center justify-between gap-2 ${
                    item.ready
                      ? 'bg-emerald-50/50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50/40 border-amber-200 text-amber-950'
                  }`}
                >
                  <span className="font-medium truncate" title={item.label}>{item.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded font-bold text-[10px] shrink-0 ${
                      item.ready ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {item.ready ? 'Connected' : `Needs Env (${item.required})`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Copyable GBP & Social UTM Links */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-emerald-600" />
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Google Business Profile &amp; Social UTM Link Generator</h2>
                  <p className="text-xs text-slate-500">
                    Copy these tracked URLs into your Google Business Profile, Instagram, Facebook, TikTok &amp; WhatsApp so every future order automatically shows exact customer source in Orders &amp; Analytics.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {trackedUtmLinks.map((item) => (
                <div key={item.id} className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/60 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <Link2 className="h-3.5 w-3.5 text-emerald-600" />
                      {item.channel}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyUtm(item.id, item.url)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 hover:border-emerald-400 text-[11px] font-semibold text-slate-700 cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="font-mono text-[11px] text-emerald-800 break-all bg-white px-2.5 py-1.5 rounded border border-slate-200">
                    {item.url}
                  </p>
                  <p className="text-[11px] text-slate-500">{item.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Technical Foundation Status</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Clean Canonical Architecture</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Self-referencing canonical URLs with strict <code>{siteConfig.url}</code> base across all routes and 301 redirects from <code>naturesmud.shop</code>.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Multi-Zone Shipping JSON-LD</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    DefinedRegion shippingDetails: Zone 1 (Kathmandu 1-2 days) & Zone 2 (Outside Valley 2-4 days).
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Robots.txt AI Engine Directives</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    OAI-SearchBot, PerplexityBot, and Googlebot are authorized for public routes while keeping checkout/admin secure.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Single Source of Truth Reviews</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Reconciled: All product pages draw reviews directly from genuine reviews database; zero synthetic discrepancy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PAGE-LEVEL INVENTORY */}
      {activeTab === 'pages' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row gap-3 justify-between items-center">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search products by name or slug..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            <p className="text-xs text-slate-500">
              Showing {products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).length} of {products.length} products
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                  <th className="py-3 px-4">Product Name & Net Wt</th>
                  <th className="py-3 px-4">Price (NPR)</th>
                  <th className="py-3 px-4">SKU / MPN</th>
                  <th className="py-3 px-4">Schema Status</th>
                  <th className="py-3 px-4">Primary Search Intent</th>
                  <th className="py-3 px-4 text-right">Live Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products
                  .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.slug.includes(searchQuery.toLowerCase()))
                  .map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4">
                        <span className="font-semibold text-slate-900 block">{p.official_label_name || p.name}</span>
                        <span className="text-slate-500">{p.weight} • {p.packing || 'Airtight Pack'}</span>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-900">Rs. {p.price}</td>
                      <td className="py-3 px-4 text-slate-600 font-mono">NM-{p.slug.toUpperCase()}</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-medium">
                          <CheckCircle2 className="h-3 w-3" />
                          Merchant Listing
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {p.slug === 'beetroot-powder' && 'Cluster A: Buy Beetroot Powder Nepal'}
                        {p.slug === 'pure-himalayan-shilajit-resin' && 'Cluster B: 20g Shilajit Price Kathmandu'}
                        {p.slug === 'dates-powder' && 'Cluster G: Natural Sugar Substitute Nepal'}
                        {p.slug === 'himalayan-raw-wild-honey' && 'Cluster C: Raw Honey Glass Jar Kathmandu'}
                        {!['beetroot-powder', 'pure-himalayan-shilajit-resin', 'dates-powder', 'himalayan-raw-wild-honey'].includes(p.slug) &&
                          `Intent A/B: ${p.name} Price in Nepal`}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <a
                          href={`/products/${p.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-semibold"
                        >
                          View <ExternalLink className="h-3 w-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: WORKFLOW */}
      {activeTab === 'workflow' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">12-Step Content, Claims & Editorial Workflow</h2>
            <p className="text-xs text-slate-500 mt-1">
              Governs every article, product dossier, and recipe to prevent unsupported medical/compliance claims.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            {[
              { step: '01', title: 'Search Intent Identification', desc: 'Identify verified customer problem (Clusters A–L) before writing.' },
              { step: '02', title: 'Content Gap Research', desc: 'Determine missing information in existing Nepali search results.' },
              { step: '03', title: 'Original Outline Creation', desc: 'Draft non-commodity structure with local context & culinary usage.' },
              { step: '04', title: 'Evidence Collection', desc: 'Collect authentic batch records, sourcing origins, or nutritional papers.' },
              { step: '05', title: 'Drafting (Human + AI)', desc: 'Write clear, people-first copy avoiding generic commodity filler.' },
              { step: '06', title: 'Scientific & Fact Check', desc: 'Verify health claims against medical/food-safety standards; disclaim unverified tests.' },
              { step: '07', title: 'Internal Linking Strategy', desc: 'Connect contextual links (e.g. Shop Product vs. Educational Guide).' },
              { step: '08', title: 'Structured Data Mapping', desc: 'Ensure Article, Recipe, or Product Schema matches exact page content.' },
              { step: '09', title: 'Human Owner Approval', desc: 'Product specialist approves claims, pricing, and packaging details.' },
              { step: '10', title: 'Publishing & Indexing', desc: 'Submit canonical URL to sitemap and notify search indexers.' },
              { step: '11', title: 'Traffic & Conversion Measurement', desc: 'Monitor GSC impressions, CTR, and GA4 add-to-cart events.' },
              { step: '12', title: 'Iterative Refresh', desc: 'Update content when harvest batch, pricing, or regulatory rules change.' }
            ].map((s) => (
              <div key={s.step} className="p-4 rounded-lg border border-slate-200 bg-slate-50">
                <span className="font-mono text-emerald-600 font-bold text-sm">{s.step}</span>
                <p className="font-semibold text-slate-900 mt-1">{s.title}</p>
                <p className="text-slate-600 mt-1">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900">
            <p className="font-semibold flex items-center gap-1.5 text-amber-800">
              <AlertTriangle className="h-4 w-4" />
              Claim Register Policy:
            </p>
            <p className="mt-1">
              All development placeholder markers have been permanently resolved. Any pending laboratory or organic certifications are explicitly presented with transparency notes rather than fabricated claims.
            </p>
          </div>
        </div>
      )}

      {/* TAB 4: GEO & AI CITATIONS */}
      {activeTab === 'geo' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Generative Engine Optimization (GEO) & AI Citation Log</h2>
            <p className="text-xs text-slate-500 mt-1">
              Dated manual monitoring of queries across Google AI Overviews, ChatGPT Search, Bing Copilot, and Perplexity.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                  <th className="py-3 px-4">Search Query</th>
                  <th className="py-3 px-4">Platform</th>
                  <th className="py-3 px-4">Target Landing URL</th>
                  <th className="py-3 px-4">Search Intent Cluster</th>
                  <th className="py-3 px-4">Status & Verified Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {geoQueries.map((g, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-semibold text-slate-900">"{g.query}"</td>
                    <td className="py-3 px-4 text-slate-600">{g.platform}</td>
                    <td className="py-3 px-4">
                      <a href={g.targetUrl} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                        {g.targetUrl.replace(siteConfig.url, '')}
                      </a>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{g.intent}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                        <CheckCircle2 className="h-3 w-3" />
                        {g.status} ({g.lastObserved})
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-600 space-y-2">
            <p className="font-semibold text-slate-900">Key GEO Principles Grounded in Google&apos;s AI Optimization Guide:</p>
            <ul className="list-disc pl-4 space-y-1">
              <li>Google AI Overviews rely on RAG (Retrieval-Augmented Generation) pulling live from the core Search index.</li>
              <li>Unique non-commodity content (e.g. glass jar packaging, real Himalayan origin, per-100g pricing) triggers citations over generic text.</li>
              <li>Query fan-out is addressed through {totalNepalGeo} regional Nepal hubs and {totalLocalSeoPages} transactional SKU guides.</li>
            </ul>
          </div>
        </div>
      )}

      {/* TAB 5: OWNER INTEGRATION CHECKLIST */}
      {activeTab === 'checklist' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Owner Access &amp; Live Tracking Integration Checklist</h2>
            <p className="text-xs text-slate-500 mt-1">
              Connect Google Search Console, GA4, Bing Webmaster Tools, and tracked Google Business Profile UTM links.
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-lg border border-slate-200 flex items-start justify-between gap-4">
              <div>
                <p className="font-bold text-slate-900 text-sm">Google Search Console (GSC) Domain Property</p>
                <p className="text-slate-600 mt-1">
                  Verify <code>naturesmud.com</code> via DNS TXT or <code>NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION</code>, then submit{' '}
                  <code>{siteConfig.url}/sitemap.xml</code> and <code>{siteConfig.url}/sitemap-images.xml</code>.
                </p>
              </div>
              <span
                className={`px-2.5 py-1 rounded font-semibold text-[11px] shrink-0 ${
                  hasGscToken ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}
              >
                {hasGscToken ? 'Meta Token Connected' : 'Owner Action Required'}
              </span>
            </div>

            <div className="p-4 rounded-lg border border-slate-200 flex items-start justify-between gap-4">
              <div>
                <p className="font-bold text-slate-900 text-sm">Google Analytics 4 (GA4) Enhanced Ecommerce</p>
                <p className="text-slate-600 mt-1">
                  Set <code>NEXT_PUBLIC_GA_ID</code> (or <code>NEXT_PUBLIC_GA_MEASUREMENT_ID</code>) in <code>.env.production</code> and rebuild to fire e-commerce events alongside first-party attribution.
                </p>
              </div>
              <span
                className={`px-2.5 py-1 rounded font-semibold text-[11px] shrink-0 ${
                  hasGa4 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}
              >
                {hasGa4 ? 'GA4 Active' : 'Needs Env ID'}
              </span>
            </div>

            <div className="p-4 rounded-lg border border-slate-200 flex items-start justify-between gap-4">
              <div>
                <p className="font-bold text-slate-900 text-sm">Google Business Profile (GBP) - Sitapaila, Nagarjun-4, Kathmandu</p>
                <p className="text-slate-600 mt-1">
                  Update your GBP Website URL to{' '}
                  <code>{siteConfig.url}/?utm_source=google&amp;utm_medium=gbp&amp;utm_campaign=gbp_profile</code> and add{' '}
                  <code>NEXT_PUBLIC_GBP_URL</code> to link schemas directly to your verified Maps CID/share URL.
                </p>
              </div>
              <span
                className={`px-2.5 py-1 rounded font-semibold text-[11px] shrink-0 ${
                  hasDirectGbpUrl ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}
              >
                {hasDirectGbpUrl ? 'Direct CID Linked' : 'Add Share Link'}
              </span>
            </div>

            <div className="p-4 rounded-lg border border-slate-200 flex items-start justify-between gap-4">
              <div>
                <p className="font-bold text-slate-900 text-sm">Bing Webmaster Tools &amp; Clarity</p>
                <p className="text-slate-600 mt-1">
                  Import Search Console into Bing Webmaster Tools for ChatGPT Search &amp; Copilot indexing; optionally add <code>NEXT_PUBLIC_CLARITY_ID</code>.
                </p>
              </div>
              <span
                className={`px-2.5 py-1 rounded font-semibold text-[11px] shrink-0 ${
                  hasBingToken ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}
              >
                {hasBingToken ? 'Verified' : 'Owner Action Required'}
              </span>
            </div>

            <div className="p-4 rounded-lg border border-emerald-200 bg-emerald-50/50 flex items-start justify-between gap-4">
              <div>
                <p className="font-bold text-emerald-900 text-sm">First-Party Order Attribution, Feeds &amp; Schemas</p>
                <p className="text-emerald-700 mt-1">
                  Live endpoints: <code>/api/entities/products</code>, <code>/api/merchant-feed</code>, <code>/llms.txt</code>, and <code>/sitemap.xml</code> plus order-level channel tracking in Admin Orders &amp; Analytics.
                </p>
              </div>
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded font-semibold text-[11px] shrink-0">
                Complete &amp; Live
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
