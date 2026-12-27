import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'Free Delivery & Pink Salt Offers | NatureMud Nepal',
  },
  description:
    'Get Free Delivery across Nepal over Rs. 3,000 & Free 200g Himalayan Pink Salt over Rs. 5,000, plus pure superfood value combos from NatureMud.',
  alternates: {
    canonical: 'https://naturesmud.com/offers',
  },
  openGraph: {
    title: 'Free Delivery & Himalayan Pink Salt Offers | NatureMud',
    description:
      'Enjoy Free Delivery across Nepal over Rs. 3,000 and Free Himalayan Pink Salt (200 GM) on orders over Rs. 5,000+.',
    url: 'https://naturesmud.com/offers',
    siteName: 'NatureMud',
    type: 'website',
  },
};

const offersJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': 'https://naturesmud.com/offers#webpage',
      url: 'https://naturesmud.com/offers',
      name: 'NaturesMud Superfood Combos, Baby Bundles & Healthy Gift Hampers in Nepal',
      description:
        'Value bundles of 100% pure Himalayan superfood powders, dehydrated fruits, nuts, and seeds.',
      isPartOf: { '@id': 'https://naturesmud.com/#website' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://naturesmud.com' },
        { '@type': 'ListItem', position: 2, name: 'Offers & Combos', item: 'https://naturesmud.com/offers' },
      ],
    },
  ],
};

export default function OffersLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(offersJsonLd) }}
      />
    </>
  );
}
