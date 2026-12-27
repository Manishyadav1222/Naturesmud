import { NextResponse } from 'next/server';
import { fetchLiveProducts } from '@/lib/live-catalog';
import { searchProductsCatalog } from '@/lib/data/products';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search') || searchParams.get('q');
    const featured = searchParams.get('featured');
    const bestSeller = searchParams.get('bestseller');
    const sort = searchParams.get('sort');
    const limit = Math.max(1, Math.min(parseInt(searchParams.get('limit') || searchParams.get('per_page') || '200', 10) || 200, 500));
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);

    let result = await fetchLiveProducts();

    if (category && category !== 'all') {
      const catLower = category.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.category.toLowerCase() === catLower ||
          p.categorySlug?.toLowerCase() === catLower ||
          p.tags?.some((t) => t.toLowerCase() === catLower)
      );
    }

    if (search && search.trim()) {
      result = searchProductsCatalog(result, search.trim());
    }

    if (featured === 'true' || featured === '1') {
      result = result.filter((p) => p.isFeatured);
    }

    if (bestSeller === 'true' || bestSeller === '1') {
      result = result.filter((p) => p.isBestSeller);
    }

    if (sort) {
      result = [...result];
      if (sort === 'price-asc' || sort === 'price_asc') {
        result.sort((a, b) => a.price - b.price);
      } else if (sort === 'price-desc' || sort === 'price_desc') {
        result.sort((a, b) => b.price - a.price);
      } else if (sort === 'rating') {
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      } else if (sort === 'newest') {
        result.sort((a, b) => Number(b.dbId || b.id || 0) - Number(a.dbId || a.id || 0));
      }
    }

    const total = result.length;
    const startIndex = (page - 1) * limit;
    const paginated = result.slice(startIndex, startIndex + limit);

    return NextResponse.json(
      {
        success: true,
        total,
        page,
        per_page: limit,
        total_pages: Math.ceil(total / limit) || 1,
        data: paginated,
      },
      {
        headers: {
          'Cache-Control': 'no-store, must-revalidate',
        },
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || 'Failed to fetch products' },
      { status: 500 }
    );
  }
}
