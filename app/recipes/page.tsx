import { fetchLiveRecipes } from '@/lib/live-catalog';
import { getHybridProfileForRecipe } from '@/lib/data/hybrid-recipe-data';
import RecipesListClient from '@/components/RecipesListClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: {
    absolute: 'Healthy Superfood & Baby Food Recipes | NaturesMud',
  },
  description:
    'Easy Nepali kitchen recipes made with NaturesMud Sweet Potato Powder, Dates Powder, Beetroot Powder, Chia Seeds, Raw Almonds, and Dehydrated Fruits.',
  alternates: {
    canonical: 'https://naturesmud.com/recipes',
  },
  openGraph: {
    title: 'Healthy Superfood & Baby Food Recipes | NaturesMud',
    description:
      'Easy Nepali kitchen recipes made with NaturesMud Sweet Potato Powder, Dates Powder, Beetroot Powder, Chia Seeds, Raw Almonds, and Dehydrated Fruits.',
    url: 'https://naturesmud.com/recipes',
    siteName: 'NaturesMud',
    type: 'website',
  },
};

export default async function RecipesPage() {
  const liveRecipes = await fetchLiveRecipes();
  const newestFirstRecipes = [...liveRecipes].reverse();
  const hybridMetaBySlug = Object.fromEntries(
    newestFirstRecipes.map((r) => {
      const profile = getHybridProfileForRecipe(r.slug, r.productSlugs || []);
      return [
        r.slug,
        {
          genre: profile.genre,
          vblogSlug: profile.vblogSlug,
        },
      ];
    })
  );
  return (
    <RecipesListClient
      initialRecipes={newestFirstRecipes}
      hybridMetaBySlug={hybridMetaBySlug}
    />
  );
}