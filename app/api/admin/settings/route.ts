import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { ADMIN_API_BASE } from '@/lib/live-catalog';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/**
 * Authenticated proxy to Admin Server /settings.
 * Never returns settings (which include messaging tokens) without a valid Authorization header.
 */
export async function GET(req: NextRequest) {
  const auth = req.headers.get('authorization');
  if (!auth) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }
  try {
    const res = await fetch(`${ADMIN_API_BASE}/settings`, {
      cache: 'no-store',
      headers: { Authorization: auth },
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

export async function POST(req: NextRequest) {
  const auth = req.headers.get('authorization');
  if (!auth) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await req.text();
    const res = await fetch(`${ADMIN_API_BASE}/settings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: auth,
      },
      body,
    });
    if (res.ok) {
      try {
        revalidatePath('/', 'layout');
      } catch {
        // non-fatal
      }
    }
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
