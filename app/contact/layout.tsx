import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'Contact NatureMud Nepal | Kathmandu Hub & Orders',
  },
  description:
    'Contact NatureMud Nepal at +977-9713888002 or info@naturesmud.com. Kathmandu hub, WhatsApp orders & partner outlets across Kathmandu & Pokhara.',
  alternates: {
    canonical: 'https://naturesmud.com/contact',
  },
  openGraph: {
    title: 'Contact NatureMud Nepal | Kathmandu Hub & Orders',
    description:
      'Contact NatureMud Nepal at +977-9713888002 or info@naturesmud.com. Kathmandu hub, WhatsApp orders & partner outlets across Kathmandu & Pokhara.',
    url: 'https://naturesmud.com/contact',
    siteName: 'NatureMud',
    type: 'website',
  },
};

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': 'https://naturesmud.com/contact#webpage',
      url: 'https://naturesmud.com/contact',
      name: 'Contact NaturesMud Nepal',
      description:
        'Customer service, direct WhatsApp orders, wholesale inquiries, and retail partner outlets across Nepal.',
      isPartOf: { '@id': 'https://naturesmud.com/#website' },
      mainEntity: { '@id': 'https://naturesmud.com/#organization' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://naturesmud.com' },
        { '@type': 'ListItem', position: 2, name: 'Contact Us', item: 'https://naturesmud.com/contact' },
      ],
    },
  ],
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
    </>
  );
}
