import { getAllHybridProfiles } from '@/lib/data/hybrid-recipe-data';
import VlogsHubClient from '@/components/VlogsHubClient';

export const metadata = {
  title: {
    absolute: 'Kitchen Vblogs & Hybrid Recipes Nepal | NatureMud',
  },
  description:
    'Explore kitchen video guides, food preservation ratios, visual tutorials & customizable hybrid recipes across all 38 NatureMud whole foods.',
  alternates: {
    canonical: 'https://naturesmud.com/vlogs',
  },
  openGraph: {
    title: 'Video Blogs (Vblogs) & Multi-Genre Hybrid Recipes | NaturesMud',
    description:
      '38 product Vblog scripts and customizable hybrid recipes across Homestead, Nepali Kitchen, Gym, Baby Care, Cafe Bowls, Trail Crunch, Desserts & Ayurvedic Rituals.',
    url: 'https://naturesmud.com/vlogs',
    siteName: 'NaturesMud',
    type: 'website',
  },
};

export default function VlogsPage() {
  const profiles = getAllHybridProfiles();
  return <VlogsHubClient profiles={profiles} />;
}
