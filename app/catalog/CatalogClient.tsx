'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Download,
  Search,
  Grid,
  List,
  Leaf,
  ShoppingBag,
  Sparkles,
  ExternalLink,
  MessageCircle,
  CheckCircle2,
  Package,
  ArrowRight,
  Check,
  Star,
  Eye,
  Maximize2,
  X,
  Layers,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  BookOpen,
  Zap,
  Smartphone,
  Monitor,
} from 'lucide-react';
import { toast } from 'sonner';
import { Product, Category } from '@/lib/types';
import { formatPrice, resolveImageUrl } from '@/lib/utils';
import { useCartStore } from '@/lib/store/cart-store';
import { api } from '@/lib/api';

interface CatalogClientProps {
  initialProducts: Product[];
  categories: Category[];
}

interface CatalogSectionDef {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  badge: string;
  heroImage: string;
  heroImageAlt: string;
  accentColor: string;
  productIds: string[]; // Corresponding to 1-25 in products list
}

function getDisplayWeight(w?: string, slug?: string): string {
  if (slug === 'virgin-coconut-oil-180ml') return '180 ML';
  if (slug === 'freeze-dried-avocado-powder') return '80 GM';
  if (slug === 'strawberry-powder') return '80 GM';
  if (slug === 'dehydrated-papaya') return '80 GM';
  if (slug === 'carrot-powder') return '80 GM';
  if (slug === 'moringa-leaf-powder') return '200 GM';
  if (slug === 'premium-cashewnuts') return '150 GM';
  if (slug === 'roasted-cashewnuts') return '200 GM';
  if (slug === 'dry-figs-anjeer') return '200 GM';
  if (slug === 'superfood-trail-mix') return '200 GM';
  if (!w) return '100 GM';
  const str = String(w).trim();
  if (/^\d+(\.\d+)?$/.test(str)) {
    const num = Math.round(Number(str));
    return slug && slug.includes('oil') ? `${num} ML` : `${num} GM`;
  }
  return str;
}

const CATALOG_SECTIONS: CatalogSectionDef[] = [
  {
    id: 'dehydrated-fruits',
    title: 'DEHYDRATED FRUITS',
    subtitle: 'NATURALLY NUTRITIOUS',
    tagline: 'Naturally dehydrated tropical slices below 42°C with 0 additives and 0 preservatives.',
    badge: 'Standup Ziplock Pouches',
    heroImage: '/products/authentic-dehydrated-mango.jpg',
    heroImageAlt: 'NaturesMud Premium Dehydrated Mango Pouch',
    accentColor: '#D9A441',
    productIds: ['dehydrated-mango', 'dehydrated-pineapple', 'dehydrated-apple', 'dehydrated-coconut-chips', 'dehydrated-papaya', 'kiwi-chips'],
  },
  {
    id: 'dried-fruits-berries',
    title: 'DRIED FRUITS & BERRIES',
    subtitle: 'STRESS DEFENSE — LITTLE BERRIES, BIG GOODNESS',
    tagline: 'High-altitude wild alpine berries and nutrient-dense sun-dried fruit in airtight glass jars.',
    badge: 'Antioxidant & Cognitive Power',
    heroImage: '/products/dried-mix-berries.jpg',
    heroImageAlt: 'NaturesMud Dried Mix Berries & Berries Collection',
    accentColor: '#8E2800',
    productIds: ['dried-mix-berries', 'dried-blueberries', 'dried-cranberries', 'dried-prunes', 'dry-figs-anjeer'],
  },
  {
    id: 'powders-salts',
    title: 'NATURESMUD POWDERS & ESSENTIAL SALTS',
    subtitle: 'OUR SIGNATURE POWDER & SALT COLLECTION',
    tagline: '100% fine micro-milled superfood powders and ancient volcanic ionic mineral rock salts.',
    badge: '100% Pure Superfood • 84+ Minerals',
    heroImage: '/products/sweet-potato-powder-100g.jpg',
    heroImageAlt: 'NaturesMud Signature Powders & Himalayan Salts Collection',
    accentColor: '#3A6B35',
    productIds: [
      'roasted-makhana-powder-200gm',
      'nuts-and-seeds-powder',
      'abc-powder',
      'pumpkin-powder',
      'amla-powder',
      'freeze-dried-avocado-powder',
      'strawberry-powder',
      'banana-powder',
      'moringa-leaf-powder',
      'dates-powder',
      'beetroot-powder',
      'carrot-powder',
      'sweet-potato-powder',
      'himalayan-pink-salt',
      'pure-himalayan-black-salt-bire-noon'
    ],
  },
  {
    id: 'nuts-mixes',
    title: 'MOUNTAIN NUTS & ROASTED MIXES',
    subtitle: 'HEART HEALTH & SUSTAINED ENERGY',
    tagline: 'Whole-kernel mountain almonds, high-omega walnuts, and crunchy cashew nuts.',
    badge: 'Zero Salt • Zero Trans Fats',
    heroImage: '/products/almonds.jpg',
    heroImageAlt: 'NaturesMud Raw Almond & Whole Nuts Collection',
    accentColor: '#B85D19',
    productIds: [
      'raw-himalayan-almonds',
      'roasted-almonds',
      'premium-cashewnuts',
      'roasted-cashewnuts',
      'premium-pistachio-roasted-salted',
      'superfood-trail-mix',
      'macadamia-nuts',
    ],
  },
  {
    id: 'seeds-oils',
    title: 'SEEDS, OILS & HIMALAYAN SUPERFOODS',
    subtitle: 'DAILY NUTRITION, COLD-PRESSED OILS & RESIN',
    tagline: 'Triple-cleaned nutrient-dense seeds, cold-pressed virgin coconut oil, and purified Himalayan shilajit resin.',
    badge: 'Cold-Extracted • Unrefined • 100% Pure',
    heroImage: '/products/flax-seeds.jpg',
    heroImageAlt: 'NaturesMud Seeds & Cold-Pressed Virgin Oils',
    accentColor: '#1B3D2F',
    productIds: [
      'chia-seeds',
      'pumpkin-seeds',
      'makhana-fox-nuts',
      'virgin-coconut-oil-500ml',
      'virgin-coconut-oil-180ml',
      'pure-mountain-himalayan-shilajit-resin',
    ],
  },
];

export default function CatalogClient({ initialProducts, categories }: CatalogClientProps) {
  const router = useRouter();
  const [productsList, setProductsList] = useState<Product[]>(initialProducts);
  const [activeTab, setActiveTab] = useState<'flyer' | 'poster' | 'table'>('flyer');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPackaging, setSelectedPackaging] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'mrp'>('default');
  const [isPosterModalOpen, setIsPosterModalOpen] = useState(false);
  const [posterZoomMode, setPosterZoomMode] = useState<'fit-width' | 'zoom-in' | 'fit-height'>('fit-width');
  const [isMagazineModalOpen, setIsMagazineModalOpen] = useState(false);
  const [magazineViewMode, setMagazineViewMode] = useState<'visual' | 'pdf'>('visual');
  const [magazinePage, setMagazinePage] = useState<number>(1);
  const [isCoverModalOpen, setIsCoverModalOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  const handleDownloadMagazine = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setIsDownloading(true);
    toast.success("Preparing official Nature's Mud 2026 Magazine Catalog (PDF)...");

    // Initiate download via API endpoint with attachment header
    const link = document.createElement('a');
    link.href = '/Nature_Mud_Product_Catalog.pdf';
    link.download = 'NaturesMud_Himalayan_Master_Magazine_Catalog_2026.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      setIsDownloading(false);
    }, 2000);
  };

  const addItem = useCartStore((s) => s.addItem);
  const openDrawer = useCartStore((s) => s.openDrawer);

  useEffect(() => {
    setProductsList(initialProducts);
  }, [initialProducts]);

  // Client-side live sync to ensure real-time database prices, additions & deletions are always reflected
  useEffect(() => {
    let isMounted = true;
    async function syncLatestDbPrices() {
      try {
        const res = await fetch(`/api/products?limit=200&_t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok || !isMounted) return;
        const json = await res.json();
        if (json && Array.isArray(json.data)) {
          setProductsList(json.data);
        }
      } catch {
        // Silently fallback to current productsList
      }
    }
    syncLatestDbPrices();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    setAddedSlug(product.slug);
    setTimeout(() => setAddedSlug(null), 2000);
    openDrawer();
  };

  const handleBuyNow = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
    useCartStore.getState().closeDrawer();
    router.push('/checkout');
  };

  const productMap = useMemo(() => {
    const map = new Map<string, Product>();

    // Live products from MySQL are the single source of truth — deleted/deactivated items are never resurrected.
    productsList.forEach((p) => {
      map.set(String(p.id), p);
      map.set(String(p.slug), p);
      if (p.dbId) map.set(String(p.dbId), p);
    });

    // Provide friendly alias fallbacks only when target exists in live catalog
    const aliasPairs: [string, string][] = [
      ['almonds', 'raw-himalayan-almonds'],
      ['walnuts', 'superfood-trail-mix'],
      ['cashews', 'premium-cashewnuts'],
      ['superfood-mix', 'superfood-trail-mix'],
      ['pistachios', 'premium-pistachio-roasted-salted'],
      ['premium-pistachios', 'premium-pistachio-roasted-salted'],
      ['macadamia', 'macadamia-nuts'],
    ];
    aliasPairs.forEach(([alias, targetSlug]) => {
      if (!map.has(alias) && map.has(targetSlug)) {
        map.set(alias, map.get(targetSlug)!);
      }
    });

    return map;
  }, [productsList]);

  const effectiveCatalogSections = useMemo(() => {
    const assignedSlugs = new Set<string>();
    for (const sec of CATALOG_SECTIONS) {
      for (const id of sec.productIds) {
        const found = productMap.get(id);
        if (found?.slug) assignedSlugs.add(found.slug);
      }
    }
    const unassignedIds = productsList
      .filter((p) => p.slug && !assignedSlugs.has(p.slug))
      .map((p) => p.slug);

    if (unassignedIds.length === 0) return CATALOG_SECTIONS;

    return [
      ...CATALOG_SECTIONS,
      {
        id: 'new-arrivals-more',
        title: 'NEW ARRIVALS & MORE PURE SUPERFOODS',
        subtitle: 'FRESHLY ADDED FROM OUR LIVE STORE',
        tagline: 'Latest additions and specialty whole-food jars synced directly from our live catalog.',
        badge: 'Live Admin Sync • Fresh Stock',
        heroImage: productsList.find((p) => p.slug === unassignedIds[0])?.image || '/products/flax-seeds.jpg',
        heroImageAlt: 'Newly added NaturesMud products',
        accentColor: '#2D5A27',
        productIds: unassignedIds,
      },
    ];
  }, [productMap, productsList]);

  const packagingTypes = useMemo(() => {
    const set = new Set<string>();
    productsList.forEach((p) => {
      if (p.packing) set.add(p.packing);
    });
    return Array.from(set);
  }, [productsList]);

  const filteredProducts = useMemo(() => {
    return productsList
      .filter((p) => {
        const matchesSearch =
          searchQuery.trim() === '' ||
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (p.shortDescription && p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesCat =
          selectedCategory === 'all' ||
          p.categorySlug === selectedCategory ||
          p.category.toLowerCase() === selectedCategory.toLowerCase();

        const matchesPack = selectedPackaging === 'all' || p.packing === selectedPackaging;

        return matchesSearch && matchesCat && matchesPack;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'mrp') return (b.mrp || b.compareAtPrice || 0) - (a.mrp || a.compareAtPrice || 0);
        return Number(a.id) - Number(b.id);
      });
  }, [productsList, searchQuery, selectedCategory, selectedPackaging, sortBy]);

  const whatsappMessage = encodeURIComponent(
    "Hello NaturesMud! I reviewed your official 2026 Product Catalog & Price List and would like to place an order / wholesale inquiry."
  );

  return (
    <div className="min-h-screen bg-[#FBF9F4] text-gray-800">
      {/* ── TOP HERO HEADER ── */}
      <header className="relative overflow-hidden bg-gradient-to-b from-[#142E23] via-[#1B3D2F] to-[#12271E] text-white pt-10 pb-12 px-4 sm:px-6 lg:px-8 border-b border-[#C9982A]/30">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C9982A]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#3A6B35]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl relative z-10">
          <nav className="text-xs sm:text-sm text-emerald-200/70 mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#C9982A] font-semibold">Official Product Catalog & Price List</li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9982A]/20 border border-[#C9982A]/40 text-[#F4E8C1] text-xs font-semibold uppercase tracking-wider mb-3">
                <Leaf className="w-3.5 h-3.5 text-[#C9982A]" /> Official Master Catalog • Pure Himalayan Collection
              </div>
              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
                NaturesMud Product Catalog
              </h1>
              <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
                Official price list and specifications matching our master catalog edition. Explore our
                naturally dehydrated fruits, whole-food powders, organic salts, raw nuts, and cold-pressed virgin oils.
              </p>

              {/* Quick stats pills */}
              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg text-white border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C9982A]" /> Certified Single Origin
                </span>
                <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg text-white border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C9982A]" /> 100% Chemical-Free
                </span>
                <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg text-white border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C9982A]" /> Standup Pouch & Glass Jars
                </span>
                <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg text-white border border-white/10">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C9982A]" /> Nationwide Delivery in Nepal
                </span>
              </div>
            </div>

            {/* Quick Action Download Box */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 sm:p-6 border border-[#C9982A]/30 shadow-2xl flex flex-col gap-3 lg:min-w-[340px]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#C9982A] text-[#1B3D2F] flex items-center justify-center shrink-0 shadow-lg">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="font-heading font-bold text-white text-base leading-snug">Official Printables</h2>
                  <p className="text-xs text-white/70">Official Master Magazine & Flyer</p>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-1">
                <a
                  href="/Nature_Mud_Product_Catalog.pdf"
                  download="NaturesMud_Himalayan_Master_Magazine_Catalog_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#C9982A] to-[#D4AF37] hover:from-[#B88720] hover:to-[#C9982A] text-[#1B3D2F] font-heading font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer active:scale-98"
                >
                  <Download className="w-4 h-4" />
                  Download Magazine Catalog (PDF)
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setMagazineViewMode('visual');
                    setIsMagazineModalOpen(true);
                  }}
                  className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-xl bg-white/20 hover:bg-white/30 text-white border border-white/30 font-semibold text-xs transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#F4E8C1]" /> Read Magazine Online
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPosterZoomMode('fit-width');
                    setIsPosterModalOpen(true);
                  }}
                  className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white/90 border border-white/20 font-semibold text-xs transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-[#C9982A]" /> View Master Flyer Poster
                </button>

                <a
                  href={`https://wa.me/9779713888002?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2 px-4 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] border border-[#25D366]/40 font-semibold text-xs transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> Wholesale & Dealer Support
                </a>
              </div>
            </div>
          </div>

          {/* Active Free Delivery & Pink Salt Offer Banner on Master Catalog Page */}
          <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#143025] via-[#1f4831] to-[#1a3826] p-4 sm:p-5 text-white border-2 border-emerald-400/50 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-300 text-[#143025] text-[10px] font-black uppercase tracking-wider mb-1">
                🚚 Storewide Offers Active Now
              </span>
              <p className="font-heading text-base sm:text-xl font-black text-emerald-100">
                🚚 Free Delivery Over Rs. 3,000 · 🧂 Free Pink Salt (200 GM) Over Rs. 5,000+
              </p>
            </div>
            <Link
              href="/offers"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-300 to-amber-400 text-[#143025] font-heading font-black text-xs uppercase tracking-wider shadow-md hover:brightness-110 transition-all"
            >
              View Offers &rarr;
            </Link>
          </div>
        </div>
      </header>

      {/* ── TOP HERO PUBLICATION BANNER: AUTHENTICITY ON EVERY TABLE ── */}
      <section className="bg-gradient-to-b from-[#142E23] via-[#1B3D2F] to-[#12281E] border-b border-[#C9982A]/30 py-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9982A]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/5 backdrop-blur-md rounded-3xl border border-[#C9982A]/40 p-6 sm:p-8 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Image container with zoom */}
              <div className="lg:col-span-6 relative">
                <div
                  onClick={() => setIsCoverModalOpen(true)}
                  className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#C9982A]/50 bg-stone-900 group cursor-pointer"
                >
                  <img
                    src="/images/posters/authenticity-on-every-table.jpg"
                    alt="Authenticity On Every Table - Nature's Mud 2026 Master Magazine Cover"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 bg-[#1B3D2F]/95 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xl flex items-center gap-2 transition-opacity">
                      <Maximize2 className="w-4 h-4 text-[#C9982A]" /> Zoom Cover Photo
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Narrative & Action buttons */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9982A] text-[#1B3D2F] text-xs font-extrabold uppercase tracking-wider">
                    <Leaf className="w-3.5 h-3.5" /> 2026 Master Magazine Cover
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-emerald-300 text-xs font-semibold border border-white/15">
                    8-Page Edition
                  </span>
                </div>

                <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight">
                  Authenticity On Every Table
                </h2>

                <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                  Our pure Himalayan whole food collection on the family table: Wild Dried Blueberries, Beetroot Powder, Crisp Dehydrated Apple, Pure Dates Powder, Ancient Pink Salt &amp; Cold-Pressed Virgin Coconut Oil.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      setMagazineViewMode('visual');
                      setIsMagazineModalOpen(true);
                    }}
                    className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#C9982A] to-[#D9A441] hover:from-[#B88720] hover:to-[#C9982A] text-[#1B3D2F] font-heading font-extrabold text-xs sm:text-sm shadow-lg hover:shadow-xl transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                  >
                    <BookOpen className="w-4 h-4" /> Read 8-Page Magazine Online
                  </button>
                  <a
                    href="/Nature_Mud_Product_Catalog.pdf"
                    download="NaturesMud_Himalayan_Master_Magazine_Catalog_2026.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 font-heading font-bold text-xs sm:text-sm transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#C9982A]" />
                    Save Magazine PDF
                  </a>
                  <button
                    onClick={() => setIsCoverModalOpen(true)}
                    className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white/90 text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4 text-[#C9982A]" /> Zoom Cover
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VIEW TABS & FILTER BAR ── */}
      <section className="sticky top-16 lg:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* View Mode Buttons */}
          <div className="flex items-center bg-[#F4EFE6] p-1 rounded-xl border border-amber-900/10">
            <button
              onClick={() => setActiveTab('flyer')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-heading font-bold transition-all ${
                activeTab === 'flyer'
                  ? 'bg-[#1B3D2F] text-white shadow-sm'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-[#C9982A]" /> Catalog Flyer View
            </button>
            <button
              onClick={() => setActiveTab('poster')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-heading font-bold transition-all ${
                activeTab === 'poster'
                  ? 'bg-[#1B3D2F] text-white shadow-sm'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#C9982A]" /> Magazine &amp; Flyer
            </button>
            <button
              onClick={() => setActiveTab('table')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-heading font-bold transition-all ${
                activeTab === 'table'
                  ? 'bg-[#1B3D2F] text-white shadow-sm'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              <List className="w-3.5 h-3.5 text-[#C9982A]" /> Master Price Table
            </button>
          </div>

          {/* Quick Search */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by name or ingredient..."
              className="w-full pl-10 pr-4 py-1.5 text-xs sm:text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#1B3D2F] focus:ring-1 focus:ring-[#1B3D2F] outline-none transition-all placeholder:text-gray-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600 bg-gray-200 rounded-full w-4 h-4 flex items-center justify-center"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── MAIN CONTENT AREA ── */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* ========================================================= */}
        {/* TAB 1: EXACT CATALOG FLYER VIEW (Categorized 5 Sections) */}
        {/* ========================================================= */}
        {activeTab === 'flyer' && (
          <div className="space-y-12">
            {/* Introductory notice */}
            <div className="bg-[#FAF7F0] border border-[#C9982A]/40 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1B3D2F] text-[#C9982A] flex items-center justify-center shrink-0">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-gray-900 text-sm sm:text-base">
                    Master 5-Section Catalog Layout
                  </h3>
                  <p className="text-xs text-gray-600">
                    Organized exactly according to the NaturesMud 2026 Master Flyer with certified official MRP.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => {
                    setPosterZoomMode('fit-width');
                    setIsPosterModalOpen(true);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-gray-50 text-[#1B3D2F] border border-gray-300 text-xs font-semibold shadow-sm transition-all"
                >
                  Inspect Full Poster
                </button>
                <a
                  href="/Nature_Mud_Product_Catalog.pdf"
                  download="NaturesMud_Himalayan_Master_Magazine_Catalog_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-[#1B3D2F] hover:bg-[#2D5A27] text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#C9982A]" />
                  Magazine PDF
                </a>
              </div>
            </div>

            {/* Loop through each of the 5 Catalog Flyer Sections */}
            {effectiveCatalogSections.map((sec, secIdx) => {
              // Gather products belonging to this section
              const secProducts = sec.productIds
                .map((id) => productMap.get(id))
                .filter((p): p is Product => Boolean(p))
                .filter((p) => {
                  if (!searchQuery.trim()) return true;
                  return (
                    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    p.category.toLowerCase().includes(searchQuery.toLowerCase())
                  );
                });

              if (secProducts.length === 0) return null;

              return (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="bg-white rounded-3xl border border-gray-200/90 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md"
                >
                  {/* Section Top Header Banner */}
                  <div className="bg-gradient-to-r from-[#1B3D2F] via-[#244A39] to-[#1B3D2F] text-white p-5 sm:p-6 relative overflow-hidden">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                      <div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C9982A]/20 border border-[#C9982A]/40 text-[#F4E8C1] text-[11px] font-bold uppercase tracking-wider mb-1.5">
                          <Sparkles className="w-3 h-3 text-[#C9982A]" /> {sec.badge}
                        </div>
                        <h2 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-3xl text-white tracking-wide">
                          {sec.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#F4E8C1] font-semibold tracking-wider uppercase mt-0.5">
                          {sec.subtitle}
                        </p>
                        <p className="text-xs text-white/75 mt-1.5 max-w-2xl">{sec.tagline}</p>
                      </div>

                      <div className="shrink-0 flex items-center gap-2">
                        <span className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20 text-xs font-heading font-semibold text-white tracking-wide">
                          Master Collection
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Section Content: Table + Product Cards */}
                  <div className="p-4 sm:p-6 lg:p-8 space-y-6">
                    {/* Official Catalog Table */}
                    <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm bg-white">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-[#2D5A27] text-white text-[11px] sm:text-xs font-heading uppercase tracking-wider">
                            <th className="py-3 px-3.5 text-center w-12">SN</th>
                            <th className="py-3 px-4">Product</th>
                            <th className="py-3 px-4 text-center">Qty / Weight</th>
                            <th className="py-3 px-4">Packing</th>
                            <th className="py-3 px-4 text-right">Official MRP</th>
                            <th className="py-3 px-4 text-center">Quick Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-xs sm:text-sm text-gray-700">
                          {secProducts.map((p, rowIdx) => {
                            const isAdded = addedSlug === p.slug;
                            const mrpPrice = p.mrp || p.compareAtPrice || p.price;
                            const isDiscounted = p.compareAtPrice && p.compareAtPrice > p.price;

                            return (
                              <tr
                                key={p.slug}
                                className={`hover:bg-[#F9F7F2] transition-colors ${
                                  rowIdx % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'
                                }`}
                              >
                                <td className="py-3.5 px-3.5 font-bold text-center text-gray-500">
                                  {rowIdx + 1}
                                </td>
                                <td className="py-3.5 px-4">
                                  <Link
                                    href={`/products/${p.slug}`}
                                    className="flex items-center gap-3 group"
                                  >
                                    <div className="relative w-11 h-11 rounded-lg overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
                                      <Image
                                        src={resolveImageUrl(p.image)}
                                        alt={p.name}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform"
                                      />
                                    </div>
                                    <div>
                                      <div className="font-heading font-bold text-gray-900 group-hover:text-[#2D5A27] transition-colors text-sm">
                                        {p.name}
                                      </div>
                                      <div className="text-[11px] text-gray-500 line-clamp-1">
                                        {p.shortDescription || p.description}
                                      </div>
                                    </div>
                                  </Link>
                                </td>
                                <td className="py-3.5 px-4 text-center font-mono font-bold text-gray-800">
                                  {getDisplayWeight(p.weight, p.slug)}
                                </td>
                                <td className="py-3.5 px-4 text-gray-600 font-medium">
                                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-gray-100 border border-gray-200 text-xs">
                                    {p.packing || 'Glass Jar'}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 text-right">
                                  <div className="font-heading font-black text-[#1B3D2F] text-base leading-tight">
                                    Rs. {p.price}
                                  </div>
                                  {isDiscounted && (
                                    <div className="text-[11px] text-gray-400 line-through">
                                      MRP: Rs. {p.compareAtPrice}
                                    </div>
                                  )}
                                </td>
                                <td className="py-3.5 px-4 text-center">
                                  <div className="flex items-center justify-center gap-1.5">
                                    <button
                                      onClick={(e) => handleAddToCart(p, e)}
                                      className={`px-2.5 py-1.5 rounded-lg text-xs font-heading font-bold transition-all ${
                                        isAdded
                                          ? 'bg-emerald-600 text-white'
                                          : 'bg-[#FAF7F2] hover:bg-[#F2ECE1] text-[#143020] border border-gray-200 shadow-xs'
                                      }`}
                                      title="Add to Cart"
                                    >
                                      {isAdded ? (
                                        <span className="flex items-center gap-1">
                                          <Check className="w-3 h-3" /> Added
                                        </span>
                                      ) : (
                                        <span className="flex items-center gap-1">
                                          <ShoppingBag className="w-3 h-3" /> Add
                                        </span>
                                      )}
                                    </button>
                                    <button
                                      onClick={(e) => handleBuyNow(p, e)}
                                      className="px-2.5 py-1.5 rounded-lg text-xs font-heading font-black bg-gradient-to-r from-[#C9982A] to-[#D9A441] text-gray-950 hover:brightness-105 transition-all shadow-xs flex items-center gap-1 cursor-pointer"
                                      title="Buy Now (Instant Checkout)"
                                    >
                                      <Zap className="w-3 h-3 fill-current text-gray-950" />
                                      <span>Buy</span>
                                    </button>
                                    <Link
                                      href={`/products/${p.slug}`}
                                      className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-950 transition-colors"
                                      title="View Details"
                                    >
                                      <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    {/* Section Grid Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 pt-2">
                      {secProducts.map((prod) => {
                        const isAdded = addedSlug === prod.slug;
                        const isDiscounted = prod.compareAtPrice && prod.compareAtPrice > prod.price;

                        return (
                          <div
                            key={prod.slug}
                            className="group bg-[#FAF9F5] hover:bg-white rounded-2xl border border-gray-200 hover:border-[#2D5A27]/40 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden"
                          >
                            <Link
                              href={`/products/${prod.slug}`}
                              className="block relative aspect-[4/3] bg-gray-100 overflow-hidden"
                            >
                              <Image
                                src={resolveImageUrl(prod.image)}
                                alt={prod.name}
                                fill
                                sizes="(max-width: 640px) 100vw, 30vw"
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                              />

                              <div className="absolute top-2 left-2 flex flex-col gap-1">
                                <span className="bg-[#1B3D2F]/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                                  100% Pure
                                </span>
                              </div>

                              <div className="absolute bottom-2 left-2">
                                <span className="bg-white/90 backdrop-blur-sm text-[#1B3D2F] text-[10px] font-bold px-2 py-0.5 rounded border border-gray-200 shadow-sm">
                                  {prod.packing || 'Glass Jar'}
                                </span>
                              </div>
                            </Link>

                            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                              <div>
                                <Link href={`/products/${prod.slug}`}>
                                  <h3 className="font-heading font-bold text-gray-900 text-sm leading-snug group-hover:text-[#2D5A27] transition-colors line-clamp-1">
                                    {prod.name}
                                  </h3>
                                </Link>
                                <p className="mt-1 text-xs text-gray-500 line-clamp-2 leading-relaxed">
                                  {prod.shortDescription || prod.description}
                                </p>
                              </div>

                              <div className="pt-2 border-t border-gray-200/60">
                                <div className="flex items-center justify-between mb-2.5">
                                  <div>
                                    <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block">
                                      Official MRP
                                    </span>
                                    <span className="font-heading font-black text-[#1B3D2F] text-lg leading-tight">
                                      {formatPrice(prod.price)}
                                    </span>
                                  </div>

                                  {isDiscounted && (
                                    <span className="text-[11px] text-gray-400 line-through">
                                      Rs. {prod.compareAtPrice}
                                    </span>
                                  )}
                                </div>

                                <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                                  <button
                                    onClick={(e) => handleAddToCart(prod, e)}
                                    className={`flex items-center justify-center gap-1 py-2 px-2 rounded-xl text-xs font-heading font-bold transition-all border cursor-pointer active:scale-95 ${
                                      isAdded
                                        ? 'bg-emerald-600 text-white border-emerald-600'
                                        : 'bg-[#FAF7F2] hover:bg-[#F2ECE1] text-[#143020] border-ink/10'
                                    }`}
                                  >
                                    {isAdded ? (
                                      <>
                                        <Check className="w-3.5 h-3.5 text-white" />
                                        <span>Added!</span>
                                      </>
                                    ) : (
                                      <>
                                        <ShoppingBag className="w-3.5 h-3.5" />
                                        <span>Add</span>
                                      </>
                                    )}
                                  </button>

                                  <button
                                    onClick={(e) => handleBuyNow(prod, e)}
                                    className="flex items-center justify-center gap-1 py-2 px-2 rounded-xl text-xs font-heading font-black bg-gradient-to-r from-[#C9982A] via-[#D9A441] to-[#B88720] hover:brightness-105 text-gray-950 transition-all shadow-xs cursor-pointer active:scale-95"
                                  >
                                    <Zap className="w-3.5 h-3.5 fill-current text-gray-950" />
                                    <span>Buy Now</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: OFFICIAL MAGAZINE & FLYER POSTER SHOWCASE         */}
        {/* ========================================================= */}
        {activeTab === 'poster' && (
          <div className="space-y-8">
            {/* Top Intro Banner */}
            <div className="bg-gradient-to-r from-[#142E23] via-[#1B3D2F] to-[#12281E] rounded-3xl p-6 sm:p-8 text-white border border-[#C9982A]/30 shadow-xl text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#C9982A]/10 rounded-full blur-3xl pointer-events-none" />
              <div className="max-w-2xl mx-auto relative z-10">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C9982A]/20 border border-[#C9982A]/40 text-[#F4E8C1] text-xs font-bold uppercase tracking-wider mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#C9982A]" /> Official 2026 Master Publications
                </span>
                <h2 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
                  Magazine Cover &amp; Master Product Flyer
                </h2>
                <p className="text-xs sm:text-sm text-emerald-100/80 mt-2.5 max-w-xl mx-auto leading-relaxed">
                  View the official 8-page luxury magazine edition showcasing our authentic Himalayan superfoods lineup, or inspect the comprehensive single-sheet master product flyer.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
                  <button
                    onClick={() => {
                      setMagazineViewMode('visual');
                      setIsMagazineModalOpen(true);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C9982A] to-[#D9A441] hover:from-[#B88720] hover:to-[#C9982A] text-[#1B3D2F] text-xs sm:text-sm font-heading font-extrabold shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                  >
                    <BookOpen className="w-4 h-4" /> Read 8-Page Magazine Online
                  </button>
                  <a
                    href="/Nature_Mud_Product_Catalog.pdf"
                    download="NaturesMud_Himalayan_Master_Magazine_Catalog_2026.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#C9982A]" />
                    Download Magazine PDF (8 Pages)
                  </a>
                  <button
                    onClick={() => {
                      setPosterZoomMode('fit-width');
                      setIsPosterModalOpen(true);
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#0E1F18]/80 hover:bg-[#0E1F18] text-white border border-[#C9982A]/40 text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Eye className="w-4 h-4 text-[#C9982A]" /> View Master Flyer
                  </button>
                </div>
              </div>
            </div>

            {/* Showcase Grid: Magazine Cover & Printable Flyer */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* CARD 1: OFFICIAL 2026 MAGAZINE COVER */}
              <div className="bg-white rounded-3xl border-2 border-[#C9982A]/30 p-6 sm:p-7 shadow-xl hover:shadow-2xl transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#1B3D2F] text-[#F4E8C1] text-xs font-bold uppercase tracking-wider">
                      <Leaf className="w-3.5 h-3.5 text-[#C9982A]" /> Authenticity On Every Table
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                      Master Magazine Cover
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-gray-900">
                    Authenticity On Every Table
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1.5 leading-relaxed">
                    Featuring our pure Himalayan collection on the family table: Wild Dried Blueberries, Beetroot Powder, Dehydrated Apple, Dates Powder, Himalayan Pink Salt &amp; Virgin Coconut Oil.
                  </p>

                  {/* Magazine Cover Image Container */}
                  <div
                    onClick={() => setIsCoverModalOpen(true)}
                    className="relative mt-5 rounded-2xl overflow-hidden border border-gray-200 shadow-lg cursor-pointer group bg-[#FBF9F4] aspect-[16/9] flex items-center justify-center"
                  >
                    <img
                      src="/images/posters/authenticity-on-every-table.jpg"
                      alt="Authenticity On Every Table - Nature's Mud 2026 Magazine Cover"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 bg-[#1B3D2F]/95 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xl flex items-center gap-2 transition-opacity">
                        <Maximize2 className="w-4 h-4 text-[#C9982A]" /> Zoom Cover Photo
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card 1 Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-5 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => setIsCoverModalOpen(true)}
                    className="px-3 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5 text-[#1B3D2F]" /> Zoom Cover
                  </button>
                  <button
                    onClick={() => {
                      setMagazineViewMode('visual');
                      setIsMagazineModalOpen(true);
                    }}
                    className="px-3 py-2.5 rounded-xl bg-[#1B3D2F] hover:bg-[#25523F] text-white text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#C9982A]" /> Read Online
                  </button>
                  <a
                    href="/Nature_Mud_Product_Catalog.pdf"
                    download="NaturesMud_Himalayan_Master_Magazine_Catalog_2026.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2.5 rounded-xl bg-gradient-to-r from-[#C9982A] to-[#D9A441] hover:brightness-105 text-[#1B3D2F] text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> PDF Edition
                  </a>
                </div>
              </div>

              {/* CARD 2: OFFICIAL 2026 MASTER PRODUCT FLYER */}
              <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-xl hover:shadow-2xl transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F4EFE6] text-[#8B6B1B] text-xs font-bold uppercase tracking-wider">
                      <Layers className="w-3.5 h-3.5 text-[#C9982A]" /> Master Product Flyer
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[11px] font-bold">
                      Printable Poster
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-gray-900">
                    NaturesMud 2026 Product Flyer
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1.5 leading-relaxed">
                    Single-sheet master catalog flyer with complete product specifications, active retail prices, grammages, and verified customer benefits for wholesale and retail display.
                  </p>

                  {/* Flyer Image Container */}
                  <div
                    onClick={() => {
                      setPosterZoomMode('fit-width');
                      setIsPosterModalOpen(true);
                    }}
                    className="relative mt-5 rounded-2xl overflow-hidden border border-gray-200 shadow-lg cursor-pointer group bg-[#F8F5EE] aspect-[4/4] sm:aspect-[4/3] flex items-center justify-center"
                  >
                    <img
                      src="/official-product-catalog.jpg"
                      alt="NaturesMud Official Product Catalog 2026"
                      className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 bg-[#1B3D2F]/95 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-xl flex items-center gap-2 transition-opacity">
                        <Maximize2 className="w-4 h-4 text-[#C9982A]" /> Zoom Flyer Poster
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card 2 Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-5 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => {
                      setPosterZoomMode('fit-width');
                      setIsPosterModalOpen(true);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#1B3D2F] hover:bg-[#25523F] text-white text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5 text-[#C9982A]" /> Zoom Fullscreen
                  </button>
                  <a
                    href="/official-product-catalog.jpg"
                    download="Natures_Mud_Official_Product_Catalog.jpg"
                    className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-bold border border-gray-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#1B3D2F]" /> Download Poster JPG
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: CONSOLIDATED MASTER PRICE TABLE (Filterable)      */}
        {/* ========================================================= */}
        {activeTab === 'table' && (
          <div className="space-y-6">
            {/* Table Filters Toolbar */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
                <span className="text-xs font-bold text-gray-400 uppercase mr-1 shrink-0">Category:</span>
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === 'all'
                      ? 'bg-[#1B3D2F] text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  All Superfoods
                </button>
                {categories.map((c) => (
                  <button
                    key={c.slug}
                    onClick={() => setSelectedCategory(c.slug)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                      selectedCategory === c.slug
                        ? 'bg-[#1B3D2F] text-white shadow-sm'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>

              {/* Sort selector */}
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-gray-400 font-semibold uppercase">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="text-xs bg-gray-50 border border-gray-200 text-gray-700 py-1.5 px-3 rounded-xl focus:border-[#1B3D2F] outline-none"
                >
                  <option value="default">Featured Master Catalog Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="mrp">Highest MRP</option>
                </select>
              </div>
            </div>

            {/* Big Table */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#1B3D2F] text-white text-xs font-heading uppercase tracking-wider">
                      <th className="py-3.5 px-4 text-center w-12">SN</th>
                      <th className="py-3.5 px-4">Product Name</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4 text-center">Weight / Qty</th>
                      <th className="py-3.5 px-4">Packaging Type</th>
                      <th className="py-3.5 px-4 text-right">Official MRP</th>
                      <th className="py-3.5 px-4 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-xs sm:text-sm text-gray-700">
                    {filteredProducts.map((p, idx) => {
                      const isAdded = addedSlug === p.slug;
                      return (
                        <tr
                          key={p.slug}
                          className={`hover:bg-[#F8F6F0] transition-colors ${
                            idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                          }`}
                        >
                          <td className="py-3 px-4 font-bold text-center text-gray-500">{idx + 1}</td>
                          <td className="py-3 px-4">
                            <Link href={`/products/${p.slug}`} className="flex items-center gap-3 group">
                              <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
                                <Image
                                  src={resolveImageUrl(p.image)}
                                  alt={p.name}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <div>
                                <div className="font-heading font-bold text-gray-900 group-hover:text-[#2D5A27] transition-colors">
                                  {p.name}
                                </div>
                                <div className="text-[11px] text-gray-400 line-clamp-1">{p.shortDescription}</div>
                              </div>
                            </Link>
                          </td>
                          <td className="py-3 px-4">
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-[#2D5A27] border border-emerald-200/60">
                              {p.category}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-center font-mono font-semibold text-gray-800">
                            {getDisplayWeight(p.weight, p.slug)}
                          </td>
                          <td className="py-3 px-4 font-medium text-gray-600">{p.packing || 'Glass Jar'}</td>
                          <td className="py-3 px-4 text-right font-heading font-black text-[#2D5A27] text-base">
                            Rs. {p.price}
                          </td>
                          <td className="py-3 px-4 text-center">
                            <button
                              onClick={(e) => handleAddToCart(p, e)}
                              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                isAdded
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#1B3D2F] hover:bg-[#2D5A27] text-white shadow-sm'
                              }`}
                            >
                              {isAdded ? 'Added' : 'Add'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── BOTTOM WHOLESALE & DEALER SUPPORT BANNER ── */}
        <section className="mt-14 bg-gradient-to-br from-[#1B3D2F] to-[#122B20] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl border border-[#C9982A]/30">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#C9982A]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C9982A]/20 border border-[#C9982A]/40 text-[#F4E8C1] text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#C9982A]" /> Institutional & Dealer Support
            </div>

            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
              Need wholesale pricing, dealer distribution or printed catalogs?
            </h2>

            <p className="mt-3 text-sm sm:text-base text-white/80 leading-relaxed">
              NaturesMud supplies lab-certified superfoods and dehydrated fruits to retail stores, holistic wellness centers,
              ayurvedic pharmacies, sports gyms, and hospitality partners nationwide across Nepal.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="/Nature_Mud_Product_Catalog.pdf"
                download="NaturesMud_Himalayan_Master_Magazine_Catalog_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#C9982A] to-[#D4AF37] hover:from-[#B88720] hover:to-[#C9982A] text-[#1B3D2F] font-heading font-bold text-sm shadow-lg transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Magazine Catalog (PDF)
              </a>
              <button
                onClick={() => {
                  setMagazineViewMode('visual');
                  setIsMagazineModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-[#C9982A]/40 font-heading font-bold text-sm shadow transition-all cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#C9982A]" /> Read Magazine Online
              </button>

              <a
                href={`https://wa.me/9779713888002?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" /> Chat on WhatsApp (+977-9713888002)
              </a>

              <Link
                href="/wholesale"
                className="inline-flex items-center gap-1.5 text-xs text-[#F4E8C1] hover:underline font-semibold"
              >
                View Wholesale Terms & Inquiries <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ── FULLSCREEN MASTER FLYER POSTER MODAL ── */}
      <AnimatePresence>
        {isPosterModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4"
            onClick={() => setIsPosterModalOpen(false)}
          >
            <div
              className="relative max-w-6xl max-h-[96vh] w-full bg-[#10241A] rounded-2xl overflow-hidden shadow-2xl flex flex-col border border-[#C9982A]/40"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-3 sm:p-4 bg-[#0A1811] text-white flex flex-wrap items-center justify-between gap-3 border-b border-[#C9982A]/30">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#C9982A]/20 flex items-center justify-center border border-[#C9982A]/40 shrink-0">
                    <Leaf className="w-4 h-4 text-[#C9982A]" />
                  </div>
                  <div>
                    <span className="font-heading font-bold text-sm sm:text-base block text-white leading-tight">
                      Nature&apos;s Mud 2026 Master Product Catalog Flyer
                    </span>
                    <span className="text-[11px] text-[#F4E8C1]/80">
                      Official Certified Spec Sheet &bull; All 29 Single-Origin Himalayan Products
                    </span>
                  </div>
                </div>

                {/* Floating Zoom & Action Controls */}
                <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                  <div className="flex items-center bg-white/10 rounded-lg p-0.5 border border-white/15">
                    <button
                      type="button"
                      onClick={() => setPosterZoomMode('fit-width')}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                        posterZoomMode === 'fit-width'
                          ? 'bg-[#C9982A] text-[#1B3D2F]'
                          : 'text-white/80 hover:text-white'
                      }`}
                      title="Optimal readable width"
                    >
                      Fit Width
                    </button>
                    <button
                      type="button"
                      onClick={() => setPosterZoomMode('zoom-in')}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1 ${
                        posterZoomMode === 'zoom-in'
                          ? 'bg-[#C9982A] text-[#1B3D2F]'
                          : 'text-white/80 hover:text-white'
                      }`}
                      title="Zoom 150% for high-res detail"
                    >
                      <ZoomIn className="w-3 h-3" /> 150%
                    </button>
                    <button
                      type="button"
                      onClick={() => setPosterZoomMode('fit-height')}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                        posterZoomMode === 'fit-height'
                          ? 'bg-[#C9982A] text-[#1B3D2F]'
                          : 'text-white/80 hover:text-white'
                      }`}
                      title="Fit entire poster to screen height"
                    >
                      Fit Screen
                    </button>
                  </div>

                  <a
                    href="/official-product-catalog.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    title="Open full resolution in new tab"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#C9982A]" />
                    <span className="hidden sm:inline">New Tab</span>
                  </a>

                  <a
                    href="/official-product-catalog.jpg"
                    download="Natures_Mud_Master_Catalog_Flyer_2026.jpg"
                    className="p-1.5 px-3 rounded-lg bg-gradient-to-r from-[#C9982A] to-[#D9A441] text-[#1B3D2F] text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden xs:inline">Save JPG</span>
                  </a>

                  <button
                    onClick={() => {
                      setIsPosterModalOpen(false);
                      setPosterZoomMode('fit-width');
                    }}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-red-500/30 hover:text-red-300 text-white transition-colors cursor-pointer"
                    aria-label="Close flyer modal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Image Body with smooth vertical scroll & zoom */}
              <div className="overflow-y-auto overflow-x-auto flex-1 p-2 sm:p-6 bg-black/60 flex justify-center items-start">
                <div
                  className={`transition-all duration-200 ${
                    posterZoomMode === 'fit-width'
                      ? 'w-full max-w-4xl mx-auto'
                      : posterZoomMode === 'zoom-in'
                      ? 'w-[1500px] max-w-none'
                      : 'max-h-[80vh] w-auto mx-auto'
                  }`}
                >
                  <img
                    src="/official-product-catalog.jpg"
                    alt="NaturesMud Official Master Product Catalog 2026"
                    className="w-full h-auto object-contain rounded-xl shadow-2xl border border-white/10 cursor-pointer"
                    onClick={() =>
                      setPosterZoomMode((m) => (m === 'fit-width' ? 'zoom-in' : 'fit-width'))
                    }
                    title="Click image to toggle 150% zoom"
                  />
                </div>
              </div>

              {/* Modal Footer with quick wholesale note */}
              <div className="p-2.5 sm:p-3 bg-[#0A1811] border-t border-[#C9982A]/20 flex flex-wrap items-center justify-between text-xs text-white/80">
                <span className="text-[11px] text-[#F4E8C1]">
                  Official B2B Spec Flyer &bull; Click image to toggle 150% zoom
                </span>
                <a
                  href={`https://wa.me/9779713888002?text=Hello%20Nature's%20Mud!%20I%20have%20reviewed%20the%20Master%20Flyer%20Poster.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#25D366] hover:underline font-semibold flex items-center gap-1"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Wholesale Support (+977-9713888002)
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FULLSCREEN MAGAZINE COVER MODAL ── */}
      <AnimatePresence>
        {isCoverModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setIsCoverModalOpen(false)}
          >
            <div
              className="relative max-w-4xl max-h-[90vh] w-full bg-[#1B3D2F] rounded-2xl overflow-hidden shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-4 bg-[#142E23] text-white flex items-center justify-between border-b border-[#C9982A]/30">
                <div className="flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-[#C9982A]" />
                  <span className="font-heading font-bold text-sm">
                    Nature&apos;s Mud 2026 Master Magazine Cover
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setIsCoverModalOpen(false);
                      setMagazineViewMode('visual');
                      setIsMagazineModalOpen(true);
                    }}
                    className="p-1.5 px-3 rounded-lg bg-[#C9982A] hover:bg-[#B88720] text-[#1B3D2F] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> Read 8-Page Magazine
                  </button>
                  <a
                    href="/images/posters/magazine-cover.jpg"
                    download="Natures_Mud_Magazine_Cover_2026.jpg"
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" /> Save Cover
                  </a>
                  <button
                    onClick={() => setIsCoverModalOpen(false)}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Modal Image Body with scroll */}
              <div className="overflow-y-auto p-4 flex items-center justify-center bg-black/40">
                <img
                  src="/images/posters/authenticity-on-every-table.jpg"
                  alt="Nature's Mud 2026 Master Magazine Cover"
                  className="max-h-[80vh] w-auto object-contain rounded-lg shadow-xl"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── INTERACTIVE LUXURY MAGAZINE READER MODAL (MOBILE FRIENDLY) ── */}
      <AnimatePresence>
        {isMagazineModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6"
            onClick={() => setIsMagazineModalOpen(false)}
          >
            <div
              className="relative max-w-5xl max-h-[96vh] w-full bg-[#10241A] rounded-2xl overflow-hidden shadow-2xl border border-[#C9982A]/40 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="p-3 sm:p-4 bg-[#0A1811] text-white flex flex-wrap items-center justify-between gap-3 border-b border-[#C9982A]/30">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#C9982A]/20 flex items-center justify-center border border-[#C9982A]/40 shrink-0">
                    <BookOpen className="w-4 h-4 text-[#C9982A]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-heading font-bold text-sm sm:text-base text-white">
                        Nature&apos;s Mud 2026 Master Magazine
                      </h3>
                      <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#C9982A] text-[#1B3D2F]">
                        8 Pages &bull; Master Edition
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 hidden xs:block">
                      Official Ayurvedic &amp; Himalayan Superfood Portfolio
                    </p>
                  </div>
                </div>

                {/* View Mode Toggle: Visual Pages (Mobile) vs PDF Viewer */}
                <div className="flex items-center bg-white/10 rounded-lg p-0.5 border border-white/15">
                  <button
                    type="button"
                    onClick={() => setMagazineViewMode('visual')}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1 ${
                      magazineViewMode === 'visual'
                        ? 'bg-[#C9982A] text-[#1B3D2F]'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-3 h-3" /> Visual Pages
                  </button>
                  <button
                    type="button"
                    onClick={() => setMagazineViewMode('pdf')}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1 ${
                      magazineViewMode === 'pdf'
                        ? 'bg-[#C9982A] text-[#1B3D2F]'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    <Monitor className="w-3 h-3" /> PDF Viewer
                  </button>
                </div>

                {/* Direct Action Links */}
                <div className="flex items-center gap-2">
                  <a
                    href="/Nature_Mud_Product_Catalog.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 sm:px-3 sm:py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    title="Open in new window"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#C9982A]" />
                    <span className="hidden sm:inline">Open Full PDF</span>
                  </a>

                  <a
                    href="/Nature_Mud_Product_Catalog.pdf"
                    download="NaturesMud_Himalayan_Master_Magazine_Catalog_2026.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-[#C9982A] to-[#D9A441] text-[#1B3D2F] font-heading font-bold text-xs flex items-center gap-1.5 transition-all shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden xs:inline">Save PDF</span>
                  </a>

                  <button
                    onClick={() => setIsMagazineModalOpen(false)}
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-red-500/30 hover:text-red-300 text-white transition-colors cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Modal Body: Either Visual Pages or Embedded PDF */}
              {magazineViewMode === 'visual' ? (
                <div className="relative flex-1 w-full bg-[#0A1811] overflow-y-auto p-3 sm:p-6 flex flex-col items-center">
                  {/* Page Switcher Bar */}
                  <div className="flex items-center justify-center gap-2 mb-4 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setMagazinePage(1)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-heading font-bold transition-all ${
                        magazinePage === 1
                          ? 'bg-[#C9982A] text-[#1B3D2F] shadow-md'
                          : 'bg-white/10 text-white/80 hover:bg-white/20'
                      }`}
                    >
                      Cover: Authenticity on Every Table
                    </button>
                    <button
                      type="button"
                      onClick={() => setMagazinePage(2)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-heading font-bold transition-all ${
                        magazinePage === 2
                          ? 'bg-[#C9982A] text-[#1B3D2F] shadow-md'
                          : 'bg-white/10 text-white/80 hover:bg-white/20'
                      }`}
                    >
                      Master Flyer &amp; Product Spec Sheet
                    </button>
                  </div>

                  {magazinePage === 1 ? (
                    <div className="w-full max-w-3xl space-y-4">
                      <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-[#C9982A]/40 bg-stone-950">
                        <img
                          src="/images/posters/authenticity-on-every-table.jpg"
                          alt="Authenticity On Every Table - Nature's Mud 2026 Master Magazine Cover"
                          className="w-full h-auto object-contain"
                        />
                      </div>
                      <div className="bg-white/5 rounded-2xl p-4 sm:p-5 border border-white/10 text-center space-y-2">
                        <h4 className="font-heading font-bold text-white text-base sm:text-lg">
                          Authenticity On Every Table
                        </h4>
                        <p className="text-xs sm:text-sm text-white/75 max-w-xl mx-auto">
                          Our master collection brings pure single-origin botanicals directly from high-altitude Himalayan valleys to family tables across Nepal and beyond.
                        </p>
                        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                          <button
                            type="button"
                            onClick={() => setMagazinePage(2)}
                            className="px-4 py-2 rounded-xl bg-[#C9982A] text-[#1B3D2F] text-xs font-bold shadow-md hover:bg-[#D4AF37] transition-all"
                          >
                            Next: View Master Flyer Sheet &rarr;
                          </button>
                          <a
                            href="/Nature_Mud_Product_Catalog.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 rounded-xl bg-white/15 text-white text-xs font-semibold hover:bg-white/25 transition-all"
                          >
                            Open Full 8-Page PDF
                          </a>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full max-w-4xl space-y-4">
                      <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-[#C9982A]/40 bg-stone-950">
                        <img
                          src="/official-product-catalog.jpg"
                          alt="Nature's Mud 2026 Master Flyer & Complete Spec Sheet"
                          className="w-full h-auto object-contain"
                        />
                      </div>
                      <div className="bg-white/5 rounded-2xl p-4 sm:p-5 border border-white/10 text-center space-y-2">
                        <h4 className="font-heading font-bold text-white text-base sm:text-lg">
                          2026 Master Product Catalog Flyer
                        </h4>
                        <p className="text-xs sm:text-sm text-white/75 max-w-xl mx-auto">
                          Complete 29-product compendium with official MRP, packaging specifications, weights, and health benefits.
                        </p>
                        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                          <button
                            type="button"
                            onClick={() => setMagazinePage(1)}
                            className="px-4 py-2 rounded-xl bg-white/15 text-white text-xs font-semibold hover:bg-white/25 transition-all"
                          >
                            &larr; Back to Cover
                          </button>
                          <a
                            href="/Nature_Mud_Product_Catalog.pdf"
                            download="NaturesMud_Himalayan_Master_Magazine_Catalog_2026.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 rounded-xl bg-[#C9982A] text-[#1B3D2F] text-xs font-bold shadow-md hover:bg-[#D4AF37] transition-all"
                          >
                            Download Full 8-Page PDF
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="relative flex-1 w-full bg-[#1A1A1A] min-h-[500px] h-[75vh] flex flex-col">
                  {/* Notice for mobile users if iframe doesn't load */}
                  <div className="bg-[#C9982A]/15 border-b border-[#C9982A]/30 px-4 py-2 text-center text-xs text-[#F4E8C1] flex flex-wrap items-center justify-center gap-2">
                    <span>Mobile device or tablet? If your browser does not render PDF frames:</span>
                    <a
                      href="/Nature_Mud_Product_Catalog.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-bold text-white hover:text-[#C9982A]"
                    >
                      Tap here to open full PDF
                    </a>
                    <span>or switch to</span>
                    <button
                      type="button"
                      onClick={() => setMagazineViewMode('visual')}
                      className="underline font-bold text-[#C9982A]"
                    >
                      Visual Pages
                    </button>
                  </div>
                  <iframe
                    src="/Nature_Mud_Product_Catalog.pdf#toolbar=1&navpanes=1&view=FitH"
                    className="w-full flex-1 border-0"
                    title="Natures Mud Magazine Catalog"
                  />
                </div>
              )}

              {/* Modal Footer */}
              <div className="p-3 bg-[#0A1811] border-t border-[#C9982A]/20 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-300">
                <div className="flex items-center gap-2">
                  <Leaf className="w-3.5 h-3.5 text-[#C9982A]" />
                  <span>100% Himalayan Raw Ingredients &bull; Zero Additives &bull; Nepal Bureau Certified</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <span>Wholesale inquiries:</span>
                  <a
                    href="tel:+9779713888002"
                    className="text-[#C9982A] hover:underline"
                  >
                    +977-9713888002
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
