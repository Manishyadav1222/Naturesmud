import { NextRequest, NextResponse } from 'next/server';
import { initialFestivalOffers } from '@/lib/data/offers';
import { ADMIN_API_BASE } from '@/lib/live-catalog';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const res = await fetch(`${ADMIN_API_BASE}/marketing/offers?_t=${Date.now()}`, {
      cache: 'no-store',
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json?.data)) {
        return NextResponse.json(
          { success: true, data: json.data },
          { headers: { 'Cache-Control': 'no-store, must-revalidate' } }
        );
      }
    }
  } catch {
    // fallback below
  }
  return NextResponse.json(
    { success: true, data: initialFestivalOffers },
    { headers: { 'Cache-Control': 'no-store, must-revalidate' } }
  );
}

export async function POST(req: NextRequest) {
  try {
    const auth = req.headers.get('authorization');
    if (!auth) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    const body = await req.text();
    const res = await fetch(`${ADMIN_API_BASE}/marketing/offers`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: auth,
      },
      body,
    });
    const text = await res.text();
    return new NextResponse(text, {
      status: res.status,
      headers: { 'Content-Type': res.headers.get('content-type') || 'application/json' },
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: err?.message || 'Admin server unavailable' },
      { status: 503 }
    );
  }
}
