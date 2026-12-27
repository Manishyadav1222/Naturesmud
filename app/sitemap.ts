import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/site';
import {
  fetchLiveProducts,
  fetchLiveCategories,
  fetchLiveBlogs,
  fetchLiveRecipes,
} from '@/lib/live-catalog';
import { NEPAL_MAJOR_CITIES } from '@/lib/data/nepal-geo-seo';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';
  const now = new Date();

  const [liveProducts, liveCategories, liveBlogs, liveRecipes] = await Promise.all([
    fetchLiveProducts(),
    fetchLiveCategories(),
    fetchLiveBlogs(),
    fetchLiveRecipes(),
  ]);

  // 1. Core Static & Policy Pages (strictly canonical 200 OK indexable URLs)
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
      images: [`${baseUrl}/naturesmud-og-image.jpg`],
    },
    { url: `${baseUrl}/products`, lastModified: now, changeFrequency: 'daily', priority: 0.95 },
    { url: `${baseUrl}/category`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/powders-in-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/powders-in-kathmandu`, lastModified: now, changeFrequency: 'weekly', priority: 0.94 },
    { url: `${baseUrl}/powders-in-pokhara`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/powders-in-chitwan`, lastModified: now, changeFrequency: 'weekly', priority: 0.90 },
    { url: `${baseUrl}/powders-in-butwal`, lastModified: now, changeFrequency: 'weekly', priority: 0.90 },
    { url: `${baseUrl}/powders-in-biratnagar`, lastModified: now, changeFrequency: 'weekly', priority: 0.90 },
    { url: `${baseUrl}/dry-fruits-price-in-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.97 },
    { url: `${baseUrl}/dry-fruits-in-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.96 },
    { url: `${baseUrl}/dry-fruits-in-kathmandu`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/dry-fruits-in-pokhara`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/dehydrated-fruits-in-kathmandu`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/dry-fruits-near-me-kathmandu`, lastModified: now, changeFrequency: 'weekly', priority: 0.94 },
    { url: `${baseUrl}/dehydrated-fruits-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/superfood-powders-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/kiwi-chips-price-in-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/kiwi-chips-in-kathmandu`, lastModified: now, changeFrequency: 'weekly', priority: 0.91 },
    { url: `${baseUrl}/kiwi-chips-near-me-kathmandu`, lastModified: now, changeFrequency: 'weekly', priority: 0.90 },
    { url: `${baseUrl}/pumpkin-powder-price-in-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/pumpkin-powder-in-kathmandu`, lastModified: now, changeFrequency: 'weekly', priority: 0.91 },
    { url: `${baseUrl}/pumpkin-powder-near-me-kathmandu`, lastModified: now, changeFrequency: 'weekly', priority: 0.90 },
    { url: `${baseUrl}/abc-powder-price-in-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/abc-powder-in-kathmandu`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/abc-powder-near-me-kathmandu`, lastModified: now, changeFrequency: 'weekly', priority: 0.91 },
    { url: `${baseUrl}/dried-mix-berries-price-in-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/dried-mix-berries-in-kathmandu`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/dried-mix-berries-near-me-kathmandu`, lastModified: now, changeFrequency: 'weekly', priority: 0.91 },
    { url: `${baseUrl}/dates-powder-price-in-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/dates-powder-in-kathmandu`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/dried-blueberries-price-in-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.93 },
    { url: `${baseUrl}/dried-prunes-price-in-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/moringa-powder-price-in-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/shilajit-price-in-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/buy-online-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.92 },
    { url: `${baseUrl}/catalog`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/offers`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/recipes`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/vlogs`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/locations`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/send-gifts-to-nepal`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/baby-weaning`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/gym-fitness`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/sugar-free`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/fasting-snacks`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/facts`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/quality-and-proof`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/wholesale`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/shipping-policy`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/return-policy`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/privacy-policy`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/terms`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
  ];

  // 2. Live Canonical Category Hub Pages (/category/{slug})
  const categoryPages: MetadataRoute.Sitemap = liveCategories.map((cat) => ({
    url: `${baseUrl}/category/${cat.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
    images: cat.image ? [cat.image.startsWith('http') ? cat.image : `${baseUrl}${cat.image}`] : [],
  }));

  // 2B. Nepal City & All-7-Provinces Hub Pages (/nepal/{city})
  const nepalCityPages: MetadataRoute.Sitemap = NEPAL_MAJOR_CITIES.map((city) => ({
    url: `${baseUrl}/nepal/${city.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.92,
    images: [`${baseUrl}/products/naturesmud-all-products-100g.jpg`],
  }));

  // 3. Live Canonical Product Detail Pages (auto-includes newly created Admin products!)
  const productPages: MetadataRoute.Sitemap = liveProducts
    .filter((p) => p.isActive !== false && p.isPublished !== false && p.slug)
    .map((product) => {
      const imgList =
        product.images && product.images.length > 0
          ? product.images
          : [product.image || '/products/naturesmud-all-products-100g.jpg'];
      const modDate = product.updatedAt ? new Date(product.updatedAt) : now;
      return {
        url: `${baseUrl}/products/${product.slug}`,
        lastModified: Number.isNaN(modDate.getTime()) ? now : modDate,
        changeFrequency: 'daily',
        priority: product.isFeatured || product.isBestSeller ? 0.92 : 0.85,
        images: imgList.map((img) => (img.startsWith('http') ? img : `${baseUrl}${img}`)),
      };
    });

  // 4. Live Recipe Detail Pages
  const recipePages: MetadataRoute.Sitemap = liveRecipes
    .filter((r) => r.slug)
    .map((recipe) => ({
      url: `${baseUrl}/recipes/${recipe.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
      images: recipe.image ? [recipe.image.startsWith('http') ? recipe.image : `${baseUrl}${recipe.image}`] : [],
    }));

  // 5. Live Blog Article Pages
  const blogPages: MetadataRoute.Sitemap = liveBlogs
    .filter((post) => post.slug)
    .map((post) => {
      const postDate = post.date ? new Date(post.date) : now;
      return {
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: Number.isNaN(postDate.getTime()) ? now : postDate,
        changeFrequency: 'monthly',
        priority: 0.8,
        images: post.image ? [post.image.startsWith('http') ? post.image : `${baseUrl}${post.image}`] : [],
      };
    });

  return [
    ...staticPages,
    ...categoryPages,
    ...nepalCityPages,
    ...productPages,
    ...recipePages,
    ...blogPages,
  ];
}
