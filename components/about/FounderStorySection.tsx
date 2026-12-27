'use client';

import React from 'react';
import Link from 'next/link';
import {
  UserCheck,
  Sprout,
  Users,
  ShieldCheck,
  HeartHandshake,
  Quote,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  BookOpen,
} from 'lucide-react';

interface FounderStorySectionProps {
  lang: 'en' | 'np';
}

const STORY_CHAPTERS = [
  {
    id: 'search-for-purity',
    number: '01',
    title: 'A Vision Born from the Search for Purity',
    lead: 'Every meaningful journey begins with a question. For Naturesmud, that question was simple:',
    pullQuote:
      'Why should finding pure, natural and trustworthy food be so difficult in a world surrounded by food products?',
    paragraphs: [
      'In an age when food production is increasingly driven by convenience, artificial additives, synthetic colours, preservatives and excessive processing, the founder of Naturesmud, Kishor G.C., began to think differently about the food we consume every day.',
      'He believed that food should remain close to its natural form. It should nourish our families, preserve the goodness of nature and give consumers confidence in what they bring to their dining tables.',
      'This belief became the foundation of Naturesmud.',
      'Naturesmud was born from a simple yet powerful ambition: to make pure, natural, thoughtfully processed food accessible to consumers while creating meaningful opportunities for Nepal’s agricultural communities.',
      'It was never meant to be just another food brand. It was envisioned as a movement towards cleaner food choices, responsible food production, local entrepreneurship and a stronger connection between Nepali farmers and consumers.',
    ],
  },
  {
    id: 'nepal-has-more-to-offer',
    number: '02',
    title: 'The Belief That Nepal Has More to Offer',
    paragraphs: [
      'Nepal is blessed with extraordinary agricultural diversity. From the fertile plains of the Terai to the beautiful mid-hills and the high Himalayan regions, our country has an abundance of fruits, vegetables, grains, herbs, nuts and other agricultural resources.',
      'Behind every harvest are farmers who work tirelessly, often under challenging conditions, to bring food to our communities.',
      'Yet, an important question remained: Are we creating enough value from what our farmers produce?',
      'Many agricultural products are sold in their raw form, often without adequate processing, attractive packaging, proper storage or access to larger markets. Seasonal produce can lose its value when it cannot be processed or preserved effectively. Farmers may invest months of hard work but receive only a small share of the final value of their products.',
      'Kishor saw an opportunity to change this.',
      'He envisioned a future where Nepali agricultural produce would not simply leave the farm as a raw commodity. Instead, it could be carefully transformed into high-quality, value-added food products that could reach modern households, retail shelves and potentially international markets.',
    ],
    pullQuote: 'The idea was to bring more value to what Nepal already grows.',
    closingParagraphs: [
      'Rather than looking only at imported food products, Naturesmud would explore the potential of local ingredients, develop innovative processing methods and create products that celebrate the richness of Nepal’s agricultural heritage.',
    ],
  },
  {
    id: 'modern-food-innovation',
    number: '03',
    title: 'From Nature’s Harvest to Modern Food Innovation',
    paragraphs: [
      'At Naturesmud, we believe that nature provides the ingredients; our responsibility is to handle them with care.',
      'This philosophy drives our approach to product development.',
      'We explore ways to transform fruits, vegetables, grains, nuts, seeds and other natural ingredients into convenient, nutritious and versatile food products.',
      'Through food processing and value addition, ingredients can take on new possibilities. Fresh produce can become dehydrated fruits, vegetables can become convenient powders, traditional ingredients can be developed into modern food products, and locally available agricultural resources can reach consumers in new and exciting forms.',
      'Our product range reflects this vision, bringing together dehydrated fruits, single-ingredient food powders, nuts, seeds, cold-pressed oils, Himalayan salts and innovative everyday food solutions.',
      'From beetroot powder and dates powder to dehydrated fruits, roasted makhana, natural food blends and other wholesome products, every category represents our belief that good food should be both convenient and thoughtfully made.',
      'We want consumers to rediscover the goodness of simple ingredients without unnecessary complications.',
      'Our guiding philosophy is straightforward:',
    ],
    pullQuote:
      'Keep food as close to nature as possible. Avoid unnecessary additives. Preserve ingredient integrity. Deliver quality that consumers can trust.',
  },
  {
    id: 'purity-is-a-responsibility',
    number: '04',
    title: 'Purity Is Not Just a Promise. It Is a Responsibility.',
    paragraphs: [
      'We understand that consumers are becoming increasingly conscious of what they eat and what goes into their food.',
      'Parents want better food choices for their children. Families want reliable everyday ingredients. Health-conscious individuals want products that fit into their lifestyles without compromising on quality.',
      'At Naturesmud, we take this responsibility seriously.',
      'We believe that a good food product begins long before it reaches the packaging stage. It starts with ingredient selection, sourcing, cleaning, processing, handling, storage and quality control.',
      'That is why we place importance on hygienic processing environments, appropriate food-processing techniques, moisture management, careful handling and suitable packaging.',
      'We focus on single-ingredient products wherever possible, avoiding unnecessary fillers, artificial colours, synthetic flavours and preservatives.',
      'We also believe that the quality of food must be protected after processing. Good packaging is not simply about appearance; it is an important part of maintaining product freshness, protecting ingredients from moisture and contamination, and delivering a consistent consumer experience.',
      'Our use of thoughtfully selected glass jars, food-grade containers and protective stand-up pouches reflects this commitment.',
      'We want every Naturesmud product to communicate the same message when a customer holds it in their hands:',
    ],
    pullQuote: 'This is food that has been handled with care.',
  },
  {
    id: 'nepali-agriculture-next-level',
    number: '05',
    title: 'Taking Nepali Agricultural Produce to the Next Level',
    paragraphs: [
      'One of the strongest motivations behind Naturesmud is to create greater value for Nepal’s agricultural sector.',
      'We believe that Nepal should not remain only a producer of raw agricultural commodities. We have the opportunity to become a country known for innovative, high-quality, value-added food products.',
      'Imagine a Nepali farmer growing apples in Mustang, cultivating fruits in the Terai, harvesting vegetables in the hills or producing traditional agricultural ingredients in the mountains.',
      'With appropriate processing infrastructure, technology, packaging and market access, these agricultural products can become much more than raw produce.',
      'They can be transformed into premium dehydrated fruits, natural powders, healthy snacks, convenient food ingredients and products with a longer marketable life.',
      'This is where Naturesmud wants to contribute.',
      'By building relationships with local agricultural producers and exploring opportunities across Nepal’s diverse growing regions, we aim to strengthen the connection between farmers, food processors and end consumers.',
      'Our ambition is to encourage local sourcing wherever practical, develop products using Nepali agricultural resources and create a stronger market for locally grown produce.',
      'We want farmers to see that their harvest has possibilities beyond traditional markets.',
      'We want food processing to become a meaningful bridge between agriculture and entrepreneurship.',
      'And most importantly, we want more of the value created from Nepal’s agricultural resources to remain within Nepal.',
    ],
  },
  {
    id: 'empowering-farmers',
    number: '06',
    title: 'Empowering Farmers Through Value Addition',
    paragraphs: [
      'For us, farmer empowerment is not just a statement for marketing. It is an important part of the future we want to build.',
      'A farmer’s contribution should not end when a crop leaves the field.',
      'We believe that farmers deserve better opportunities, stronger market connections and greater recognition for the work they do.',
      'By creating demand for locally available agricultural ingredients, developing value-added products and building relationships with growers, Naturesmud hopes to contribute to a more sustainable agricultural ecosystem.',
      'Our long-term vision is to work more closely with farming communities, encourage better post-harvest practices, explore contract farming and develop sourcing partnerships that create mutual value.',
      'We want to help reduce the gap between agricultural production and consumer markets.',
      'We also recognise that value addition can help address some of the challenges associated with seasonal produce, post-harvest losses and limited processing facilities.',
      'A well-managed processing system can create new opportunities for agricultural products that might otherwise struggle to reach wider markets.',
      'Our dream is to build a business where the success of the brand is also connected to the progress of the people who help make its products possible.',
    ],
    pullQuote:
      'When farmers prosper, communities become stronger. When local agriculture grows, Nepal grows.',
  },
  {
    id: 'traditional-and-modern',
    number: '07',
    title: 'Combining Traditional Goodness with Modern Standards',
    paragraphs: [
      'We believe the future of Nepali food lies in bringing together the best of two worlds: the richness of our traditional agricultural resources and the possibilities of modern food technology.',
      'Traditional foods have always been an important part of our culture. However, changing lifestyles mean that consumers increasingly look for convenience, consistency, attractive presentation and reliable product quality.',
      'Naturesmud aims to connect these expectations.',
      'We explore modern dehydration, drying, milling and food-processing techniques to create products that are convenient for contemporary households while respecting the natural identity of their ingredients.',
      'We believe that locally produced food can compete with international products when it is supported by the right technology, quality systems, product development and presentation.',
      'We want Nepali products to stand confidently on modern retail shelves, in premium supermarkets and in the kitchens of consumers who appreciate quality.',
      'For us, innovation does not mean moving away from nature.',
      'It means using knowledge and technology to make nature’s goodness more accessible.',
    ],
  },
  {
    id: 'quality-customers-trust',
    number: '08',
    title: 'Quality That Customers Can See and Trust',
    paragraphs: [
      'We believe that consumers deserve more than attractive words on a package.',
      'They deserve consistency, transparency and responsible food handling.',
      'That is why we want quality to be reflected in every stage of the Naturesmud journey.',
      'From selecting ingredients to processing, packaging and dispatch, we strive to build systems that support product quality and consumer confidence.',
      'Our packaging philosophy is equally important.',
      'We believe that natural food products deserve packaging that protects their quality and represents their value. Every jar, pouch, label and product presentation should reflect the care invested in the food inside.',
      'We have chosen to give importance to clean, premium and informative packaging because we want Nepali food products to meet the expectations of modern consumers.',
      'But beautiful packaging must always be supported by genuine product quality.',
    ],
    pullQuote:
      'Our ambition is simple: deliver the quality of an international-standard food brand while proudly representing Nepal.',
  },
];

const VISION_BULLETS = [
  'Nepali agricultural produce receives greater recognition and value.',
  'Farmers have better opportunities to connect with organised markets.',
  'Local ingredients are transformed into innovative, high-quality products.',
  'Food processing creates employment and entrepreneurial opportunities.',
  'Consumers have access to convenient food products made with care.',
  'Nepali brands can compete through quality, innovation and professional presentation.',
];

const FOUNDER_MESSAGE_PARAGRAPHS = [
  'When I started thinking about Naturesmud, my vision was not simply to introduce another range of food products into the market.',
  'I wanted to create something that stood for a purpose.',
  'I have always believed that nature gives us some of the finest ingredients, and we should learn how to preserve, process and present them responsibly. Consumers should not have to compromise on food quality when choosing convenience.',
  'At the same time, I believe Nepal has enormous agricultural potential. Our farmers work hard, our land produces a wonderful variety of ingredients, and our agricultural resources deserve greater recognition.',
  'I wanted to explore how we could bring these two opportunities together.',
  'How could we create better food products for consumers while also creating more value for the farmers and communities behind those ingredients?',
  'That question became one of the driving forces behind Naturesmud.',
  'My dream is to see Nepali agricultural products transformed into premium, well-packaged and internationally competitive food products. I want to see our farmers benefit from a stronger value chain, our young entrepreneurs explore food innovation, and our consumers develop greater confidence in locally produced food.',
  'I know this journey requires patience, dedication and continuous learning. We are still growing, improving and discovering new possibilities every day.',
  'But our purpose remains clear.',
  'We want to build a brand that stands for purity, quality, innovation and responsibility.',
  'A brand that respects nature, values farmers and puts consumers first.',
  'Because I believe that when we create value from our own resources, we are not just building a business. We are contributing to a stronger future for our country.',
  'That is the vision behind Naturesmud.',
];

const NEPALI_CHAPTER_HIGHLIGHTS = [
  {
    number: '01',
    title: 'शुद्धताको खोजीबाट जन्मिएको सोच',
    body: 'कृत्रिम रङ, प्रिजर्भेटिभ र अत्यधिक प्रशोधनको युगमा संस्थापक किशोर जिसी (Kishor G.C.) ले एउटै सरल प्रश्न सोध्नुभयो — शुद्ध, प्राकृतिक र विश्वासिलो खाना पाउन यति गाह्रो किन हुनुपर्छ? यही सोचबाट नेचर्स मडको जन्म भयो।',
  },
  {
    number: '02',
    title: 'नेपालको कृषि क्षमता र किसानको मूल्य',
    body: 'तराईको उर्वर फाँटदेखि पहाडी पाखा र उच्च हिमाली भेगसम्म नेपाल विविध कृषि उपजले भरिपूर्ण छ। कच्चा बालीलाई आधुनिक प्रशोधन, स्वच्छ प्याकेजिङ र बजार पहुँचमार्फत मूल्य-अभिवृद्धि (value addition) गरी मूल्य नेपालमै राख्नु नै हाम्रो उद्देश्य हो।',
  },
  {
    number: '03',
    title: 'आधुनिक खाद्य नवप्रवर्तन र पारदर्शी गुणस्तर',
    body: 'कम तापक्रम डिहाइड्रेसन, कोल्ड-मिलिङ र काँचका जार तथा सुरक्षित पाउचमार्फत फलफूल, तरकारी, ड्राइ फ्रुट्स, सिड्स, कोल्ड-प्रेस तेल र हिमाली नुनलाई प्राकृतिक रूपकै नजिक राखी बिना अनावश्यक मिसावट तयार गरिन्छ।',
  },
  {
    number: '04',
    title: 'किसान, रोजगारी र नेपालको भविष्य',
    body: 'किसानलाई संगठित बजारसँग जोड्दै, प्रशोधन र प्याकेजिङमार्फत स्वदेशमै रोजगारी सिर्जना गर्दै, र नेपाली उपभोक्तालाई अन्तर्राष्ट्रिय स्तरको गुणस्तरीय स्वदेशी ब्रान्ड प्रदान गर्दै नेपालको कृषि अर्थतन्त्रलाई बलियो बनाउने हाम्रो दीर्घकालीन सपना हो।',
  },
];

export default function FounderStorySection({ lang }: FounderStorySectionProps) {
  const isEn = lang === 'en';

  return (
    <section id="leadership" className="py-20 bg-[#FAF8F5] border-b border-stone-200/80">
      <div id="sourcing-journey" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Top Founder & Leadership Overview Card */}
        <div className="bg-white rounded-3xl p-7 sm:p-10 lg:p-12 border border-stone-200/90 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#3A6B35] bg-emerald-50 px-4 py-1.5 rounded-full">
              <UserCheck className="w-3.5 h-3.5" />
              {isEn ? 'Official Leadership & Founder Story' : 'आधिकारिक नेतृत्व तथा संस्थापकको कथा'}
            </span>

            <div className="space-y-2">
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-stone-900 tracking-tight leading-tight">
                {isEn ? 'The Story Behind Naturesmud' : 'नेचर्स मड पछाडिको कथा'}
              </h2>
              <p className="font-heading font-semibold text-lg sm:text-xl text-[#3A6B35]">
                {isEn
                  ? 'Rooted in Nature. Inspired by Nepal. Created for a Healthier Tomorrow.'
                  : 'प्रकृतिमा जरा गाडेको। नेपालबाट प्रेरित। स्वस्थ भोलिका लागि सिर्जित।'}
              </p>
            </div>

            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
              {isEn ? (
                <>
                  Founded by <strong className="text-stone-900">Kishor G.C.</strong> (Kishor GC), Naturesmud is built on a simple commitment: keep food close to its natural form, create greater value from Nepal’s agricultural harvests, support local farmers and communities, and deliver quality that families can trust every day.
                </>
              ) : (
                <>
                  <strong className="text-stone-900">किशोर जिसी (Kishor G.C.)</strong> द्वारा स्थापित नेचर्स मड एउटा सरल प्रतिबद्धतामा आधारित छ — खानालाई प्राकृतिक रूपकै नजिक राख्ने, नेपाली कृषि उपजमा मूल्य-अभिवृद्धि गर्ने, स्थानीय किसान र रोजगारीलाई साथ दिने, र प्रत्येक परिवारले विश्वास गर्न सक्ने गुणस्तरीय सेवा दिने।
                </>
              )}
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="#founder-message"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3A6B35] hover:bg-[#2f582b] text-white font-bold text-xs sm:text-sm transition-colors shadow-xs"
              >
                <Quote className="w-3.5 h-3.5" />
                <span>{isEn ? 'Read Founder’s Message' : 'संस्थापकको सन्देश पढ्नुहोस्'}</span>
              </a>
              <a
                href="#story-behind-naturesmud"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF8F5] hover:bg-stone-200 border border-stone-200 text-stone-800 font-semibold text-xs sm:text-sm transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#3A6B35]" />
                <span>{isEn ? 'Read the Full Story' : 'सम्पूर्ण कथा पढ्नुहोस्'}</span>
              </a>
            </div>
          </div>

          {/* Right Sidebar: Verified Leadership & Commitments */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-[#FAF8F5] rounded-2xl p-6 border border-stone-200/80 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-[#3A6B35]">
                {isEn ? 'Verified Leadership & Entity' : 'प्रमाणित संस्थागत विवरण'}
              </div>
              <dl className="space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between gap-3 border-b border-stone-200/70 pb-2">
                  <dt className="text-stone-500 font-medium">{isEn ? 'Founder' : 'संस्थापक'}</dt>
                  <dd className="font-bold text-stone-900 text-right">Kishor G.C.</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-stone-200/70 pb-2">
                  <dt className="text-stone-500 font-medium">{isEn ? 'Brand' : 'ब्रान्ड'}</dt>
                  <dd className="font-semibold text-stone-900 text-right">NatureMud Nepal</dd>
                </div>
                <div className="flex justify-between gap-3 border-b border-stone-200/70 pb-2">
                  <dt className="text-stone-500 font-medium">{isEn ? 'Headquarters' : 'मुख्य कार्यालय'}</dt>
                  <dd className="font-semibold text-stone-800 text-right">Sitapaila, Kathmandu</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-stone-500 font-medium">{isEn ? 'Official Site' : 'आधिकारिक वेबसाइट'}</dt>
                  <dd className="font-semibold text-[#3A6B35] text-right">naturesmud.com</dd>
                </div>
              </dl>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              {[
                {
                  icon: Sprout,
                  titleEn: 'Promoting Nepali Farmers',
                  titleNp: 'नेपाली किसानको प्रवर्द्धन',
                  descEn: 'Turning Terai, Mid-Hill & Himalayan harvests into value-added whole foods.',
                  descNp: 'तराई, पहाड र हिमाली उपजलाई मूल्य-अभिवृद्धि गरी बजारसम्म जोड्दै।',
                },
                {
                  icon: Users,
                  titleEn: 'Creating Local Employment',
                  titleNp: 'स्वदेशमै रोजगारी सिर्जना',
                  descEn: 'Building livelihoods across processing, packaging, retail, and 77-district dispatch.',
                  descNp: 'प्रशोधन, प्याकेजिङ, शोरुम सेवा र देशव्यापी डेलिभरीमार्फत स्थानीय रोजगारी।',
                },
                {
                  icon: ShieldCheck,
                  titleEn: 'Quality & Reliable Service',
                  titleNp: 'गुणस्तरीय र भरपर्दो सेवा',
                  descEn: 'Hygienic batch handling, protective packaging, and transparent customer care.',
                  descNp: 'स्वच्छ प्रशोधन, सुरक्षित प्याकिङ र पारदर्शी ग्राहक सेवा।',
                },
              ].map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.titleEn}
                    className="bg-[#FAF8F5] rounded-2xl p-3.5 border border-stone-200/80 flex items-start gap-3"
                  >
                    <span className="w-8 h-8 rounded-xl bg-emerald-100 text-[#3A6B35] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-heading font-bold text-xs sm:text-sm text-stone-900">
                        {isEn ? pillar.titleEn : pillar.titleNp}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-stone-600 leading-relaxed mt-0.5">
                        {isEn ? pillar.descEn : pillar.descNp}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full Story Body — Verbatim English Editorial Narrative / Concise Nepali Edition */}
        <div id="story-behind-naturesmud" className="space-y-10">
          {isEn ? (
            <>
              {/* Chapter Quick Jump Bar */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/80 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3A6B35] mb-3">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Story Chapters</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {STORY_CHAPTERS.map((ch) => (
                    <a
                      key={ch.id}
                      href={`#${ch.id}`}
                      className="px-3 py-1.5 rounded-full bg-[#FAF8F5] hover:bg-emerald-50 border border-stone-200 text-xs font-semibold text-stone-700 hover:text-[#3A6B35] transition-colors"
                    >
                      <span className="text-[#3A6B35] font-bold mr-1">{ch.number}</span>
                      {ch.title}
                    </a>
                  ))}
                  <a
                    href="#vision-for-nepal"
                    className="px-3 py-1.5 rounded-full bg-[#FAF8F5] hover:bg-emerald-50 border border-stone-200 text-xs font-semibold text-stone-700 hover:text-[#3A6B35] transition-colors"
                  >
                    <span className="text-[#3A6B35] font-bold mr-1">09</span>
                    A Vision for Nepal
                  </a>
                  <a
                    href="#founder-message"
                    className="px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-[#3A6B35] hover:bg-emerald-100 transition-colors"
                  >
                    Message from Our Founder
                  </a>
                </div>
              </div>

              {/* Chapters 01–08 */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {STORY_CHAPTERS.map((ch) => (
                  <article
                    key={ch.id}
                    id={ch.id}
                    className="bg-white rounded-3xl p-7 sm:p-8 border border-stone-200/80 shadow-xs space-y-4 scroll-mt-24"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-full bg-[#3A6B35]/10 text-[#3A6B35] font-heading font-black text-sm flex items-center justify-center shrink-0">
                        {ch.number}
                      </span>
                      <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-stone-900 leading-snug">
                        {ch.title}
                      </h3>
                    </div>

                    {ch.lead && (
                      <p className="text-stone-700 text-sm sm:text-base leading-relaxed">{ch.lead}</p>
                    )}

                    {/* Leading pull-quote for Chapter 01 */}
                    {ch.id === 'search-for-purity' && ch.pullQuote && (
                      <blockquote className="pl-4 border-l-4 border-[#D9A441] bg-[#FAF8F5] py-3 pr-4 rounded-r-xl italic text-stone-800 font-medium text-sm sm:text-base leading-relaxed">
                        {ch.pullQuote}
                      </blockquote>
                    )}

                    <div className="space-y-3 text-stone-700 text-sm sm:text-[15px] leading-relaxed">
                      {ch.paragraphs.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>

                    {/* Trailing pull-quote for Chapters 02–08 */}
                    {ch.id !== 'search-for-purity' && ch.pullQuote && (
                      <blockquote className="pl-4 border-l-4 border-[#3A6B35] bg-emerald-50/60 py-3 pr-4 rounded-r-xl italic text-[#1C3317] font-semibold text-sm sm:text-base leading-relaxed">
                        {ch.pullQuote}
                      </blockquote>
                    )}

                    {ch.closingParagraphs && (
                      <div className="space-y-3 text-stone-700 text-sm sm:text-[15px] leading-relaxed">
                        {ch.closingParagraphs.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>

              {/* Section 09: More Than a Food Brand: A Vision for Nepal */}
              <article
                id="vision-for-nepal"
                className="bg-white rounded-3xl p-7 sm:p-10 lg:p-12 border border-stone-200/90 shadow-sm space-y-6 scroll-mt-24"
              >
                <div className="max-w-3xl space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#3A6B35] bg-emerald-50 px-3.5 py-1 rounded-full">
                    <Sparkles className="w-3.5 h-3.5" />
                    09 · Beyond Selling Products
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-stone-900">
                    More Than a Food Brand: A Vision for Nepal
                  </h3>
                  <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                    Naturesmud is being built with a vision that goes beyond selling products. We want to contribute to a food ecosystem where:
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {VISION_BULLETS.map((point) => (
                    <div
                      key={point}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200/70"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#3A6B35] shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm font-medium text-stone-800 leading-relaxed">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 text-stone-700 text-sm sm:text-[15px] leading-relaxed max-w-4xl">
                  <p>
                    We know that building this future takes time, investment, research, continuous improvement and strong relationships.
                  </p>
                  <p>
                    There will always be new challenges in sourcing, processing, preservation, packaging and market development. But we believe that meaningful progress comes from staying committed to the right principles.
                  </p>
                  <p>We are not trying to build a brand around temporary trends.</p>
                  <p>
                    We are working towards building something meaningful, something that can grow with farmers, create opportunities for local industries and become a trusted name in Nepali households.
                  </p>
                </div>
              </article>

              {/* Section 10: A Message from Our Founder */}
              <article
                id="founder-message"
                className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#172D13] via-[#22421C] to-[#2F5928] text-white p-8 sm:p-12 lg:p-14 shadow-xl scroll-mt-24"
              >
                <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#D9A441]/15 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />

                <div className="relative z-10 max-w-4xl mx-auto space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-2xl bg-[#D9A441]/20 border border-[#D9A441]/40 text-[#D9A441] flex items-center justify-center">
                      <Quote className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-widest text-[#D9A441]">
                        In His Own Words
                      </span>
                      <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                        A Message from Our Founder
                      </h3>
                    </div>
                  </div>

                  <blockquote className="space-y-4 text-emerald-50/95 text-sm sm:text-base leading-relaxed font-light border-l-2 border-[#D9A441]/60 pl-5 sm:pl-7">
                    {FOUNDER_MESSAGE_PARAGRAPHS.map((para, i) => (
                      <p key={i}>
                        {i === 0 ? `“${para}` : i === FOUNDER_MESSAGE_PARAGRAPHS.length - 1 ? `${para}”` : para}
                      </p>
                    ))}
                  </blockquote>

                  <div className="pt-4 border-t border-white/15">
                    <p className="font-heading font-extrabold text-xl text-[#D9A441]">
                      — Kishor G.C.
                    </p>
                    <p className="text-xs sm:text-sm text-emerald-100/80">
                      Founder, Naturesmud
                    </p>
                  </div>
                </div>
              </article>

              {/* Section 11: Our Promise for Tomorrow */}
              <article
                id="promise-for-tomorrow"
                className="bg-white rounded-3xl p-8 sm:p-10 lg:p-12 border border-stone-200/90 shadow-sm text-center space-y-6"
              >
                <div className="max-w-3xl mx-auto space-y-4">
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#3A6B35] bg-emerald-50 px-4 py-1.5 rounded-full">
                    Looking Ahead
                  </span>
                  <h3 className="font-heading font-extrabold text-2xl sm:text-4xl text-stone-900">
                    Our Promise for Tomorrow
                  </h3>
                  <div className="space-y-3 text-stone-700 text-sm sm:text-base leading-relaxed">
                    <p>
                      We see a future where Nepali agricultural produce is recognised not only for its natural richness but also for the quality of products created from it.
                    </p>
                    <p>
                      A future where farmers receive greater opportunities, food processing becomes an important part of rural economic development, and consumers can proudly choose products made from the resources of their own country.
                    </p>
                    <p>We want Naturesmud to become part of that journey.</p>
                    <p>
                      Every new product we develop, every sourcing relationship we build, every improvement we make in our processing systems and every customer who chooses our products brings us one step closer to that vision.
                    </p>
                    <p>
                      We may have started with a simple search for pure, natural and additive-free food, but our ambition has grown into something much bigger.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 text-left">
                    {[
                      'It is about creating value from nature.',
                      'It is about respecting the people behind our food.',
                      'It is about bringing innovation to local agriculture.',
                      'And it is about showing the world what Nepal can produce.',
                    ].map((line) => (
                      <div
                        key={line}
                        className="p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 text-xs sm:text-sm font-semibold text-stone-800 leading-snug"
                      >
                        {line}
                      </div>
                    ))}
                  </div>

                  <div className="pt-6 space-y-1.5">
                    <p className="font-heading font-extrabold text-xl sm:text-2xl text-[#3A6B35] italic">
                      Naturesmud — Pure Food. Real Nature.
                    </p>
                    <p className="text-sm sm:text-base font-medium text-stone-600">
                      Rooted in Nepal. Inspired by Nature. Created with Purpose.
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/facts#brand-entity"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs sm:text-sm transition-colors"
                    >
                      <span>View Verified Brand Facts</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {NEPALI_CHAPTER_HIGHLIGHTS.map((item) => (
                  <article
                    key={item.number}
                    className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/80 shadow-xs space-y-3"
                  >
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#3A6B35]/10 text-[#3A6B35] font-heading font-black text-sm">
                      {item.number}
                    </span>
                    <h3 className="font-heading font-extrabold text-xl text-stone-900">
                      {item.title}
                    </h3>
                    <p className="text-stone-700 text-sm leading-relaxed">{item.body}</p>
                  </article>
                ))}
              </div>
              <article
                id="founder-message"
                className="rounded-3xl bg-gradient-to-br from-[#172D13] via-[#22421C] to-[#2F5928] text-white p-8 sm:p-10 shadow-xl space-y-4"
              >
                <h3 className="font-heading font-extrabold text-2xl text-[#D9A441]">
                  संस्थापकको सन्देश — किशोर जिसी (Kishor G.C.)
                </h3>
                <p className="text-emerald-50/95 text-sm sm:text-base leading-relaxed font-light">
                  “नेचर्स मड सुरु गर्दा मेरो उद्देश्य केवल बजारमा अर्को खाद्य ब्रान्ड ल्याउनु थिएन। म शुद्ध, प्राकृतिक र विश्वासिलो खानासँगै नेपाली किसानहरूको मेहनतलाई सही मूल्य र पहिचान दिन चाहन्थेँ। जब हामी आफ्नै स्रोतबाट मूल्य सिर्जना गर्छौं, तब हामी केवल व्यवसाय होइन, देशको बलियो भविष्य निर्माणमा योगदान पुर्‍याइरहेका हुन्छौं।”
                </p>
                <p className="font-heading font-bold text-lg text-[#D9A441]">
                  — किशोर जिसी (Kishor G.C.), संस्थापक, नेचर्स मड
                </p>
                <p className="text-xs text-emerald-100/80 pt-1">
                  नेचर्स मडको सम्पूर्ण विस्तृत कथा (११ खण्ड) पढ्न माथि दायाँबाट <strong>EN</strong> भाषा चयन गर्नुहोस्।
                </p>
              </article>
            </div>
          )}
        </div>

        {/* Quick Founder Q&A (matches AboutPage FAQPage JSON-LD) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            {
              qEn: 'Who is the founder of NatureMud (NaturesMud Nepal)?',
              qNp: 'नेचर्स मड (NatureMud) का संस्थापक को हुनुहुन्छ?',
              aEn: 'Kishor GC (Kishor G.C.) is the founder of NatureMud (NaturesMud Nepal). He focuses on promoting Nepali agricultural products, supporting local farmers, creating local employment, and providing dependable service across Nepal.',
              aNp: 'किशोर जिसी (Kishor G.C.) नेचर्स मड नेपालका संस्थापक हुनुहुन्छ।',
            },
            {
              qEn: 'How does NatureMud support Nepali farmers and local employment?',
              qNp: 'नेचर्स मडले नेपाली किसान र रोजगारीमा कसरी योगदान पुर्‍याउँछ?',
              aEn: 'NatureMud sources across Nepal’s Terai lowlands, Mid-Hills, and high Himalayan belt with honest origin labeling, and handles sorting, low-temperature dehydration, milling, hygienic packing, customer care, and 77-district dispatch locally to build sustainable livelihoods in Nepal.',
              aNp: 'नेपालका तराई, पहाड र हिमाली भेगका उत्पादन सङ्कलन गरी छनोट, डिहाइड्रेसन, पिसाइ, प्याकेजिङ, ग्राहक सेवा र ७७ वटै जिल्लामा डेलिभरी स्वदेशमै सञ्चालन गरिन्छ।',
            },
          ].map((item) => (
            <div
              key={item.qEn}
              className="bg-white rounded-2xl p-6 border border-stone-200/80 shadow-xs space-y-2"
            >
              <div className="flex items-start gap-2">
                <HeartHandshake className="w-4 h-4 text-[#3A6B35] shrink-0 mt-1" />
                <h3 className="font-heading font-bold text-sm sm:text-base text-stone-900 leading-snug">
                  {isEn ? item.qEn : item.qNp}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed pl-6">
                {isEn ? item.aEn : item.aNp}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
