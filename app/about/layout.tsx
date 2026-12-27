import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Our Story & Farmer Sourcing in Nepal | NatureMud',
  },
  description:
    'Read the story behind NatureMud Nepal, founded by Kishor G.C. (Kishor GC) — promoting Nepali farmers, local jobs, and 100% pure whole foods across Nepal.',
  alternates: {
    canonical: 'https://naturesmud.com/about',
  },
  openGraph: {
    title: 'Our Story & Farmer Sourcing in Nepal | NatureMud',
    description:
      'Read the story behind NatureMud Nepal, founded by Kishor G.C. (Kishor GC) — promoting Nepali farmers, local jobs, and 100% pure whole foods across Nepal.',
    url: 'https://naturesmud.com/about',
    siteName: 'NatureMud',
    type: 'website',
  },
};

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': 'https://naturesmud.com/about#webpage',
      url: 'https://naturesmud.com/about',
      name: 'About NatureMud Nepal — Story of Founder Kishor G.C. & Farmer Sourcing',
      description:
        'The story behind NatureMud Nepal, founded by Kishor G.C. (Kishor GC) — promoting Nepali products, supporting local farmers, creating local employment, and delivering pure whole foods across Nepal.',
      isPartOf: { '@id': 'https://naturesmud.com/#website' },
      about: { '@id': 'https://naturesmud.com/#organization' },
      mainEntity: { '@id': 'https://naturesmud.com/#organization' },
    },
    {
      '@type': 'Organization',
      '@id': 'https://naturesmud.com/#organization',
      name: 'NatureMud',
      legalName: 'NatureMud Nepal',
      url: 'https://naturesmud.com',
      founder: { '@id': 'https://naturesmud.com/#founder' },
    },
    {
      '@type': 'Person',
      '@id': 'https://naturesmud.com/#founder',
      name: siteConfig.founder.name,
      alternateName: siteConfig.founder.alternateNames,
      jobTitle: siteConfig.founder.role,
      description: siteConfig.founder.bio,
      url: siteConfig.founder.profileUrl,
      worksFor: { '@id': 'https://naturesmud.com/#organization' },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://naturesmud.com/about#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Who is the founder of NatureMud (NaturesMud Nepal)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Kishor GC (Kishor G.C.) is the founder of NatureMud (NaturesMud Nepal). He focuses on promoting Nepali agricultural products, supporting local farmers, creating local employment, and providing dependable service across Nepal.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does NatureMud support Nepali farmers and local employment?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'NatureMud sources across Nepal’s Terai lowlands, Mid-Hills, and high Himalayan belt with honest origin labeling, and handles sorting, low-temperature dehydration, milling, hygienic packing, customer care, and 77-district dispatch locally to build sustainable livelihoods in Nepal.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://naturesmud.com' },
        { '@type': 'ListItem', position: 2, name: 'Our Story & Sourcing', item: 'https://naturesmud.com/about' },
      ],
    },
  ],
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
    </>
  );
}
