import BlogListClient from '@/components/BlogListClient';
import { fetchLiveBlogs } from '@/lib/live-catalog';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: {
    absolute: 'Superfood, Baby Weaning & Nutrition Guides | NaturesMud',
  },
  description:
    'Read in-depth Nepali nutrition guides on baby weaning (from 6M), Dates Powder, Beetroot, Moringa, Dry Fruits, Seeds & monsoon food storage in Nepal.',
  alternates: {
    canonical: 'https://naturesmud.com/blog',
  },
  openGraph: {
    title: 'Superfood, Baby Weaning & Nutrition Guides | NaturesMud',
    description:
      'Read in-depth Nepali nutrition guides on baby weaning (from 6M), Dates Powder, Beetroot, Moringa, Dry Fruits, Seeds & monsoon food storage in Nepal.',
    url: 'https://naturesmud.com/blog',
    siteName: 'NaturesMud',
    type: 'website',
  },
};

const getBlogNumericId = (id: unknown): number => {
  const m = String(id ?? '').match(/(\d+)/);
  return m ? Number(m[1]) : 0;
};

export default async function BlogPage() {
  const liveBlogs = await fetchLiveBlogs();
  const posts = [...liveBlogs]
    .sort((a, b) => {
      const timeA = new Date(a.date || 0).getTime() || 0;
      const timeB = new Date(b.date || 0).getTime() || 0;
      if (timeB !== timeA) return timeB - timeA;
      return getBlogNumericId(b.id) - getBlogNumericId(a.id);
    })
    .map(({ content, faqs, keyTakeaways, wallpapers, ...summary }) => ({
      ...summary,
      content: [],
    }));

  return <BlogListClient initialPosts={posts} />;
}