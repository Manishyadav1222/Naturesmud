import { env } from '../config/env';

export interface RevalidatePayload {
  resource: 'products' | 'categories' | 'inventory' | 'blog' | 'recipes' | 'offers' | 'coupons' | 'campaigns' | 'reviews' | 'settings' | 'all';
  slug?: string;
  previousSlug?: string;
  categorySlug?: string;
  paths?: string[];
}

function getRevalidateTargets(): { storefrontUrl: string; laravelUrl: string; secret: string } {
  const secret = (env.REVALIDATE_SECRET || process.env.REVALIDATE_SECRET || '').trim();
  const isProd = env.NODE_ENV === 'production';
  const storefrontUrl = (
    env.STOREFRONT_REVALIDATE_URL ||
    process.env.STOREFRONT_REVALIDATE_URL ||
    (isProd ? 'https://naturesmud.com/api/revalidate' : 'http://localhost:3000/api/revalidate')
  ).trim();
  const laravelUrl = (
    env.LARAVEL_CACHE_CLEAR_URL ||
    process.env.LARAVEL_CACHE_CLEAR_URL ||
    (isProd ? 'https://api.naturesmud.shop/api/v1/internal/cache-clear' : 'http://localhost:8000/api/v1/internal/cache-clear')
  ).trim();
  return { storefrontUrl, laravelUrl, secret };
}

async function postWebhook(url: string, secret: string, body: Record<string, any>): Promise<void> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-revalidate-secret': secret,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!res.ok) {
      console.warn(`[revalidate] ${url} responded HTTP ${res.status}`);
    }
  } catch (err: any) {
    console.warn(`[revalidate] failed to reach ${url}:`, err?.message || err);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Triggers immediate cache invalidation on both the Laravel API (file cache) and the Next.js storefront.
 * Never throws so admin mutations remain reliable even during transient network blips.
 */
export async function triggerStorefrontRevalidate(payload: RevalidatePayload): Promise<void> {
  const { storefrontUrl, laravelUrl, secret } = getRevalidateTargets();
  if (!secret) {
    return;
  }

  const paths = new Set<string>(payload.paths || []);
  paths.add('/');
  paths.add('/sitemap.xml');

  if (payload.resource === 'products' || payload.resource === 'inventory' || payload.resource === 'reviews' || payload.resource === 'all') {
    paths.add('/products');
    paths.add('/category');
    paths.add('/catalog');
    paths.add('/offers');
    paths.add('/api/products');
    paths.add('/api/entities/products');
    paths.add('/api/merchant-feed');
    if (payload.slug) paths.add(`/products/${payload.slug}`);
    if (payload.previousSlug && payload.previousSlug !== payload.slug) paths.add(`/products/${payload.previousSlug}`);
    if (payload.categorySlug) paths.add(`/category/${payload.categorySlug}`);
  }

  if (payload.resource === 'categories' || payload.resource === 'all') {
    paths.add('/category');
    paths.add('/products');
    paths.add('/catalog');
    if (payload.slug) paths.add(`/category/${payload.slug}`);
    if (payload.previousSlug && payload.previousSlug !== payload.slug) paths.add(`/category/${payload.previousSlug}`);
  }

  if (payload.resource === 'blog' || payload.resource === 'all') {
    paths.add('/blog');
    if (payload.slug) paths.add(`/blog/${payload.slug}`);
    if (payload.previousSlug && payload.previousSlug !== payload.slug) paths.add(`/blog/${payload.previousSlug}`);
  }

  if (payload.resource === 'recipes' || payload.resource === 'all') {
    paths.add('/recipes');
    if (payload.slug) paths.add(`/recipes/${payload.slug}`);
    if (payload.previousSlug && payload.previousSlug !== payload.slug) paths.add(`/recipes/${payload.previousSlug}`);
  }

  if (payload.resource === 'offers' || payload.resource === 'coupons' || payload.resource === 'campaigns' || payload.resource === 'all') {
    paths.add('/offers');
    paths.add('/products');
  }

  const body = {
    resource: payload.resource,
    slug: payload.slug,
    previousSlug: payload.previousSlug,
    categorySlug: payload.categorySlug,
    paths: Array.from(paths),
    timestamp: Date.now(),
  };

  // Fire sequentially or in parallel with small timeout — don't block admin UX for long
  await Promise.allSettled([
    postWebhook(laravelUrl, secret, body),
    postWebhook(storefrontUrl, secret, body),
  ]);
}
