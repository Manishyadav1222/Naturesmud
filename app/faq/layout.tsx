import type { Metadata } from 'next';
import { faqs } from '@/lib/data/content';

export const metadata: Metadata = {
  title: {
    absolute: 'Frequently Asked Questions | Baby Food & Superfoods Nepal',
  },
  description:
    'Answers on NaturesMud baby weaning powders (6m+), dates powder, dehydrated fruits, monsoon storage, unit prices, and Cash on Delivery across Nepal.',
  alternates: {
    canonical: 'https://naturesmud.com/faq',
  },
  openGraph: {
    title: 'FAQ — Baby Weaning, Superfoods, Storage & Delivery in Nepal | NatureMud',
    description:
      'Everything you need to know about NatureMud 0-additive superfood powders, dehydrated fruits, baby weaning nutrition, and delivery across Nepal.',
    url: 'https://naturesmud.com/faq',
    siteName: 'NatureMud',
    type: 'website',
  },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'FAQPage',
      '@id': 'https://naturesmud.com/faq#faqpage',
      url: 'https://naturesmud.com/faq',
      name: 'NaturesMud Nepal — Frequently Asked Questions',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://naturesmud.com' },
        { '@type': 'ListItem', position: 2, name: 'FAQ', item: 'https://naturesmud.com/faq' },
      ],
    },
  ],
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}
