import type { Product, Category, BlogPost, Recipe } from '@/lib/types';
import type { ExtendedBlogPost } from '@/lib/data/blogs-database';
import type { ExtendedRecipe } from '@/lib/data/recipes';
import type { FestivalOffer } from '@/lib/data/offers';
import {
  products as staticProducts,
  getProductBySlug as getStaticProductBySlug,
  mergeLiveProductsWithCatalog,
  normalizeProduct,
} from '@/lib/data/products';
import {
  categories as staticCategories,
  getCategoryBySlug as getStaticCategoryBySlug,
} from '@/lib/data/categories';
import { masterBlogCatalog } from '@/lib/data/blogs-database';
import { recipes as staticRecipes } from '@/lib/data/recipes';
import { initialFestivalOffers } from '@/lib/data/offers';
import { resolveImageUrl } from '@/lib/utils';

const API_BASE = (
  process.env.INTERNAL_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  'https://api.naturesmud.shop/api'
)
  .replace(/\/v1\/?$/, '')
  .replace(/\/+$/, '');

const ADMIN_API_BASE = (
  process.env.INTERNAL_ADMIN_API_URL ||
  process.env.NEXT_PUBLIC_ADMIN_API_URL ||
  'https://admin-api.naturesmud.shop/api/admin'
).replace(/\/+$/, '');

const FETCH_TIMEOUT_MS = 8000;

async function fetchJsonNoStore(url: string, timeoutMs = FETCH_TIMEOUT_MS): Promise<{ ok: boolean; status: number; data: any }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
        'Cache-Control': 'no-cache',
      },
      signal: controller.signal,
    });
    const text = await res.text();
    let json: any = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      json = null;
    }
    return { ok: res.ok, status: res.status, data: json };
  } catch {
    return { ok: false, status: 0, data: null };
  } finally {
    clearTimeout(timer);
  }
}

async function fetchAllPaginated(endpoint: string, perPage = 200, maxPages = 10): Promise<any[] | null> {
  const items: any[] = [];
  for (let page = 1; page <= maxPages; page++) {
    const sep = endpoint.includes('?') ? '&' : '?';
    const url = `${API_BASE}/v1${endpoint}${sep}per_page=${perPage}&page=${page}&nocache=1&_t=${Date.now()}`;
    const res = await fetchJsonNoStore(url);
    if (!res.ok || !res.data) {
      return page === 1 ? null : items;
    }
    const pageRows = Array.isArray(res.data?.data)
      ? res.data.data
      : Array.isArray(res.data)
        ? res.data
        : null;
    if (!pageRows) {
      return page === 1 ? null : items;
    }
    items.push(...pageRows);
    const lastPage = Number(res.data?.last_page || 1);
    if (page >= lastPage || pageRows.length < perPage) {
      break;
    }
  }
  return items;
}

/**
 * Fetches all active products directly from the live Laravel MySQL API.
 * Live DB is the source of truth: includes newly created Admin products and excludes deleted/deactivated ones.
 * Falls back to static catalog ONLY if the API request fails outright.
 */
export async function fetchLiveProducts(): Promise<Product[]> {
  const rawList = await fetchAllPaginated('/products', 200, 10);
  if (rawList === null) {
    return staticProducts.map((p) => normalizeProduct(p));
  }
  return mergeLiveProductsWithCatalog(rawList);
}

/**
 * Fetches a single active product by slug directly from live Laravel API.
 * Returns null if the API explicitly reports 404 or product is deactivated (is_active = false).
 * Falls back to static catalog ONLY on network/server failure.
 */
export async function fetchLiveProductBySlug(slug: string): Promise<Product | null> {
  const cleanSlug = String(slug || '').trim().toLowerCase();
  if (!cleanSlug) return null;

  const res = await fetchJsonNoStore(
    `${API_BASE}/v1/products/${encodeURIComponent(cleanSlug)}?nocache=1&_t=${Date.now()}`
  );

  if (res.status === 404) {
    return null;
  }

  if (res.ok && res.data && typeof res.data === 'object') {
    const raw = res.data.data && typeof res.data.data === 'object' && !Array.isArray(res.data.data)
      ? res.data.data
      : res.data;
    const isActiveFlag =
      raw.is_active !== undefined ? Number(raw.is_active) === 1 || raw.is_active === true : true;
    if (!isActiveFlag) {
      return null;
    }
    const localMatch = getStaticProductBySlug(raw.slug || cleanSlug) || null;
    return normalizeProduct(raw, localMatch);
  }

  // Fallback only if API was unreachable
  const fallback = getStaticProductBySlug(cleanSlug);
  return fallback ? normalizeProduct(fallback) : null;
}

/**
 * Fetches all active categories from live Laravel API, enriched with static descriptions/images when blank.
 */
export async function fetchLiveCategories(liveProducts?: Product[]): Promise<Category[]> {
  const res = await fetchJsonNoStore(`${API_BASE}/v1/categories?nocache=1&_t=${Date.now()}`);
  const rows = res.ok
    ? Array.isArray(res.data?.data)
      ? res.data.data
      : Array.isArray(res.data)
        ? res.data
        : null
    : null;

  if (!rows) {
    return staticCategories.map((cat) => ({
      ...cat,
      productCount: liveProducts
        ? liveProducts.filter((p) => p.categorySlug === cat.slug).length
        : cat.productCount,
    }));
  }

  const countsBySlug = new Map<string, number>();
  if (liveProducts) {
    for (const p of liveProducts) {
      const s = String(p.categorySlug || '').toLowerCase();
      if (s) countsBySlug.set(s, (countsBySlug.get(s) || 0) + 1);
    }
  }

  return rows
    .filter((c: any) => (c.is_active !== undefined ? Number(c.is_active) === 1 || c.is_active === true : true))
    .map((c: any) => {
      const slug = String(c.slug || '').trim().toLowerCase();
      const staticMatch = getStaticCategoryBySlug(slug);
      const count = liveProducts
        ? countsBySlug.get(slug) || 0
        : Number(c.products_count ?? staticMatch?.productCount ?? 0);
      return {
        id: String(c.id ?? staticMatch?.id ?? slug),
        dbId: c.id !== undefined ? Number(c.id) : undefined,
        slug,
        name: String(c.name || staticMatch?.name || slug),
        description: String(c.description || staticMatch?.description || `Explore pure ${c.name || slug} from NatureMud Nepal.`),
        image: resolveImageUrl(c.image || staticMatch?.image || '/products/naturesmud-all-products-100g.jpg'),
        productCount: count,
        isActive: true,
        metaTitle: c.meta_title || undefined,
        metaDescription: c.meta_description || undefined,
      };
    });
}

function normalizeBlogContent(raw: any): string[] {
  if (Array.isArray(raw)) return raw.map((x) => String(x));
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed.map((x) => String(x));
      } catch {
        // treat as paragraphs
      }
    }
    return trimmed.split(/\r?\n\s*\r?\n/).map((s) => s.trim()).filter(Boolean);
  }
  return [];
}

function normalizeBlogTags(raw: any): string[] {
  if (Array.isArray(raw)) return raw.map((x) => String(x).trim()).filter(Boolean);
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed.map((x) => String(x).trim()).filter(Boolean);
      } catch {
        // fall through
      }
    }
    return trimmed.split(',').map((s) => s.trim()).filter(Boolean);
  }
  return [];
}

export function normalizeBlogPost(payload: any, fallback?: ExtendedBlogPost | null): ExtendedBlogPost {
  const slug = String(payload.slug || fallback?.slug || '').trim();
  const content = normalizeBlogContent(payload.content);
  const wordCount = (content.join(' ') || payload.excerpt || '').split(/\s+/).filter(Boolean).length;
  const readTime = Math.max(1, Math.round(wordCount / 200));
  const rawDate = payload.published_at || payload.created_at || payload.date || fallback?.date || new Date().toISOString();

  return {
    ...(fallback || {}),
    id: String(payload.id ?? fallback?.id ?? slug),
    slug,
    title: String(payload.title || fallback?.title || ''),
    excerpt: String(payload.excerpt || fallback?.excerpt || ''),
    image: resolveImageUrl(payload.featured_image || payload.image || fallback?.image || '/images/blog/himalayan-baby-nutrition-sweet-potato.jpg'),
    category: String(payload.category || fallback?.category || 'Nutrition'),
    author: String(payload.author || fallback?.author || 'NaturesMud Editorial & Kitchen Team'),
    date: typeof rawDate === 'string' ? rawDate.slice(0, 10) : fallback?.date || '2026-01-01',
    readTime: fallback?.readTime || readTime,
    content: content.length > 0 ? content : fallback?.content || [],
    tags: normalizeBlogTags(payload.tags).length > 0 ? normalizeBlogTags(payload.tags) : fallback?.tags,
    featured: Boolean(payload.is_featured ?? payload.featured ?? fallback?.featured),
    isFeatured: Boolean(payload.is_featured ?? payload.featured ?? fallback?.isFeatured),
    metaTitle: payload.meta_title || fallback?.metaTitle,
    metaDescription: payload.meta_description || fallback?.metaDescription || payload.excerpt || fallback?.excerpt,
  };
}

/**
 * Fetches published blog posts from live Laravel API merged with static rich catalog metadata.
 */
export async function fetchLiveBlogs(): Promise<ExtendedBlogPost[]> {
  const rows = await fetchAllPaginated('/blogs', 200, 5);
  if (!rows) {
    return masterBlogCatalog;
  }

  const staticBySlug = new Map(masterBlogCatalog.map((b) => [b.slug, b]));
  const seen = new Set<string>();
  const result: ExtendedBlogPost[] = [];

  for (const row of rows) {
    if (!row || !row.slug) continue;
    const isPublished = row.is_published !== undefined ? Number(row.is_published) === 1 || row.is_published === true : true;
    if (!isPublished) continue;
    const slug = String(row.slug);
    if (seen.has(slug)) continue;
    seen.add(slug);
    result.push(normalizeBlogPost(row, staticBySlug.get(slug) || null));
  }

  // Keep static pillar guides only if the API returned none or if they aren't tracked in DB?
  // Wait: if the admin deletes/unpublishes a blog in DB, we should NOT re-add it unless DB failed!
  return result.length > 0 ? result : masterBlogCatalog;
}

export async function fetchLiveBlogBySlug(slug: string): Promise<ExtendedBlogPost | null> {
  const cleanSlug = String(slug || '').trim();
  const staticMatch = masterBlogCatalog.find((b) => b.slug === cleanSlug) || null;
  const res = await fetchJsonNoStore(`${API_BASE}/v1/blogs/${encodeURIComponent(cleanSlug)}?nocache=1&_t=${Date.now()}`);
  if (res.status === 404) {
    return null;
  }
  if (res.ok && res.data && typeof res.data === 'object') {
    const raw = res.data.data && !Array.isArray(res.data.data) ? res.data.data : res.data;
    return normalizeBlogPost(raw, staticMatch);
  }
  return staticMatch;
}

export function normalizeRecipe(payload: any, fallback?: ExtendedRecipe | null): ExtendedRecipe {
  const slug = String(payload.slug || fallback?.slug || '').trim();
  const parseList = (v: any): string[] => {
    if (Array.isArray(v)) return v.map((x) => String(x)).filter(Boolean);
    if (typeof v === 'string') {
      const t = v.trim();
      if (!t) return [];
      if (t.startsWith('[')) {
        try {
          const parsed = JSON.parse(t);
          if (Array.isArray(parsed)) return parsed.map((x) => String(x)).filter(Boolean);
        } catch {
          // fall through
        }
      }
      return t.split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
    }
    return [];
  };

  const liveIngredients = parseList(payload.ingredients);
  const liveInstructions = parseList(payload.instructions);
  const diffRaw = String(payload.difficulty || fallback?.difficulty || 'Easy').toLowerCase();
  const difficulty: 'Easy' | 'Medium' | 'Hard' =
    diffRaw === 'hard' ? 'Hard' : diffRaw === 'medium' ? 'Medium' : 'Easy';

  return {
    ...(fallback || {}),
    id: String(payload.id ?? fallback?.id ?? slug),
    slug,
    title: String(payload.title || fallback?.title || ''),
    metaTitle: payload.meta_title || fallback?.metaTitle,
    metaDescription: payload.meta_description || fallback?.metaDescription || payload.excerpt || fallback?.excerpt,
    excerpt: String(payload.excerpt || fallback?.excerpt || ''),
    image: resolveImageUrl(payload.featured_image || payload.image || fallback?.image || '/products/superfood-mix.jpg'),
    category: String(payload.category || fallback?.category || 'Breakfast'),
    prepTime: Number(payload.prep_time ?? fallback?.prepTime ?? 5),
    cookTime: Number(payload.cook_time ?? fallback?.cookTime ?? 0),
    servings: Number(payload.servings ?? fallback?.servings ?? 2),
    difficulty,
    ingredients: liveIngredients.length > 0 ? liveIngredients : fallback?.ingredients || [],
    instructions: liveInstructions.length > 0 ? liveInstructions : fallback?.instructions || [],
    tags: normalizeBlogTags(payload.tags).length > 0 ? normalizeBlogTags(payload.tags) : fallback?.tags || [],
    featured: Boolean(payload.is_featured ?? fallback?.featured),
  };
}

export async function fetchLiveRecipes(): Promise<ExtendedRecipe[]> {
  const rows = await fetchAllPaginated('/recipes', 200, 5);
  if (!rows) {
    return staticRecipes;
  }

  const staticBySlug = new Map(staticRecipes.map((r) => [r.slug, r]));
  const seen = new Set<string>();
  const result: ExtendedRecipe[] = [];

  for (const row of rows) {
    if (!row || !row.slug) continue;
    const isPublished = row.is_published !== undefined ? Number(row.is_published) === 1 || row.is_published === true : true;
    if (!isPublished) continue;
    const slug = String(row.slug);
    if (seen.has(slug)) continue;
    seen.add(slug);
    result.push(normalizeRecipe(row, staticBySlug.get(slug) || null));
  }

  return result.length > 0 ? result : staticRecipes;
}

export async function fetchLiveRecipeBySlug(slug: string): Promise<ExtendedRecipe | null> {
  const cleanSlug = String(slug || '').trim();
  const staticMatch = staticRecipes.find((r) => r.slug === cleanSlug) || null;
  const res = await fetchJsonNoStore(`${API_BASE}/v1/recipes/${encodeURIComponent(cleanSlug)}?nocache=1&_t=${Date.now()}`);
  if (res.status === 404) {
    return null;
  }
  if (res.ok && res.data && typeof res.data === 'object') {
    const raw = res.data.data && !Array.isArray(res.data.data) ? res.data.data : res.data;
    return normalizeRecipe(raw, staticMatch);
  }
  return staticMatch;
}

/**
 * Fetches live festival/bundle offers from Admin API (persisted in MySQL settings table),
 * falling back to initialFestivalOffers if unreachable.
 */
export async function fetchLiveOffers(): Promise<FestivalOffer[]> {
  const res = await fetchJsonNoStore(`${ADMIN_API_BASE}/marketing/offers?_t=${Date.now()}`, 5000);
  if (res.ok && Array.isArray(res.data?.data)) {
    return res.data.data;
  }
  return initialFestivalOffers;
}

/**
 * Returns only safe public storefront settings (NEVER leaks secret API keys or tokens).
 */
export async function fetchPublicStoreSettings(): Promise<Record<string, any> | null> {
  const res = await fetchJsonNoStore(`${ADMIN_API_BASE}/settings/public?_t=${Date.now()}`, 4000);
  if (res.ok && res.data?.data && typeof res.data.data === 'object') {
    return res.data.data;
  }
  return null;
}

export { API_BASE, ADMIN_API_BASE };
