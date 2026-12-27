import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import crypto from 'crypto';

export const dynamic = 'force-dynamic';

function timingSafeMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function POST(req: NextRequest) {
  const expected = (process.env.REVALIDATE_SECRET || '').trim();
  const provided = (
    req.headers.get('x-revalidate-secret') ||
    req.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ||
    ''
  ).trim();

  if (!expected || !provided || !timingSafeMatch(expected, provided)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  let body: { paths?: string[]; resource?: string; slug?: string } = {};
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  const paths = new Set<string>([
    '/',
    '/products',
    '/category',
    '/catalog',
    '/offers',
    '/blog',
    '/recipes',
    '/sitemap.xml',
    ...(Array.isArray(body.paths) ? body.paths.filter((p) => typeof p === 'string' && p.startsWith('/')) : []),
  ]);

  if (body.slug && (body.resource === 'products' || body.resource === 'inventory' || body.resource === 'reviews')) {
    paths.add(`/products/${body.slug}`);
  }

  const revalidated: string[] = [];
  const errors: string[] = [];

  try {
    revalidatePath('/', 'layout');
    revalidated.push('/ (layout)');
  } catch (err: any) {
    errors.push(`layout: ${err?.message || 'failed'}`);
  }

  for (const p of paths) {
    try {
      revalidatePath(p);
      revalidated.push(p);
    } catch (err: any) {
      errors.push(`${p}: ${err?.message || 'failed'}`);
    }
  }

  return NextResponse.json({
    success: true,
    revalidated,
    errors: errors.length > 0 ? errors : undefined,
    timestamp: new Date().toISOString(),
  });
}
