import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Baby,
  ShieldCheck,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Heart,
  ArrowRight,
  Clock,
  BookOpen,
  Info,
  Apple,
  Check,
  X
} from 'lucide-react';
import { siteConfig } from '@/lib/site';
import { BABY_FEEDING_32_PRODUCTS } from '@/lib/data/baby-feeding-guide';
import BabyWeaningClient from '@/components/baby/BabyWeaningClient';

export const metadata: Metadata = {
  title: {
    absolute: 'Baby Food in Nepal (6–12M): Weaning & Lito Guide | NatureMud',
  },
  description:
    'Pediatric baby food guide in Nepal: 37 pure whole foods for 6+ month weaning, homemade lito, jaulo & kheer recipes. 0% added sugar, 0% salt.',
  alternates: {
    canonical: `${siteConfig.url}/baby-weaning`,
  },
  openGraph: {
    title: 'Baby Food in Nepal (6–12M): Weaning & Lito Guide | NatureMud',
    description:
      'Pediatric baby food guide across 37 NatureMud whole foods. Learn safe feeding stages (6M, 8M, 10M, 12M+), homemade lito & jaulo recipes.',
    url: `${siteConfig.url}/baby-weaning`,
    type: 'article',
    images: [
      {
        url: `${siteConfig.url}/images/blog/himalayan-baby-nutrition-sweet-potato.jpg`,
        width: 1200,
        height: 630,
        alt: "Baby Food in Nepal Weaning Guide - NatureMud",
      },
    ],
  },
};

export default function BabyWeaningPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: 'Baby Food in Nepal (6 to 12+ Months): Complete Weaning & Whole Food Guide',
    description:
      'Evidence-based pediatric complementary feeding guide for Nepali parents using 37 baby-safe single-ingredient whole foods including Banana Powder, Sweet Potato Powder, Makhana, and Dates Powder.',
    url: `${siteConfig.url}/baby-weaning`,
    publisher: {
      '@type': 'Organization',
      '@id': `${siteConfig.url}/#organization`,
      name: "Nature's Mud Nepal",
      url: siteConfig.url,
      logo: `${siteConfig.url}/logo.png`,
      founder: {
        '@type': 'Person',
        '@id': `${siteConfig.url}/#founder`,
        name: siteConfig.founder.name,
        alternateName: siteConfig.founder.alternateNames,
        jobTitle: siteConfig.founder.role,
        url: siteConfig.founder.profileUrl,
      },
    },
    about: [
      {
        '@type': 'Thing',
        name: 'Infant Weaning Foods in Nepal',
      },
      {
        '@type': 'Thing',
        name: '6 Month Baby Complementary Feeding',
      },
    ],
  };

  return (
    <main className="bg-[#FAF8F5] text-[#2B2B2B] min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#1C3317] via-[#24451D] to-[#3A6B35] text-white pt-16 pb-20 lg:pt-20 lg:pb-28">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#FFF_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#D9A441] text-xs font-bold uppercase tracking-wider mb-6">
              <Baby className="w-4 h-4 text-[#D9A441]" />
              <span>Pediatric-Guided Infant &amp; Toddler Nutrition Nepal</span>
            </div>

            <h1 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white leading-tight tracking-tight">
              Baby Food in Nepal:{' '}
              <span className="text-[#D9A441]">6–12+ Months Weaning</span> &amp; 37 Whole Foods
            </h1>

            <p className="mt-6 text-emerald-100/90 text-base sm:text-lg leading-relaxed font-light">
              Introducing solid foods to your Nepali baby? Nature’s Mud provides 100% pure, single-ingredient
              vegetable powders, fruit powders, roasted makhana, milled nuts, and virgin oils. 
              <strong> 0% added cane sugar, 0% table salt, 0% maltodextrin, and 0% chemical preservatives</strong> — 
              safely packaged in airtight glass jars across Kathmandu, Pokhara, and all 77 districts of Nepal.
            </p>

            {/* MANDATORY PEDIATRIC ADVISORY BOX */}
            <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-amber-500/15 backdrop-blur-md border border-amber-300/40 text-amber-100 flex items-start gap-3.5 text-xs sm:text-sm leading-relaxed">
              <AlertCircle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <strong className="text-amber-200 block font-semibold mb-1">
                  WHO &amp; UNICEF Mandatory Complementary Feeding Guidelines:
                </strong>
                Solid foods must be introduced <strong>from 6 months of age (180 days), as advised by your pediatrician</strong>.
                Exclusive breastfeeding or infant formula provides all hydration and core nutrition for the first six months.
                Always follow the <strong>3-day wait rule</strong> when introducing each single food. 
                <strong> NEVER introduce honey to infants under 12 months</strong> (botulism danger), and <strong>NEVER add salt or sugar</strong> before their first birthday.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Educational Pillar: 6 Month Baby Food Roadmap */}
      <section className="py-12 bg-white border-b border-[#EAE3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#7A5230]">
              Developmental Roadmap
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1A3826] mt-2">
              How to Feed Your Baby by Age in Nepal
            </h2>
            <p className="text-stone-600 text-sm mt-2">
              Safe texture progression and ingredient selection for Nepali complementary feeding.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Stage 1 */}
            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D6] space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[11px] font-extrabold uppercase">
                  Stage 1: 6+ Months
                </span>
                <span className="text-xs font-bold text-[#7A5230]">First Solids</span>
              </div>
              <h3 className="font-bold text-base text-[#1A3826]">Silky Purees &amp; Lito</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Smooth, single-ingredient mashes mixed with warm water or breastmilk. 1 to 2 teaspoons per meal.
              </p>
              <div className="text-[11px] text-stone-700 bg-white p-3 rounded-xl border border-[#EAE3D6] space-y-1">
                <strong>Best Choices:</strong>
                <p>Banana Powder, Sweet Potato Powder, Carrot Powder, Avocado Powder, Roasted Makhana Lito.</p>
              </div>
            </div>

            {/* Stage 2 */}
            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D6] space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold uppercase">
                  Stage 2: 8+ Months
                </span>
                <span className="text-xs font-bold text-[#7A5230]">Flavors &amp; Fats</span>
              </div>
              <h3 className="font-bold text-base text-[#1A3826]">Thicker Porridges &amp; Fruits</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Gentle combinations, soft lumpy mashes, natural fruit sweetness, and healthy plant fats for brain growth.
              </p>
              <div className="text-[11px] text-stone-700 bg-white p-3 rounded-xl border border-[#EAE3D6] space-y-1">
                <strong>Best Choices:</strong>
                <p>Dates Powder (sugar substitute), Soaked Anjeer, Dried Blueberries/Mango mash, Virgin Coconut Oil in jaulo.</p>
              </div>
            </div>

            {/* Stage 3 */}
            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D6] space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-[11px] font-extrabold uppercase">
                  Stage 3: 10+ Months
                </span>
                <span className="text-xs font-bold text-[#7A5230]">Nut Powders</span>
              </div>
              <h3 className="font-bold text-base text-[#1A3826]">Finely Milled Nuts &amp; Seeds</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Milled almonds, cashews, pumpkin seed flour, and ground flaxseed for zinc, iron, and plant protein.
              </p>
              <div className="text-[11px] text-stone-700 bg-white p-3 rounded-xl border border-[#EAE3D6] space-y-1">
                <strong>Safety Caveat:</strong>
                <p>NEVER feed whole nuts (choking hazard). Always blend to microscopic powder or silky nut butter.</p>
              </div>
            </div>

            {/* Stage 4 */}
            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D6] space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-900 text-[11px] font-extrabold uppercase">
                  Stage 4: 12+ Months
                </span>
                <span className="text-xs font-bold text-[#7A5230]">Toddler &amp; Family</span>
              </div>
              <h3 className="font-bold text-base text-[#1A3826]">Family Table Transitions</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Finger food textures, soft kheer, wholesome fruit chaats, and light mineral additions to family curries.
              </p>
              <div className="text-[11px] text-stone-700 bg-white p-3 rounded-xl border border-[#EAE3D6] space-y-1">
                <strong>Mineral Rules:</strong>
                <p>Only after 12M: tiny pinch of Himalayan Pink Salt or Bire Noon in toddler food. Shilajit is for parents only.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The 32 Products Interactive Directory & Baby Recipes */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BabyWeaningClient products={BABY_FEEDING_32_PRODUCTS} />
      </section>

      {/* 4. Comparison Table: Pure NatureMud Whole Foods vs Commercial Baby Cereals (Cerelac) */}
      <section className="py-16 bg-[#F3EFEA] border-y border-[#EAE3D6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#7A5230]">
              Ingredient Transparency
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1A3826] mt-2">
              Why Nepali Parents Choose Pure Single-Ingredient Whole Foods
            </h2>
            <p className="text-stone-600 text-sm mt-2">
              Comparison between traditional single-ingredient produce and ultra-processed commercial infant cereals.
            </p>
          </div>

          <div className="overflow-x-auto bg-white rounded-3xl border border-[#EAE3D6] shadow-sm">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#FAF7F2] border-b border-[#EAE3D6] text-[#1A3826]">
                  <th className="py-4 px-6 font-bold">Nutrition &amp; Processing Standard</th>
                  <th className="py-4 px-6 font-bold text-emerald-800 bg-emerald-50/50">
                    Nature’s Mud Pure Weaning Foods
                  </th>
                  <th className="py-4 px-6 font-bold text-stone-500">
                    Commercial Packaged Infant Cereals
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0EAE1]">
                <tr>
                  <td className="py-4 px-6 font-semibold text-[#1A3826]">Added Cane Sugar &amp; Corn Syrups</td>
                  <td className="py-4 px-6 text-emerald-700 font-bold flex items-center gap-1.5 bg-emerald-50/30">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>0% Added Sugar (Sweetness from pure produce)</span>
                  </td>
                  <td className="py-4 px-6 text-stone-500 flex items-center gap-1.5">
                    <X className="w-4 h-4 text-red-500" />
                    <span>Frequently contains sucrose or maltodextrin</span>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-[#1A3826]">Ingredient Count</td>
                  <td className="py-4 px-6 text-emerald-700 font-bold bg-emerald-50/30">
                    100% Single Ingredient (e.g. 100% Sweet Potato)
                  </td>
                  <td className="py-4 px-6 text-stone-500">
                    15–25 industrial ingredients, starches, and emulsifiers
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-[#1A3826]">Preservatives &amp; Chemicals</td>
                  <td className="py-4 px-6 text-emerald-700 font-bold bg-emerald-50/30">
                    Zero chemical preservatives, sulphur-free
                  </td>
                  <td className="py-4 px-6 text-stone-500">
                    Preservatives used to ensure 12–24 month shelf-life
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-[#1A3826]">Packaging &amp; Microplastics</td>
                  <td className="py-4 px-6 text-emerald-700 font-bold bg-emerald-50/30">
                    Airtight, non-toxic reusable glass jars
                  </td>
                  <td className="py-4 px-6 text-stone-500">
                    Multi-layer plastic &amp; aluminum composite pouches
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-[#1A3826]">Versatility for Nepali Kitchens</td>
                  <td className="py-4 px-6 text-emerald-700 font-bold bg-emerald-50/30">
                    Stirs into jaulo, dal pani, lito, kheer &amp; family meals
                  </td>
                  <td className="py-4 px-6 text-stone-500">
                    Limited to water-based instant porridge
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. In-Depth Nepali Parent FAQ Section */}
      <section className="py-16 bg-white border-t border-[#EAE3D6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#7A5230]">
              Pediatric Guidance
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#1A3826] mt-2">
              Frequently Asked Questions: Baby Food in Nepal
            </h2>
            <p className="text-stone-600 text-sm mt-2">
              Common questions answered by pediatric nutrition standards for Nepali families.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D6]">
              <h3 className="font-bold text-base text-[#1A3826]">
                What is the best baby food to start at 6 months in Nepal?
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                Pediatric guidelines recommend single-ingredient foods that are easy on an infant’s digestive tract. 
                Nature’s Mud <strong>Banana Powder</strong>, <strong>Sweet Potato Powder</strong>, and <strong>Carrot Powder</strong> 
                mixed with warm water or expressed breastmilk are ideal first foods. Traditional roasted <strong>Makhana (Fox Nut) Lito</strong> 
                is also beloved across Nepal because it is light, hypoallergenic, and high in calcium.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D6]">
              <h3 className="font-bold text-base text-[#1A3826]">
                What is the &quot;3-Day Wait Rule&quot; for introducing new baby foods?
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                When introducing any new food (such as Banana Powder or Avocado), feed it for 3 consecutive days without introducing any other new ingredient. 
                This allows you to easily identify if the baby develops skin rashes, bloating, unusual diarrhea, or allergic reactions to that specific food.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D6]">
              <h3 className="font-bold text-base text-[#1A3826]">
                Why should I NEVER give honey or table salt to a baby under 12 months?
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                <strong>Honey:</strong> Can contain spores of <em>Clostridium botulinum</em> bacteria which can cause infant botulism, a rare but life-threatening illness in children under 1 year. 
                <strong>Salt:</strong> An infant’s kidneys are still developing and cannot filter excess sodium. Food for babies under 12 months should have 0% added salt and 0% refined cane sugar. Use <strong>Dates Powder</strong> for natural, mineral-rich fruit sweetness instead.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D6]">
              <h3 className="font-bold text-base text-[#1A3826]">
                How should nuts (Almonds, Cashews, Walnuts) be fed to babies in Nepal?
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                <strong>NEVER give whole nuts to babies or young children under 4 years old</strong> due to fatal choking hazards. 
                Nuts must always be soaked, peeled, and pulverized into a microscopic powder or blended into a silky-smooth nut butter. 
                For babies 8–10 months, soak Nature’s Mud Raw Almonds, peel the skins, grind to a fine paste, and stir 1/2 teaspoon into warm morning lito.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D6]">
              <h3 className="font-bold text-base text-[#1A3826]">
                Can I use Nature’s Mud Cold-Pressed Virgin Coconut Oil for baby massage?
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                Yes! Nature’s Mud Cold-Pressed Extra Virgin Coconut Oil (180ml &amp; 500ml) is 100% pure, food-grade, unrefined oil without chemical solvents or perfumes. 
                It is dermatologically gentle for daily newborn skin massage, preventing cradle cap and soothing dry patches, especially during Kathmandu’s dry winter months. From 8 months onward, 1/4 teaspoon can also be added into baby’s warm jaulo to provide wholesome dietary lauric acid and calories.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D6]">
              <h3 className="font-bold text-base text-[#1A3826]">
                Is Himalayan Shilajit safe for babies, toddlers, or nursing mothers?
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                <strong>NO. Shilajit is strictly prohibited for babies, toddlers, pregnant women, and breastfeeding/nursing mothers.</strong>{' '}
                Shilajit contains high concentrations of fulvic acid and trace minerals intended exclusively for non-pregnant, non-lactating adults and is intentionally excluded from our baby weaning guide.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EAE3D6]">
              <h3 className="font-bold text-base text-[#1A3826]">
                How do I store Nature’s Mud powders in Nepal’s humid monsoon season?
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                All Nature’s Mud powders are packaged in airtight glass jars. Always keep the lid tightly secured immediately after scooping. Store in a cool, dry pantry away from kitchen steam and stove heat. <strong>Never insert a wet spoon into the jar</strong>, as any moisture can cause clumping in pure produce powders that contain zero anti-caking chemicals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Footer Call-to-Action */}
      <section className="py-16 bg-[#1A3826] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl font-heading font-bold text-[#D9A441]">
            Order Pure, Clean Baby Weaning Whole Foods Today
          </h2>
          <p className="text-emerald-100/90 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Fast doorstep delivery across Kathmandu, Lalitpur, Bhaktapur, Pokhara, Chitwan, and all 77 districts of Nepal. 
            Free delivery on orders over Rs. 3,000.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/products?category=powders"
              className="px-8 py-3.5 rounded-full bg-[#D9A441] hover:bg-[#c99532] text-[#1A3826] font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
            >
              Shop Weaning Powders
            </Link>
            <a
              href="https://wa.me/9779713888002?text=Hello%20Nature's%20Mud!%20I%20would%20like%20to%20order%20baby%20weaning%20foods."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-colors"
            >
              Order via WhatsApp Desk
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
