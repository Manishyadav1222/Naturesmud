'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  Tag,
  Share2,
  Sparkles,
  BookOpen,
  Check,
  ShoppingBag,
  ChevronDown,
  ShieldCheck,
  MessageCircle,
  Download,
  Copy,
  Smartphone,
  Quote,
  CheckCircle2,
} from 'lucide-react';
import BlogLanguageSwitcher from '@/components/BlogLanguageSwitcher';
import MotherCareInfographic from '@/components/MotherCareInfographic';
import VblogEpisodeStudio from '@/components/VblogEpisodeStudio';
import { blogTranslations, blogUiStrings } from '@/lib/data/blog-translations';
import { BlogPost } from '@/lib/types';
import { useCartStore } from '@/lib/store/cart-store';
import type { ExtendedBlogPost } from '@/lib/data/blogs-database';
import type { HybridStudioProfile, VideoSourceAnalysis } from '@/lib/data/hybrid-recipe-data';
import { products } from '@/lib/data/products';

interface BlogPostClientProps {
  post: ExtendedBlogPost | BlogPost | any;
  relatedPosts: (ExtendedBlogPost | BlogPost | any)[];
  hybridProfile?: HybridStudioProfile | null;
  videoAnalysis?: VideoSourceAnalysis | null;
}

export default function BlogPostClient({
  post,
  relatedPosts,
  hybridProfile,
  videoAnalysis,
}: BlogPostClientProps) {
  const [lang, setLang] = useState<'en' | 'np'>('en');
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [copiedQuoteId, setCopiedQuoteId] = useState<string | null>(null);
  const [selectedHeroIdx, setSelectedHeroIdx] = useState(0);
  const { addItem, openDrawer } = useCartStore();

  const handleDownload = async (imageUrl: string, title?: string, id?: string) => {
    if (id) setDownloadingId(id);
    try {
      const res = await fetch(imageUrl);
      const blob = await res.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      const cleanTitle = (title || 'naturesmud-wallpaper').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      a.download = `${cleanTitle}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(imageUrl, '_blank');
    } finally {
      if (id) setTimeout(() => setDownloadingId(null), 1200);
    }
  };

  const handleCopyQuote = (quoteText: string, id: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(quoteText);
      setCopiedQuoteId(id);
      setTimeout(() => setCopiedQuoteId(null), 2500);
    }
  };

  useEffect(() => {
    const saved = localStorage.getItem('naturesmud_blog_lang');
    if (saved === 'en' || saved === 'np') {
      setLang(saved);
    }
  }, []);

  const handleLanguageChange = (newLang: 'en' | 'np') => {
    setLang(newLang);
    localStorage.setItem('naturesmud_blog_lang', newLang);
  };

  const ui = blogUiStrings[lang];

  // Resolve current post based on active language
  const tr = blogTranslations[post.slug];
  const extPost = post as ExtendedBlogPost & {
    contentNp?: string[];
    keyTakeawaysNp?: string[];
    faqsNp?: { question: string; answer: string }[];
    galleryImages?: string[];
    infographic?: any;
  };
  const activeTitle = (lang === 'np' && (tr?.titleNp || extPost.titleNp)) ? (tr?.titleNp || extPost.titleNp || post.title) : post.title;
  const activeExcerpt = (lang === 'np' && (tr?.excerptNp || extPost.excerptNp)) ? (tr?.excerptNp || extPost.excerptNp || post.excerpt) : post.excerpt;
  const activeCategory = (lang === 'np' && (tr?.categoryNp || extPost.categoryNp)) ? (tr?.categoryNp || extPost.categoryNp || post.category || 'Superfoods & Wellness') : (post.category || 'Superfoods & Wellness');
  const activeAuthor = (lang === 'np' && (tr?.authorNp || extPost.authorNp)) ? (tr?.authorNp || extPost.authorNp || "NaturesMud Editorial & Kitchen Team") : "NaturesMud Editorial & Kitchen Team";
  const activeDate = (lang === 'np' && (tr?.dateNp || extPost.dateNp)) ? (tr?.dateNp || extPost.dateNp || post.date || 'Recent') : (post.date || 'Recent');
  const baseContent: string[] = Array.isArray(post.content) ? post.content : [post.content || ''];
  const npContent: string[] | undefined =
    Array.isArray(extPost.contentNp) && extPost.contentNp.length > 0
      ? extPost.contentNp
      : Array.isArray(tr?.contentNp) && tr.contentNp.length > 0
        ? tr.contentNp
        : undefined;
  const activeContent: string[] = lang === 'np' && npContent ? npContent : baseContent;
  const activeTags: string[] = (lang === 'np' && (tr?.tagsNp || extPost.tagsNp)) ? (tr?.tagsNp || extPost.tagsNp || post.tags || []) : (post.tags || ['organic nepal', 'himalayan nutrition', 'wellness']);

  // Extract / Synthesize Key Takeaways so EVERY current & upcoming post has high-impact takeaways
  const activeKeyTakeaways: string[] = (() => {
    const npTakeaways = extPost.keyTakeawaysNp || (tr as any)?.keyTakeawaysNp;
    if (lang === 'np' && Array.isArray(npTakeaways) && npTakeaways.length > 0) {
      return npTakeaways;
    }
    if (post.keyTakeaways && Array.isArray(post.keyTakeaways) && post.keyTakeaways.length > 0) {
      return post.keyTakeaways;
    }
    const points: string[] = [];
    if (activeExcerpt && activeExcerpt.trim().length > 15) {
      points.push(activeExcerpt);
    }
    const contentBullets = activeContent
      .filter((p: string) => p.startsWith('- ') || p.startsWith('* '))
      .map((p: string) => p.replace(/^[-*]\s*/, '').replace(/\*\*/g, '').trim())
      .filter((p: string) => p.length > 15)
      .slice(0, 2);

    if (contentBullets.length > 0) {
      points.push(...contentBullets);
    } else {
      points.push(
        "100% pure whole-food ingredients with zero artificial additives or preservatives.",
        "Gentle low-temperature dehydration (<45°C) preserves natural fiber, vitamins, and minerals."
      );
    }
    points.push("Airtight packaging with fast doorstep delivery across Kathmandu Valley and all 77 districts of Nepal.");
    return points.slice(0, 4);
  })();

  // Extract / Synthesize FAQs so EVERY post has interactive FAQ accordion & Google Schema
  const activeFaqs: { question: string; answer: string }[] = (() => {
    const npFaqs = extPost.faqsNp || (tr as any)?.faqsNp;
    if (lang === 'np' && Array.isArray(npFaqs) && npFaqs.length > 0) {
      return npFaqs;
    }
    if (post.faqs && Array.isArray(post.faqs) && post.faqs.length > 0) {
      return post.faqs;
    }
    return [
      {
        question: `What makes NaturesMud products 100% chemical-free?`,
        answer: `NaturesMud products are crafted from 100% pure whole-food ingredients with 0 additives, 0 preservatives, and zero artificial dyes.`
      },
      {
        question: `How are these superfoods processed to retain nutrients?`,
        answer: `Our botanical roots, superfood powders, and fruits are gently dehydrated below 45°C or vacuum freeze-dried with 0 additives and 0 preservatives.`
      },
      {
        question: `How should I consume and store this product daily?`,
        answer: `Keep the container tightly closed in a cool, dry cupboard away from direct sunlight and always use a dry spoon.`
      },
      {
        question: `How fast is doorstep delivery across Kathmandu and nationwide?`,
        answer: `We deliver within 24–48 hours across Kathmandu, Lalitpur, and Bhaktapur, and within 2–5 business days across all 77 districts of Nepal.`
      }
    ];
  })();

  // Look up exact canonical product from lib/data/products.ts so label name, weight, and price are 100% exact
  const activeFeaturedProduct = (() => {
    const targetSlug = post.featuredProductSlug || 'sweet-potato-powder';
    const found = products.find((p) => p.slug === targetSlug) || products.find((p) => p.slug === 'sweet-potato-powder')!;
    return {
      id: found.id,
      slug: found.slug,
      name: found.official_label_name || found.name,
      price: found.price,
      weight: found.weight,
      image: found.image || post.featuredProductImage || '/products/sweet-potato-powder-100g.jpg',
      images: Array.isArray(found.images) && found.images.length > 0 ? found.images : [found.image],
      description: found.shortDescription || '100% pure whole-food ingredient with 0 additives and 0 preservatives.'
    };
  })();

  // Build selectable gallery images for this blog post (post cover + galleryImages + featured product studio & lifestyle images)
  const blogGalleryImages = (() => {
    const raw: string[] = [];
    if (post.image) raw.push(post.image);
    if (Array.isArray(extPost.galleryImages)) {
      raw.push(...extPost.galleryImages);
    }
    if (Array.isArray(activeFeaturedProduct.images)) {
      raw.push(...activeFeaturedProduct.images);
    }
    const slugLower = (post.slug || '').toLowerCase();
    if (slugLower.includes('dates') || slugLower.includes('baby') || slugLower.includes('sugar')) {
      raw.push(
        '/images/lifestyle/dates-powder-healthy-sweetness.jpg',
        '/images/lifestyle/dates-powder-goodbye-sugar.jpg',
        '/images/lifestyle/dates-powder-holding-jar-1.jpg',
        '/images/lifestyle/dates-powder-store-shelf.jpg'
      );
    }
    if (slugLower.includes('beetroot')) {
      raw.push(
        '/images/lifestyle/beetroot-powder-ad.jpg',
        '/images/lifestyle/beetroot-powder-pink-bicycle.jpg',
        '/images/lifestyle/naturesmud-refreshing-trio-jars.jpg'
      );
    }
    if (slugLower.includes('freeze-dried') || slugLower.includes('avocado') || slugLower.includes('strawberry')) {
      raw.push(
        '/images/lifestyle/avocado-powder-holding-jar.jpg',
        '/images/lifestyle/strawberry-powder-holding-jar.jpg'
      );
    }
    if (slugLower.includes('dry-fruits') || slugLower.includes('trekking') || slugLower.includes('almond') || slugLower.includes('cashew') || slugLower.includes('monsoon')) {
      raw.push(
        '/images/lifestyle/cashews-floating-ad.jpg',
        '/images/lifestyle/raw-almonds-holding-jar.jpg',
        '/images/lifestyle/pistachios-holding-jar-1.jpg',
        '/images/lifestyle/dried-blueberries-holding-jar-1.jpg',
        '/images/lifestyle/dried-cranberries-holding-jar-1.jpg'
      );
    }
    if (slugLower.includes('chia') || slugLower.includes('seed') || slugLower.includes('pumpkin-seed')) {
      raw.push(
        '/images/lifestyle/pumpkin-seeds-power-poster.jpg',
        '/images/lifestyle/pumpkin-seeds-holding-jar-1.jpg'
      );
    }
    if (slugLower.includes('abc-powder') || slugLower.includes('abc-')) {
      raw.push(
        '/products/abc-powder.jpg',
        '/images/recipes/beetroot-smoothie-bowl.jpg',
        '/images/blog/himalayan-beetroot-nitric-oxide-stamina.jpg',
        '/images/combos/sports-nutrition-combo.jpg'
      );
    }
    if (slugLower.includes('kiwi')) {
      raw.push(
        '/products/posters/kiwi-chips-mountain-snack-2k.jpg',
        '/products/kiwi-chips.jpg',
        '/images/recipes/cranberries-yogurt-splash.jpg',
        '/images/blog/fresh-vs-dried-fruits-weight-loss.jpg',
        '/images/combos/healthy-snack-powder-combo.jpg'
      );
    }
    if (slugLower.includes('pumpkin-powder') || slugLower.includes('pharsi')) {
      raw.push(
        '/products/posters/pumpkin-powder-baby-kitchen-2k.jpg',
        '/products/pumpkin-powder.jpg',
        '/images/recipes/mixing-sweet-potato-powder.jpg',
        '/images/recipes/oatmeal-bowl-daily-routine.jpg',
        '/images/combos/baby-superfood-lineup.jpg'
      );
    }
    if (slugLower.includes('mix-berries') || slugLower.includes('mixed-berries')) {
      raw.push(
        '/products/dried-mix-berries.jpg',
        '/images/recipes/dried-mix-berries-parfait-bowl.jpg',
        '/images/recipes/cranberries-yogurt-splash.jpg',
        '/images/blog/diabetes-low-gi-berries-avocado-almonds.jpg',
        '/images/combos/healthy-snack-powder-combo.jpg'
      );
    }
    if (slugLower.includes('shilajit')) {
      raw.push('/products/nm-shilajit.jpg', '/images/recipes/himalayan-shilajit-copper-tonic.jpg');
    }
    if (slugLower.includes('figs') || slugLower.includes('anjeer')) {
      raw.push('/products/dry-figs-anjeer.jpg', '/images/recipes/dry-figs-anjeer-saffron-milk.jpg');
    }
    if (slugLower.includes('makhana') || slugLower.includes('fox-nuts')) {
      raw.push('/products/nm-makhana-jar.jpeg', '/images/recipes/makhana-spiced-crunch-bowl.jpg');
    }
    if (slugLower.includes('macadamia') || slugLower.includes('pistachio')) {
      raw.push('/products/nm-macadamia-jar.jpg', '/products/nm-pistachio-jar.jpg', '/images/recipes/macadamia-pistachio-nut-bark.jpg');
    }
    if (slugLower.includes('pineapple') || slugLower.includes('apple') || slugLower.includes('papaya') || slugLower.includes('mango')) {
      raw.push('/images/recipes/dehydrated-fruits-grazing-board.jpg');
    }
    if (slugLower.includes('cashew')) {
      raw.push('/products/cashew-jar-100g.jpg', '/images/recipes/cashew-crema-alfredo-bowl.jpg');
    }
    if (slugLower.includes('coconut-oil')) {
      raw.push('/products/virgin-coconut-oil-500ml.jpg', '/images/recipes/coconut-oil-jasmine-bowl.jpg');
    }
    if (slugLower.includes('black-salt') || slugLower.includes('pink-salt')) {
      raw.push('/products/himalayan-black-salt.jpg', '/products/himalayan-pink-salt.jpg');
    }
    if (slugLower.includes('amla') || slugLower.includes('prune') || slugLower.includes('banana')) {
      raw.push('/products/banana-powder.jpg', '/images/recipes/dates-powder-latte-porridge.jpg');
    }
    raw.push('/images/lifestyle/naturesmud-refreshing-trio-jars.jpg');
    return Array.from(new Set(raw.filter(Boolean))).slice(0, 8);
  })();

  const defaultWallpapers = blogGalleryImages.slice(0, 6).map((url, idx) => ({
    id: `w-${idx + 1}`,
    url,
    title: idx === 0
      ? `${activeTitle} — Official HD Visual`
      : `${activeFeaturedProduct.name} — Lifestyle & Studio View #${idx + 1}`,
    quote: idx === 0
      ? activeExcerpt
      : `${activeFeaturedProduct.name} (${activeFeaturedProduct.weight}) — 100% pure whole-food nutrition with 0 additives and 0 preservatives.`,
    aspectRatio: idx % 2 === 0 ? '4:5' : '1:1',
  }));

  const activeWallpapers = (post.wallpapers && Array.isArray(post.wallpapers) && post.wallpapers.length > 0)
    ? post.wallpapers
    : defaultWallpapers;

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(`*${activeTitle}*\n\nRead this complete guide from NaturesMud Nepal:\n${window.location.href}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleAddToCart = () => {
    addItem(
      {
        id: activeFeaturedProduct.id,
        slug: activeFeaturedProduct.slug,
        name: activeFeaturedProduct.name,
        price: activeFeaturedProduct.price,
        image: activeFeaturedProduct.image,
        weight: activeFeaturedProduct.weight,
        category: post.category || 'Superfood',
      },
      1
    );
    openDrawer();
  };

  // Generate Table of Contents from headings
  const headings = activeContent
    .filter((p: string) => p.startsWith('### ') || p.startsWith('## '))
    .map((p: string, idx: number) => ({
      id: `heading-${idx}`,
      title: p.replace(/^###?\s*/, ''),
    }));

  // Inline markdown formatter helper (bold, italic, links)
  const renderInlineMarkdown = (text: string) => {
    if (!text) return null;
    const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|\[.*?\]\(.*?\))/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
        return <strong key={idx} className="font-bold text-gray-900">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('*') && part.endsWith('*') && part.length >= 2 && !part.startsWith('**')) {
        return <em key={idx} className="italic text-gray-800">{part.slice(1, -1)}</em>;
      }
      const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
      if (linkMatch) {
        const isExternal = linkMatch[2].startsWith('http');
        return (
          <a
            key={idx}
            href={linkMatch[2]}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            className="text-[#2D5A27] font-semibold underline hover:text-[#1e3d1a] transition-colors"
          >
            {linkMatch[1]}
          </a>
        );
      }
      return part;
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B2B2B] w-full max-w-full overflow-x-hidden">
      {/* Top Hero Section */}
      <section className="bg-gradient-to-b from-[#F8F4EC] to-white border-b border-gray-100 py-10 sm:py-14 w-full max-w-full overflow-hidden">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Top Bar: Breadcrumb + Language Switcher */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 mb-4 border-b border-gray-200/60">
            <nav className="text-xs sm:text-sm text-gray-500" aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-[#2D5A27] transition-colors">
                    {ui.breadcrumbHome}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/blog" className="hover:text-[#2D5A27] transition-colors">
                    {ui.breadcrumbBlog}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[#2D5A27] font-bold line-clamp-1 max-w-[200px] sm:max-w-xs">
                  {activeTitle}
                </li>
              </ol>
            </nav>

            <BlogLanguageSwitcher currentLang={lang} onLanguageChange={handleLanguageChange} />
          </div>

          <div className="flex items-center justify-between gap-4 my-3">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#2D5A27] font-bold hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{ui.backToAll}</span>
            </Link>

            <div className="flex items-center gap-2">
              <button
                onClick={handleWhatsAppShare}
                type="button"
                className="px-3 py-1.5 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-[#20ba5a] flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
                title="Share on WhatsApp"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">WhatsApp</span>
              </button>

              <button
                onClick={handleShare}
                type="button"
                className="px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 transition-colors shadow-2xs cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5 text-[#2D5A27]" />}
                <span>{copied ? (lang === 'en' ? 'Copied!' : 'कपी भयो!') : (lang === 'en' ? 'Share' : 'साझेदारी')}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="text-xs font-black text-[#2D5A27] bg-[#2D5A27]/10 px-3 py-1 rounded-full uppercase tracking-wider">
              {activeCategory}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Editorial Research &amp; Nutrition Guide</span>
            </span>
          </div>

          <h1 className="post-title font-heading font-black text-gray-900 mt-3">
            {activeTitle}
          </h1>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-4 text-xs sm:text-sm text-gray-500">
            <span className="flex items-center gap-1.5 text-gray-700 font-medium">
              <User className="w-4 h-4 text-[#2D5A27]" />
              <span>{ui.byAuthor}</span> <strong className="text-gray-900">{activeAuthor}</strong>
            </span>
            <span className="flex items-center gap-1.5 text-gray-700">
              <Calendar className="w-4 h-4 text-[#2D5A27]" />
              {activeDate}
            </span>
            <span className="flex items-center gap-1.5 text-gray-700">
              <Clock className="w-4 h-4 text-[#2D5A27]" />
              {post.readTime || 10} {ui.readTimeSuffix}
            </span>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-10 sm:py-14 bg-white w-full max-w-full overflow-hidden">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Featured Hero Image + Selectable Product & Lifestyle Thumbnails */}
          <div className="mb-8 space-y-3">
            <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 relative aspect-[16/9] bg-stone-900">
              <Image
                src={blogGalleryImages[selectedHeroIdx] || post.image || '/products/naturesmud-all-products-100g.jpg'}
                alt={`${activeTitle} - View ${selectedHeroIdx + 1}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain sm:object-cover"
              />
              {blogGalleryImages.length > 1 && (
                <div className="absolute bottom-3 right-4 z-10 bg-black/65 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-bold">
                  View {selectedHeroIdx + 1} / {blogGalleryImages.length}
                </div>
              )}
            </div>

            {blogGalleryImages.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1 pt-1 scrollbar-thin">
                {blogGalleryImages.map((imgUrl, idx) => {
                  const isSelected = idx === selectedHeroIdx;
                  return (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setSelectedHeroIdx(idx)}
                      className={`relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${isSelected
                        ? 'border-[#2D5A27] ring-2 ring-[#2D5A27]/25 shadow-md scale-105'
                        : 'border-gray-200 hover:border-gray-300 opacity-75 hover:opacity-100'
                        }`}
                      aria-label={`Select blog visual ${idx + 1}`}
                    >
                      <Image
                        src={imgUrl}
                        alt={`${activeTitle} thumbnail ${idx + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover object-center"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Native Nepali Summary Box (<div lang="ne">) */}
          {post.nepaliSummary && (
            <div lang="ne" className="mb-6 p-5 sm:p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 shadow-2xs">
              <div className="flex items-center gap-2 text-emerald-900 font-heading font-bold text-sm sm:text-base mb-2">
                <Sparkles className="w-4 h-4 text-emerald-700" />
                <span>नेपाली सारांश (Nepali Summary)</span>
              </div>
              <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
                {post.nepaliSummary}
              </p>
            </div>
          )}

          {/* Key Takeaways Box (Guaranteed on every single post) */}
          <div className="mb-8 p-6 sm:p-8 rounded-3xl bg-[#FAF7F2] border-2 border-[#C9982A]/30 shadow-sm">
            <div className="flex items-center gap-2 text-gray-900 font-heading font-black text-base sm:text-lg mb-3">
              <Sparkles className="w-5 h-5 text-[#C9982A]" />
              <span>{ui.keyTakeawayTitle || 'Key Takeaways'}</span>
            </div>
            <ul className="space-y-2.5">
              {activeKeyTakeaways.map((point: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2.5 text-gray-700 text-sm sm:text-base leading-relaxed">
                  <span className="text-[#2D5A27] font-black text-base mt-0.5">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Table of Contents */}
          {headings.length > 0 && (
            <div className="mb-8 p-5 sm:p-6 rounded-2xl bg-gray-50 border border-gray-200">
              <div className="flex items-center gap-2 text-xs font-black uppercase text-gray-700 tracking-wider mb-3">
                <BookOpen className="w-4 h-4 text-[#2D5A27]" />
                <span>Table of Contents (Jump to Section)</span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm font-bold text-[#2D5A27]">
                {headings.map((h, i) => (
                  <li key={i}>
                    <a
                      href={`#${h.id}`}
                      className="hover:underline hover:text-[#1e3d1a] transition-colors flex items-center gap-1.5"
                    >
                      <span>{i + 1}.</span> {h.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Vblog Creator Script & Hybrid Recipe Studio (for all 38 Product Video Blogs & Guides) */}
          {hybridProfile && (
            <VblogEpisodeStudio profile={hybridProfile} videoAnalysis={videoAnalysis} />
          )}

          {/* Body Content with Full Rich Markdown Support */}
          <div className="prose prose-lg max-w-none text-gray-800 space-y-6 text-base sm:text-lg leading-relaxed font-body">
            {activeContent.map((paragraph: string, i: number) => {
              if (!paragraph || !paragraph.trim()) return null;

              // In-content Markdown image: ![alt](url)
              const imgMatch = paragraph.trim().match(/^!\[(.*?)\]\((.*?)\)$/);
              if (imgMatch) {
                const altText = imgMatch[1] || activeTitle;
                const imgSrc = imgMatch[2];
                return (
                  <figure key={i} className="my-8 rounded-3xl overflow-hidden shadow-lg border border-gray-100 bg-gray-50">
                    <div className="relative aspect-[16/9] w-full">
                      <img
                        src={imgSrc}
                        alt={altText}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = post.image || '/products/sweet-potato-powder-100g.jpg';
                        }}
                      />
                    </div>
                    {altText && (
                      <figcaption className="p-3 text-center text-xs text-gray-500 italic bg-gray-50/80 border-t border-gray-100">
                        📷 {altText}
                      </figcaption>
                    )}
                  </figure>
                );
              }

              // Section Headings: ### or ##
              if (paragraph.startsWith('### ') || paragraph.startsWith('## ')) {
                const headingText = paragraph.replace(/^###?\s*/, '');
                const headingIdx = headings.findIndex((h) => h.title === headingText);
                return (
                  <h3
                    key={i}
                    id={headingIdx >= 0 ? `heading-${headingIdx}` : undefined}
                    className="font-heading font-black text-xl sm:text-2xl text-gray-900 pt-6 pb-2 border-b border-gray-100 scroll-mt-20"
                  >
                    {headingText}
                  </h3>
                );
              }

              // Bullet List Items: - or *
              if (paragraph.startsWith('- ') || paragraph.startsWith('* ')) {
                return (
                  <div key={i} className="flex items-start gap-3 my-2 pl-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#2D5A27] mt-2 shrink-0 shadow-2xs" />
                    <div className="text-gray-700 text-base leading-relaxed flex-1">
                      {renderInlineMarkdown(paragraph.replace(/^[-*]\s*/, ''))}
                    </div>
                  </div>
                );
              }

              // Numbered List Items: 1. , 2.
              const numMatch = paragraph.match(/^(\d+)\.\s+(.*)/);
              if (numMatch) {
                return (
                  <div key={i} className="flex items-start gap-3 my-2 pl-2">
                    <span className="w-6 h-6 rounded-full bg-[#2D5A27]/10 text-[#2D5A27] font-black text-xs flex items-center justify-center mt-1 shrink-0">
                      {numMatch[1]}
                    </span>
                    <div className="text-gray-700 text-base leading-relaxed flex-1">
                      {renderInlineMarkdown(numMatch[2])}
                    </div>
                  </div>
                );
              }

              // Markdown Tables
              if (paragraph.startsWith('|') && paragraph.includes('|')) {
                const lines = paragraph.split('\n').filter(l => l.trim().startsWith('|'));
                if (lines.length >= 2) {
                  const parseRow = (rowStr: string) => rowStr.split('|').slice(1, -1).map(c => c.trim());
                  const headerCells = parseRow(lines[0]);
                  const bodyRows = lines.slice(1).filter(l => !l.includes('---')).map(parseRow);
                  return (
                    <div key={i} className="my-6 overflow-x-auto rounded-2xl border border-gray-200 shadow-xs">
                      <table className="min-w-full divide-y divide-gray-200 text-left text-sm font-body">
                        <thead className="bg-[#FAF7F2]">
                          <tr>
                            {headerCells.map((h, hi) => (
                              <th key={hi} className="px-4 py-3 font-heading font-black text-gray-900 text-xs uppercase tracking-wider">
                                {renderInlineMarkdown(h)}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                          {bodyRows.map((r, ri) => (
                            <tr key={ri} className={ri % 2 === 0 ? 'bg-white' : 'bg-[#FAF7F2]/40'}>
                              {r.map((cell, ci) => (
                                <td key={ci} className="px-4 py-3 text-gray-700 text-xs sm:text-sm">
                                  {renderInlineMarkdown(cell)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  );
                }
              }

              // Blockquotes: >
              if (paragraph.startsWith('> ')) {
                return (
                  <div key={i} className="my-6 p-6 sm:p-8 rounded-3xl bg-[#FAF7F2] border-l-4 border-[#C9982A] shadow-sm italic text-gray-800 text-lg sm:text-xl font-serif">
                    <Quote className="w-6 h-6 text-[#C9982A]/40 mb-2 inline-block" />
                    <p className="mt-1">{renderInlineMarkdown(paragraph.replace(/^>\s*/, ''))}</p>
                  </div>
                );
              }

              // Standard Paragraph
              return (
                <p key={i} className="text-gray-700 leading-relaxed">
                  {renderInlineMarkdown(paragraph)}
                </p>
              );
            })}
          </div>

          {/* HD Posters, Mobile Wallpapers & Inspiring Quotes Gallery */}
          <div className="mt-14 pt-10 border-t-2 border-dashed border-[#2D5A27]/20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-300">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" /> Free HD Wallpapers & Posters
                </span>
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-gray-900 mt-2">
                  Download HD Wallpapers & Inspiring Quotes
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  Enjoy high-resolution mobile wallpapers (9:16), square DP (1:1), and inspirational quote cards. Free to save and share.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {activeWallpapers.map((wp: any, idx: number) => {
                const wpId = wp.id || `wp-${idx}`;
                const isDownloading = downloadingId === wpId;
                const isQuoteCopied = copiedQuoteId === wpId;
                const ratio = wp.aspectRatio || '4:5';

                return (
                  <div
                    key={wpId}
                    className="flex flex-col rounded-3xl bg-gradient-to-b from-[#FAF7F2] to-white border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
                  >
                    {/* Image Container with adaptive aspect ratio */}
                    <div className="relative w-full bg-black/5 overflow-hidden flex items-center justify-center p-3">
                      <div className="relative w-full aspect-[4/5] max-h-[460px] rounded-2xl overflow-hidden shadow-inner bg-white">
                        <img
                          src={wp.url || post.image}
                          alt={wp.title || 'HD Wallpaper'}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/products/sweet-potato-powder-100g.jpg';
                          }}
                        />
                        <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                          <Smartphone className="w-3 h-3 text-[#EBC164]" />
                          <span>{ratio === '9:16' ? '9:16 Mobile' : ratio === '1:1' ? '1:1 Square' : ratio === '16:9' ? '16:9 Desktop' : '4:5 Poster'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Content & Inspiring Quote */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h4 className="font-heading font-black text-base text-gray-900 line-clamp-1">
                          {wp.title || 'Sacred Himalayan Wellness Wallpaper'}
                        </h4>

                        {wp.quote && (
                          <div className="mt-3 p-3.5 rounded-2xl bg-cream-50 border border-amber-200/60 relative">
                            <Quote className="w-4 h-4 text-amber-700/40 mb-1" />
                            <p className="text-xs italic text-gray-700 leading-relaxed">
                              "{wp.quote}"
                            </p>
                            <button
                              type="button"
                              onClick={() => handleCopyQuote(wp.quote, wpId)}
                              className="mt-2 text-[11px] font-bold text-primary flex items-center gap-1 hover:underline cursor-pointer"
                            >
                              {isQuoteCopied ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                  <span className="text-emerald-700">Quote Copied!</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>Copy Quote</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                        <button
                          type="button"
                          onClick={() => handleDownload(wp.url, wp.title, wpId)}
                          disabled={isDownloading}
                          className="flex-1 py-2.5 px-4 rounded-xl bg-[#2D5A27] hover:bg-[#23471e] text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer active:scale-95"
                        >
                          <Download className="w-4 h-4 text-[#EBC164]" />
                          <span>{isDownloading ? 'Downloading...' : 'Download HD Image'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (typeof navigator !== 'undefined' && navigator.share) {
                              navigator.share({ title: wp.title, text: wp.quote, url: wp.url });
                            } else {
                              handleCopyQuote(wp.url, wpId);
                            }
                          }}
                          className="p-2.5 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                          aria-label="Share wallpaper"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Bilingual Mother Care Visual Infographic */}
          {extPost.infographic && (
            <MotherCareInfographic data={extPost.infographic} lang={lang} />
          )}

          {/* Featured Superfood Bundle Spotlight Box (Guaranteed on every post) */}
          <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#FAF7F2] via-amber-50/40 to-white border-2 border-[#2D5A27]/30 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#2D5A27] text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-bl-xl shadow-xs">
              🌿 100% Pure Superfood
            </div>

            <div className="flex items-center gap-5 w-full md:w-auto">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden relative shrink-0 bg-white border border-gray-200 shadow-sm p-1">
                <img
                  src={activeFeaturedProduct.image}
                  alt={activeFeaturedProduct.name}
                  className="w-full h-full object-cover rounded-xl"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/products/sweet-potato-powder-100g.jpg';
                  }}
                />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#2D5A27] bg-[#2D5A27]/10 px-2.5 py-0.5 rounded-full">
                  Featured Himalayan Superfood
                </span>
                <h4 className="font-heading font-black text-lg sm:text-xl text-gray-900 mt-1">
                  {activeFeaturedProduct.name}
                </h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-base sm:text-lg font-black text-[#2D5A27]">
                    Rs. {activeFeaturedProduct.price}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {activeFeaturedProduct.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
              <Link
                href={`/products/${activeFeaturedProduct.slug}`}
                className="flex-1 md:flex-none px-4 py-3 rounded-xl bg-white border border-gray-300 text-xs font-bold text-gray-800 hover:bg-gray-50 text-center transition-colors shadow-2xs"
              >
                View Product
              </Link>
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 md:flex-none px-5 py-3 rounded-xl bg-[#2D5A27] hover:bg-[#23471e] text-white text-xs font-black flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#EBC164]" />
                <span>Buy Now</span>
              </button>
            </div>
          </div>

          {/* FAQs Accordion Section (Guaranteed on every post) */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="font-heading font-black text-xl sm:text-2xl text-gray-900 mb-4">
              {lang === 'np' ? 'बारम्बार सोधिने प्रश्नहरू (FAQ)' : 'Frequently Asked Questions (FAQ)'}
            </h3>
            <div className="space-y-3">
              {activeFaqs.map((faq: { question: string; answer: string }, idx: number) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-gray-200 overflow-hidden bg-white shadow-2xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full p-4 text-left font-heading font-bold text-sm sm:text-base text-gray-900 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#2D5A27] transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''
                          }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="p-4 pt-0 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-[#FAF7F2]/50">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 mt-10 pt-6 border-t border-gray-100">
            <span className="text-xs font-bold uppercase text-gray-400 mr-2">{ui.tagsLabel}</span>
            {activeTags.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 bg-[#F8F4EC] px-3.5 py-1.5 rounded-full text-xs font-bold text-gray-700 hover:bg-[#ece5d8] transition-colors"
              >
                <Tag className="w-3.5 h-3.5 text-[#2D5A27]" /> {tag}
              </span>
            ))}
          </div>
        </div>
      </article>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="py-12 bg-[#F8F4EC] border-t border-gray-200/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-gray-900">
                  {ui.relatedTitle}
                </h2>
                <p className="text-gray-600 text-sm mt-1">{ui.relatedSubtitle}</p>
              </div>
              <Link
                href="/blog"
                className="text-xs sm:text-sm text-[#2D5A27] font-bold hover:underline"
              >
                {ui.viewAllRelated}
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost) => {
                const relTr = blogTranslations[relatedPost.slug];
                const relExt = relatedPost as ExtendedBlogPost;
                const relTitle = (lang === 'np' && (relTr?.titleNp || relExt.titleNp)) ? (relTr?.titleNp || relExt.titleNp || relatedPost.title) : relatedPost.title;
                const relExcerpt = (lang === 'np' && (relTr?.excerptNp || relExt.excerptNp)) ? (relTr?.excerptNp || relExt.excerptNp || relatedPost.excerpt) : relatedPost.excerpt;
                const relCategory = (lang === 'np' && (relTr?.categoryNp || relExt.categoryNp)) ? (relTr?.categoryNp || relExt.categoryNp || relatedPost.category || 'Superfoods') : (relatedPost.category || 'Superfoods');
                const relDate = (lang === 'np' && (relTr?.dateNp || relExt.dateNp)) ? (relTr?.dateNp || relExt.dateNp || relatedPost.date || 'Recent') : (relatedPost.date || 'Recent');

                return (
                  <Link
                    key={relatedPost.id}
                    href={`/blog/${relatedPost.slug}`}
                    className="group bg-white rounded-3xl overflow-hidden hover:shadow-xl transition-all border border-gray-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] overflow-hidden bg-gray-100 relative">
                        <Image
                          src={relatedPost.image || '/products/naturesmud-all-products-100g.jpg'}
                          alt={relTitle}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute bottom-3 left-3 text-[11px] font-bold text-[#2D5A27] bg-white/95 backdrop-blur-xs px-2.5 py-0.5 rounded-lg uppercase tracking-wider shadow-sm z-10">
                          {relCategory}
                        </span>
                      </div>
                      <div className="p-5">
                        <h3 className="font-heading font-bold text-base sm:text-lg text-gray-900 group-hover:text-[#2D5A27] transition-colors line-clamp-2">
                          {relTitle}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 mt-2 line-clamp-2">
                          {relExcerpt}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5 pt-2 flex items-center gap-3 text-xs text-gray-400 border-t border-gray-50">
                      <span className="flex items-center gap-1 text-gray-600 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-[#2D5A27]" /> {relDate}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-gray-600 font-medium">
                        <Clock className="w-3.5 h-3.5 text-[#2D5A27]" /> {relatedPost.readTime || 10} {ui.readTimeSuffix}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
