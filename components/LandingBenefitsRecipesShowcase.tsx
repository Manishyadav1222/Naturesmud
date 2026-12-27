'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Baby,
  BookOpen,
  Check,
  ChefHat,
  Clock,
  Dumbbell,
  Flame,
  Heart,
  MapPin,
  Pause,
  Play,
  ShoppingBag,
  Sparkles,
  Tag,
} from 'lucide-react';
import { products as catalogProducts } from '@/lib/data/products';
import { useCartStore } from '@/lib/store/cart-store';
import { toast } from 'sonner';

interface BenefitPoint {
  label: string;
  detail: string;
}

interface GenreRecipePreview {
  genre: 'Mother Care' | 'Fitness & Gym' | 'Kids & Tiffin' | 'Daily Kitchen & Baby';
  title: string;
  slug: string;
  image: string;
  prepMinutes: string;
  calories: string;
  summary: string;
  seoBadge: string;
}

interface FeaturedProductJourney {
  slug: string;
  name: string;
  nepaliName: string;
  price: number;
  compareAtPrice: number;
  weight: string;
  packing: string;
  posterImage: string;
  jarImage: string;
  tagline: string;
  themeGradient: string;
  accentBg: string;
  accentText: string;
  borderAccent: string;
  seoLinks: {
    priceNepal: string;
    kathmandu: string;
    nearMe: string;
  };
  blogSlug: string;
  blogTitle: string;
  benefits: BenefitPoint[];
  recipes: GenreRecipePreview[];
}

const PRODUCT_JOURNEYS: FeaturedProductJourney[] = [
  {
    slug: 'dried-mix-berries',
    name: 'Dried Mix Berries',
    nepaliName: 'सुकाएको मिक्स बेरी (मिश्रित बेरी)',
    price: 650,
    compareAtPrice: 750,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/dried-mix-berries-clean.jpg',
    jarImage: '/products/dried-mix-berries-clean.jpg',
    tagline: 'Gently Dried 5-Berry Blend (Strawberries, Blueberries, Raspberries, Blackberries & Cranberries)',
    themeGradient: 'from-fuchsia-950 via-rose-900 to-purple-950',
    accentBg: 'bg-pink-50',
    accentText: 'text-pink-900',
    borderAccent: 'border-pink-200',
    seoLinks: {
      priceNepal: '/dried-mix-berries-price-in-nepal',
      kathmandu: '/dried-mix-berries-in-kathmandu',
      nearMe: '/dried-mix-berries-near-me-kathmandu',
    },
    blogSlug: 'dried-mix-berries-in-nepal-benefits-uses-price',
    blogTitle: 'Dried Mix Berries in Nepal (Rs. 650): Antioxidant Benefits, Oats & Mother Care Guide',
    benefits: [
      {
        label: '5 Whole Berries in Every Jar',
        detail: 'Strawberries, blueberries, raspberries, blackberries & cranberries deliver diverse anthocyanins and Vitamin C.',
      },
      {
        label: '0% Artificial Dyes & 0% Preservatives',
        detail: 'Gently low-temperature dried (<45°C) with zero synthetic coloring and zero sulphites.',
      },
      {
        label: 'Dahi, Oats & Chia Bowl Star',
        detail: 'Instant natural berry crunch and tart-sweet color for morning yogurt bowls, overnight oats & smoothies.',
      },
      {
        label: 'Mothers, Gym & Kids Tiffin (4+ Yrs)',
        detail: 'Clean natural fruit snack for expectant mothers & desk snackers (soak & puree smooth for toddlers 12M+).',
      },
    ],
    recipes: [
      {
        genre: 'Daily Kitchen & Baby',
        title: '5-Berry Antioxidant Dahi & Chia Morning Bowl',
        slug: 'dried-mix-berries-yogurt-chia-antioxidant-breakfast-bowl',
        image: '/images/recipes/cranberries-yogurt-splash.jpg',
        prepMinutes: '4 mins',
        calories: '235 kcal',
        summary: 'Swirl soaked Chia Seeds into thick Nepali dahi and top with Dried Mix Berries & Dates Powder.',
        seoBadge: 'Breakfast Bowl · 0% White Sugar',
      },
      {
        genre: 'Mother Care',
        title: 'Mothers Iron-Pairing Berry, Walnut & Pumpkin Seed Mix',
        slug: 'dried-mix-berries-mothers-iron-vitamin-c-trail-mix',
        image: '/products/dried-mix-berries.jpg',
        prepMinutes: '3 mins',
        calories: '190 kcal',
        summary: 'Tangy Vitamin C-rich berry blend paired with raw pumpkin seeds and almonds for busy moms.',
        seoBadge: 'Mother Care · Antioxidant Snack',
      },
      {
        genre: 'Fitness & Gym',
        title: 'Post-Workout Berry & Banana Recovery Smoothie',
        slug: 'dried-mix-berries-post-workout-gym-protein-smoothie',
        image: '/images/recipes/sprinkling-cranberries-yogurt.jpg',
        prepMinutes: '3 mins',
        calories: '245 kcal',
        summary: 'Blend Dried Mix Berries with Banana Powder, milk or curd & soaked almonds for clean post-lift recovery.',
        seoBadge: 'Gym Recovery · Polyphenol Rich',
      },
      {
        genre: 'Kids & Tiffin',
        title: 'Kids No-Sugar Berry Burst Whole-Wheat Pancakes',
        slug: 'dried-mix-berries-kids-oats-pancakes-no-sugar-nepal',
        image: '/images/blog/diabetes-low-gi-berries-avocado-almonds.jpg',
        prepMinutes: '8 mins',
        calories: '205 kcal',
        summary: 'Fluffy whole-wheat & oat pancakes studded with colorful Dried Mix Berries and sweetened with Dates Powder.',
        seoBadge: 'Kids Tiffin · 0% Refined Sugar',
      },
    ],
  },
  {
    slug: 'abc-powder',
    name: 'ABC Powder',
    nepaliName: 'एबिसी पाउडर (स्याउ | चुकन्दर | गाजर)',
    price: 795,
    compareAtPrice: 895,
    weight: '90 GM',
    packing: 'Glass Jar',
    posterImage: '/products/abc-powder.jpg',
    jarImage: '/images/recipes/beetroot-smoothie-bowl.jpg',
    tagline: 'Himalayan Apple, Ruby Beetroot & Carrot Milled Superfood Elixir',
    themeGradient: 'from-rose-950 via-red-900 to-amber-950',
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-800',
    borderAccent: 'border-rose-200',
    seoLinks: {
      priceNepal: '/abc-powder-price-in-nepal',
      kathmandu: '/abc-powder-in-kathmandu',
      nearMe: '/abc-powder-near-me-kathmandu',
    },
    blogSlug: 'abc-powder-in-nepal-benefits-uses-gym-skin-mothers-price',
    blogTitle: 'ABC Powder Complete Benefits, Gym & Morning Glow Guide',
    benefits: [
      {
        label: 'Nitric Oxide Gym Endurance',
        detail: 'Natural beetroot dietary nitrates support healthy blood flow and stamina without synthetic caffeine.',
      },
      {
        label: 'Skin Glow & Whole Pectin Fiber',
        detail: 'Apple polyphenols & carrot beta-carotene nourish morning radiance while preserving juicer-grade fiber.',
      },
      {
        label: 'Mothers & Busy Homes',
        detail: 'Folate-friendly ruby smoothie mix with 0% added sugar, 0% dyes — stirs ready in 15 seconds (~Rs. 44/glass).',
      },
      {
        label: 'Kids Pink Milk & 8M+ Solids',
        detail: 'Natural rosy-pink banana milkshakes for school kids and stage-2 weaning from 8+ months (as advised by pediatrician).',
      },
    ],
    recipes: [
      {
        genre: 'Fitness & Gym',
        title: 'ABC Pre-Workout Nitric Oxide Gym Elixir',
        slug: 'abc-powder-pre-workout-nitric-oxide-gym-elixir-nepal',
        image: '/products/abc-powder.jpg',
        prepMinutes: '2 mins',
        calories: '55 kcal',
        summary: 'Shake 1 tbsp ABC Powder + kagati lemon + Himalayan Pink Salt in chilled water 40 mins pre-lift.',
        seoBadge: 'Gym Endurance · 0% Caffeine',
      },
      {
        genre: 'Mother Care',
        title: 'Mothers & Expectant Moms ABC Radiance Smoothie',
        slug: 'abc-powder-mothers-pregnancy-postpartum-glow-smoothie',
        image: '/images/recipes/beetroot-smoothie-bowl.jpg',
        prepMinutes: '4 mins',
        calories: '210 kcal',
        summary: 'Blend ABC Powder with fresh dahi, soaked raw almonds & Dates Powder for restorative morning vitality.',
        seoBadge: 'Mother Care · Folate-Friendly',
      },
      {
        genre: 'Kids & Tiffin',
        title: 'Kids No-Sugar Pink ABC & Banana Milkshake',
        slug: 'abc-powder-kids-pink-milk-banana-protein-shake',
        image: '/products/abc-powder.jpg',
        prepMinutes: '3 mins',
        calories: '165 kcal',
        summary: 'Froth 1/2 tsp ABC + Banana Powder into warm milk — natural strawberry-ruby hue kids finish daily.',
        seoBadge: 'Kids Breakfast · 0% White Sugar',
      },
      {
        genre: 'Daily Kitchen & Baby',
        title: '30-Second ABC & Amla Morning Skin-Glow Shot',
        slug: 'abc-powder-morning-radiance-lemon-shot-recipe',
        image: '/images/blog/himalayan-beetroot-nitric-oxide-stamina.jpg',
        prepMinutes: '1 min',
        calories: '28 kcal',
        summary: 'Whisk 1 tsp ABC Powder with a pinch of Amla Vitamin C in lukewarm water before breakfast.',
        seoBadge: 'Daily Elixir · 15-Sec Mix',
      },
    ],
  },
  {
    slug: 'kiwi-chips',
    name: 'Kiwi Chips',
    nepaliName: 'किवि चिप्स (सुकाएको किवि)',
    price: 550,
    compareAtPrice: 650,
    weight: '100 GM',
    packing: 'Standup Ziplock Pouch',
    posterImage: '/products/posters/kiwi-chips-mountain-snack-2k.jpg',
    jarImage: '/products/kiwi-chips.jpg',
    tagline: 'Crispy Pure Dehydrated Nepali Kiwifruit Slices — 0% Added Sugar or Dye',
    themeGradient: 'from-lime-950 via-emerald-900 to-teal-950',
    accentBg: 'bg-lime-50',
    accentText: 'text-lime-900',
    borderAccent: 'border-lime-300',
    seoLinks: {
      priceNepal: '/kiwi-chips-price-in-nepal',
      kathmandu: '/kiwi-chips-in-kathmandu',
      nearMe: '/kiwi-chips-near-me-kathmandu',
    },
    blogSlug: 'kiwi-chips-in-nepal-dehydrated-kiwi-benefits-digestion-price',
    blogTitle: 'Why Pure Golden Kiwi Chips Beat Neon Candied Kiwi in Nepal',
    benefits: [
      {
        label: 'Concentrated Vitamin C',
        detail: 'Low-heat dehydration locks natural kiwifruit Vitamin C and antioxidants inside every tangy crisp ring.',
      },
      {
        label: 'Actinidin Digestive Comfort',
        detail: 'Naturally preserves the unique kiwifruit actinidin enzyme and fruit fiber to ease post-meal heaviness.',
      },
      {
        label: '0% Sugar Glaze & 0% Neon Dye',
        detail: 'Authentic golden-olive fruit hue in a moisture-lock Standup Ziplock — never soaked in cane syrup.',
      },
      {
        label: 'School Tiffin & Pre-Cardio',
        detail: 'Smart swap for oily crisps (ages 4+ yrs crisp; soak & mash smooth from 12+ months for toddlers).',
      },
    ],
    recipes: [
      {
        genre: 'Kids & Tiffin',
        title: 'Kids 0%-Sugar Kiwi Chips & Almond Dahi Tiffin',
        slug: 'kiwi-chips-kids-crunchy-school-tiffin-parfait-nepal',
        image: '/products/posters/kiwi-chips-mountain-snack-2k.jpg',
        prepMinutes: '4 mins',
        calories: '225 kcal',
        summary: 'Layer tangy Ilam kiwi rings over honey-free dahi & almonds (soak slices soft for under-4s).',
        seoBadge: 'School Tiffin · 0% Fried Oil',
      },
      {
        genre: 'Mother Care',
        title: 'Expectant Mothers Tangy Kiwi, Cranberry & Seed Mix',
        slug: 'kiwi-chips-pregnant-mothers-tangy-vitamin-c-trail-mix',
        image: '/products/kiwi-chips.jpg',
        prepMinutes: '3 mins',
        calories: '175 kcal',
        summary: 'Tart-sweet Vitamin C bite paired with walnuts and green pumpkin seeds for iron-friendly snacking.',
        seoBadge: 'Mother Care · Craving Rescue',
      },
      {
        genre: 'Fitness & Gym',
        title: 'Pre-Cardio Kiwi Chips, Chia & Protein Yogurt Bowl',
        slug: 'kiwi-chips-gym-pre-workout-cardio-fuel-curd-bowl',
        image: '/images/recipes/cranberries-yogurt-splash.jpg',
        prepMinutes: '5 mins',
        calories: '215 kcal',
        summary: 'Fast natural fruit carbs & potassium with soaked Chia over cold yogurt 30 mins pre-run.',
        seoBadge: 'Cardio Fuel · Zero Bloat',
      },
      {
        genre: 'Daily Kitchen & Baby',
        title: 'Actinidin Kiwi, Mint & Bire Noon Infused Water',
        slug: 'kiwi-chips-actinidin-digestive-herbal-detox-water',
        image: '/images/recipes/green-smoothie-powder.jpg',
        prepMinutes: '10 mins',
        calories: '45 kcal',
        summary: 'Steep 5 kiwi rings with fresh mint and Himalayan Black Salt for a soda-free office refresher.',
        seoBadge: 'Gut Relief · Infused Sipper',
      },
    ],
  },
  {
    slug: 'pumpkin-powder',
    name: 'Pumpkin Powder',
    nepaliName: 'फर्सी पाउडर (शुद्ध फर्सीको धुलो)',
    price: 450,
    compareAtPrice: 550,
    weight: '100 GM',
    packing: 'Glass Jar',
    posterImage: '/products/posters/pumpkin-powder-baby-kitchen-2k.jpg',
    jarImage: '/products/pumpkin-powder.jpg',
    tagline: 'Pure Dehydrated Ripe Nepali Pharsi Flour — Baby Lito (6M+), Mothers & Soups',
    themeGradient: 'from-amber-950 via-orange-900 to-stone-950',
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-900',
    borderAccent: 'border-amber-200',
    seoLinks: {
      priceNepal: '/pumpkin-powder-price-in-nepal',
      kathmandu: '/pumpkin-powder-in-kathmandu',
      nearMe: '/pumpkin-powder-near-me-kathmandu',
    },
    blogSlug: 'pumpkin-powder-in-nepal-baby-food-mother-care-benefits-price',
    blogTitle: 'Pumpkin Powder Guide: 6M+ Baby Jaulo, Postpartum Soups & Pancakes',
    benefits: [
      {
        label: '6M+ Single-Ingredient Weaning',
        detail: '0% added salt, sugar, or dairy — stir smoothly into baby jaulo/lito from 6 months (as advised by pediatrician).',
      },
      {
        label: '100g = ~1.1 kg Fresh Pumpkin',
        detail: 'Shelf-stable beta-carotene (pro-vitamin A) and gentle fiber for 12 months with zero veggie waste.',
      },
      {
        label: '3-Minute Mothers Creamy Soup',
        detail: 'Natural gluten-free thickener that turns simmering garlic broth into hotel-rich postpartum golden soup.',
      },
      {
        label: 'Gym Oats & Fluffy Kids Pancakes',
        detail: 'Blends into warm spice recovery oatmeal or kids Sunday pancakes and pharsi parathas.',
      },
    ],
    recipes: [
      {
        genre: 'Daily Kitchen & Baby',
        title: '6+ Month Baby Velvet Golden Pumpkin Rice Jaulo',
        slug: 'pumpkin-powder-6-month-baby-golden-jaulo-lito-nepal',
        image: '/products/posters/pumpkin-powder-baby-kitchen-2k.jpg',
        prepMinutes: '5 mins',
        calories: '85 kcal',
        summary: 'Whisk 1 tsp Pumpkin Powder + drop of cow ghee into warm mashed rice moong jaulo (6M+ pediatrician advised).',
        seoBadge: 'Stage 1 Weaning · 6M+',
      },
      {
        genre: 'Mother Care',
        title: 'Postpartum Mothers Velvety Pumpkin Ginger Soup',
        slug: 'pumpkin-powder-mothers-postpartum-creamy-soup-nepal',
        image: '/images/recipes/mixing-sweet-potato-powder.jpg',
        prepMinutes: '5 mins',
        calories: '140 kcal',
        summary: 'Saute ginger & garlic in ghee/coconut oil and simmer Pumpkin Powder 3 mins — crown with crunchy pepitas.',
        seoBadge: 'Postpartum Warmth · 5 Mins',
      },
      {
        genre: 'Kids & Tiffin',
        title: 'Kids Golden Pharsi & Dates No-Sugar Pancakes',
        slug: 'pumpkin-powder-kids-fluffy-tiffin-pancakes-nepal',
        image: '/images/recipes/sweet-potato-stirred-smoothie.jpg',
        prepMinutes: '8 mins',
        calories: '195 kcal',
        summary: 'Pillowy golden whole-wheat pancakes naturally sweetened with Dates Powder for school boxes.',
        seoBadge: 'Kids Favorite · Hidden Veggie',
      },
      {
        genre: 'Fitness & Gym',
        title: 'Post-Workout Spiced Pumpkin & Seed Oats Bowl',
        slug: 'pumpkin-powder-gym-recovery-spiced-protein-oats',
        image: '/images/recipes/oatmeal-bowl-daily-routine.jpg',
        prepMinutes: '6 mins',
        calories: '345 kcal',
        summary: 'Complex carbs, beta-carotene, and high-zinc green pepitas to recharge muscle glycogen calmly.',
        seoBadge: 'Muscle Recovery · Zinc & Carbs',
      },
    ],
  },
];

const GENRE_ICONS: Record<GenreRecipePreview['genre'], React.ElementType> = {
  'Mother Care': Heart,
  'Fitness & Gym': Dumbbell,
  'Kids & Tiffin': Sparkles,
  'Daily Kitchen & Baby': Baby,
};

export default function LandingBenefitsRecipesShowcase() {
  const [activeProductIdx, setActiveProductIdx] = useState(0);
  const [activeRecipeIdx, setActiveRecipeIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [justAddedSlug, setJustAddedSlug] = useState<string | null>(null);
  const addItem = useCartStore((s) => s.addItem);

  const journey = PRODUCT_JOURNEYS[activeProductIdx];
  const activeRecipe = journey.recipes[activeRecipeIdx] || journey.recipes[0];

  const canonicalProduct = useMemo(() => {
    return catalogProducts.find((p) => p.slug === journey.slug);
  }, [journey.slug]);

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setActiveProductIdx((prev) => (prev + 1) % PRODUCT_JOURNEYS.length);
      setActiveRecipeIdx(0);
    }, 7000);
    return () => clearInterval(id);
  }, [isPaused]);

  const handleSelectProduct = (idx: number) => {
    setActiveProductIdx(idx);
    setActiveRecipeIdx(0);
  };

  const handleQuickAdd = () => {
    if (canonicalProduct) {
      addItem(canonicalProduct, 1);
    } else {
      addItem(
        {
          id: journey.slug,
          slug: journey.slug,
          name: journey.name,
          official_label_name: journey.name,
          price: journey.price,
          compareAtPrice: journey.compareAtPrice,
          weight: journey.weight,
          packing: journey.packing,
          image: journey.jarImage,
          category: 'Superfoods',
          categorySlug: 'powders',
          description: journey.tagline,
          shortDescription: journey.tagline,
          benefits: journey.benefits.map((b) => b.detail),
          usage: [],
          ingredients: journey.name,
          inStock: true,
          isFeatured: true,
          isTrending: true,
          rating: 4.9,
          reviews: 32,
        } as any,
        1
      );
    }
    setJustAddedSlug(journey.slug);
    toast.success(`${journey.name} (Rs. ${journey.price}) added to cart!`);
    setTimeout(() => setJustAddedSlug(null), 1600);
  };

  return (
    <section
      className="py-10 sm:py-14 bg-gradient-to-b from-[#FAF7F2] via-white to-[#FAF7F2] border-y border-ink/6 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="New NaturesMud Superfoods One-by-One Benefits and Multi-Genre Recipes"
    >
      <div className="container-nm">
        {/* Section Header & Product One-by-One Selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 sm:mb-9">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 text-amber-600" />
              <span>Benefits &amp; Recipes One-by-One · Nepal Launch Spotlight</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-black text-ink leading-tight">
              Discover Our 4 New Whole-Food Stars: <span className="text-primary">Benefits, Recipes &amp; Local Pricing</span>
            </h2>
            <p className="text-xs sm:text-sm text-ink/70 font-sans leading-relaxed">
              Step through <strong className="text-ink">Dried Mix Berries (Rs. 650)</strong>,{' '}
              <strong className="text-ink">ABC Powder (Rs. 795)</strong>,{' '}
              <strong className="text-ink">Kiwi Chips (Rs. 550)</strong>, and{' '}
              <strong className="text-ink">Pumpkin Powder (Rs. 450)</strong> one by one — explore proven nutrition benefits, switch recipes by <strong className="text-ink">Mother Care</strong>, <strong className="text-ink">Gym</strong>, <strong className="text-ink">Kids Tiffin</strong> &amp; <strong className="text-ink">Baby Weaning</strong>, or jump to your Kathmandu / Nepal buying guide.
            </p>
          </div>

          {/* 1-by-1 Switcher Pills + Pause */}
          <div className="flex flex-wrap items-center gap-2">
            {PRODUCT_JOURNEYS.map((item, idx) => {
              const active = idx === activeProductIdx;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => handleSelectProduct(idx)}
                  className={`px-3.5 py-2 rounded-full text-xs font-heading font-bold transition-all duration-300 border flex items-center gap-1.5 cursor-pointer ${
                    active
                      ? 'bg-[#1A3826] text-[#FAF7F2] border-[#1A3826] shadow-md scale-[1.03]'
                      : 'bg-white text-ink/80 border-ink/10 hover:border-primary/40 hover:bg-cream-50'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>{item.name}</span>
                  <span className={`text-[11px] font-black ${active ? 'text-amber-300' : 'text-primary'}`}>
                    Rs. {item.price}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              className="p-2 rounded-full bg-white border border-ink/10 text-ink/70 hover:text-primary hover:border-primary/30 transition-colors cursor-pointer"
              aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
              title={isPaused ? 'Resume rotation' : 'Pause rotation'}
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Main Animated One-by-One Stage */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={journey.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
          >
            {/* LEFT: Animated Poster & Local SEO Buy Card */}
            <div
              className={`lg:col-span-5 rounded-3xl bg-gradient-to-br ${journey.themeGradient} text-white p-5 sm:p-6 shadow-xl relative overflow-hidden flex flex-col justify-between`}
            >
              <div className="relative z-10 flex items-center justify-between gap-2 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-[10px] font-bold uppercase tracking-wider text-amber-200">
                    <Sparkles className="w-3 h-3" />
                    {journey.weight} · {journey.packing}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-black mt-2 leading-tight">
                    {journey.name}
                  </h3>
                  <p className="text-xs text-white/80 font-sans mt-0.5">{journey.nepaliName}</p>
                </div>
                <div className="text-right shrink-0 bg-white text-stone-900 px-3.5 py-2 rounded-2xl shadow-lg">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Nepal Price</div>
                  <div className="text-xl sm:text-2xl font-black text-[#1A3826] tabular-nums">
                    Rs. {journey.price}
                  </div>
                  <div className="text-[10px] line-through text-stone-400">MRP Rs. {journey.compareAtPrice}</div>
                </div>
              </div>

              {/* Dual Product + Poster Visual */}
              <div className="relative z-10 grid grid-cols-5 gap-3 items-center my-2">
                <div className="col-span-3 relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 shadow-lg bg-white/10">
                  <Image
                    src={journey.posterImage}
                    alt={`${journey.name} NaturesMud Nepal showcase`}
                    fill
                    sizes="(max-width: 1024px) 60vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="col-span-2 relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/20 shadow-lg bg-white">
                  <Image
                    src={journey.jarImage}
                    alt={`${journey.name} ${journey.weight} real packaging`}
                    fill
                    sizes="(max-width: 1024px) 40vw, 15vw"
                    className="object-contain p-1.5"
                  />
                </div>
              </div>

              <p className="relative z-10 text-xs sm:text-sm text-white/90 leading-relaxed mt-3 mb-4">
                {journey.tagline}
              </p>

              {/* Direct Quick Add + View Product + 3 SEO Intent Pages */}
              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleQuickAdd}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-heading font-extrabold text-xs sm:text-sm shadow-md active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {justAddedSlug === journey.slug ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Cart!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to Cart · Rs. {journey.price}</span>
                      </>
                    )}
                  </button>
                  <Link
                    href={`/products/${journey.slug}`}
                    prefetch={false}
                    className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-heading font-bold text-xs sm:text-sm transition-colors flex items-center gap-1"
                  >
                    <span>Buy &amp; Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* 3 Local / Regional SEO Intent Links */}
                <div className="pt-2 border-t border-white/15 flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="text-white/70 font-semibold flex items-center gap-1 mr-1">
                    <MapPin className="w-3 h-3 text-amber-300" />
                    Nepal SEO:
                  </span>
                  <Link
                    href={journey.seoLinks.priceNepal}
                    prefetch={false}
                    className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-amber-100 border border-white/15 font-semibold transition-colors"
                  >
                    <Tag className="w-2.5 h-2.5 inline mr-1" />
                    Price in Nepal
                  </Link>
                  <Link
                    href={journey.seoLinks.kathmandu}
                    prefetch={false}
                    className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-emerald-100 border border-white/15 font-semibold transition-colors"
                  >
                    In Kathmandu
                  </Link>
                  <Link
                    href={journey.seoLinks.nearMe}
                    prefetch={false}
                    className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 font-semibold transition-colors"
                  >
                    Near Me Stores
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT: One-by-One Health Benefits + Multi-Genre Recipe Spotlight */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-5">
              {/* 4 Health Benefits Grid */}
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-ink/8 shadow-sm">
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${journey.accentBg} ${journey.accentText} border ${journey.borderAccent}`}>
                    Key Benefits of {journey.name}
                  </span>
                  <Link
                    href={`/blog/${journey.blogSlug}`}
                    prefetch={false}
                    className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read Full Science Blog</span>
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {journey.benefits.map((b, i) => (
                    <motion.div
                      key={b.label}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.28, delay: i * 0.06 }}
                      className="rounded-2xl bg-[#FAF7F2] p-3.5 border border-ink/5"
                    >
                      <div className="text-xs font-heading font-extrabold text-ink mb-1 flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full bg-emerald-700 text-white text-[10px] flex items-center justify-center font-black shrink-0">
                          {i + 1}
                        </span>
                        <span>{b.label}</span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-ink/75 leading-relaxed">{b.detail}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Interactive Multi-Genre Recipe Spotlight for this Product */}
              <div className="bg-white rounded-3xl p-5 sm:p-6 border border-ink/8 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ChefHat className="w-4 h-4 text-primary" />
                    <span className="font-heading font-extrabold text-sm text-ink">
                      Switch Recipe Genre for {journey.name}:
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {journey.recipes.map((rec, rIdx) => {
                      const GenreIcon = GENRE_ICONS[rec.genre];
                      const active = rIdx === activeRecipeIdx;
                      return (
                        <button
                          key={rec.slug}
                          type="button"
                          onClick={() => setActiveRecipeIdx(rIdx)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer border ${
                            active
                              ? 'bg-primary text-white border-primary shadow-xs'
                              : 'bg-cream-50 text-ink/75 border-ink/10 hover:border-primary/40'
                          }`}
                        >
                          <GenreIcon className="w-3 h-3" />
                          <span>{rec.genre}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeRecipe.slug}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24 }}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#FAF7F2] p-3.5 rounded-2xl border border-ink/5"
                  >
                    <div className="sm:col-span-4 relative aspect-[16/10] sm:aspect-square rounded-xl overflow-hidden bg-white shadow-xs">
                      <Image
                        src={activeRecipe.image}
                        alt={activeRecipe.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 180px"
                        className="object-cover"
                      />
                    </div>
                    <div className="sm:col-span-8 space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                          {activeRecipe.genre}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                          {activeRecipe.seoBadge}
                        </span>
                        <span className="inline-flex items-center gap-1 text-ink/60">
                          <Clock className="w-3 h-3" /> {activeRecipe.prepMinutes} · {activeRecipe.calories}
                        </span>
                      </div>
                      <h4 className="font-heading font-extrabold text-sm sm:text-base text-ink leading-snug">
                        {activeRecipe.title}
                      </h4>
                      <p className="text-xs text-ink/75 leading-relaxed">{activeRecipe.summary}</p>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <Link
                          href={`/recipes/${activeRecipe.slug}`}
                          prefetch={false}
                          className="inline-flex items-center gap-1 text-xs font-extrabold text-primary hover:underline"
                        >
                          <span>Full Recipe &amp; 1-Click Ingredients</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          href="/recipes"
                          prefetch={false}
                          className="text-xs font-semibold text-ink/65 hover:text-primary hover:underline"
                        >
                          Browse All Recipes →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Prev / Next Step Indicator */}
        <div className="flex items-center justify-between mt-5 pt-3 border-t border-ink/6">
          <div className="text-xs text-ink/65 font-medium">
            Showing <strong className="text-ink">{activeProductIdx + 1}</strong> of {PRODUCT_JOURNEYS.length}:{' '}
            <strong className="text-primary">{journey.name} (Rs. {journey.price})</strong>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                handleSelectProduct((activeProductIdx - 1 + PRODUCT_JOURNEYS.length) % PRODUCT_JOURNEYS.length)
              }
              className="p-2 rounded-full bg-white border border-ink/10 hover:border-primary/40 text-ink hover:text-primary transition-colors cursor-pointer"
              aria-label="Previous featured product"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectProduct((activeProductIdx + 1) % PRODUCT_JOURNEYS.length)}
              className="p-2 rounded-full bg-white border border-ink/10 hover:border-primary/40 text-ink hover:text-primary transition-colors cursor-pointer"
              aria-label="Next featured product"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
