import { NextResponse } from 'next/server';
import { fetchPublicStoreSettings } from '@/lib/live-catalog';
import { siteConfig } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const live = await fetchPublicStoreSettings();
  return NextResponse.json(
    {
      success: true,
      data: live || {
        storeName: siteConfig.name,
        tagline: siteConfig.tagline,
        supportEmail: siteConfig.email,
        supportPhone: siteConfig.phone,
        address: siteConfig.address,
        whatsapp: siteConfig.phone,
        currency: 'NPR',
        shippingFee: String(siteConfig.shipping.insideValleyFee),
        freeShippingThreshold: String(siteConfig.freeShippingThreshold),
        announcement: `Free shipping on orders over Rs. ${siteConfig.freeShippingThreshold.toLocaleString()}!`,
      },
    },
    { headers: { 'Cache-Control': 'no-store, must-revalidate' } }
  );
}
