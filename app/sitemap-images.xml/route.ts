import { NextResponse } from 'next/server';
import { fetchLiveProducts } from '@/lib/live-catalog';
import { siteConfig } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function escapeXml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';
  const liveProducts = await fetchLiveProducts();
  const activeProducts = liveProducts.filter((p) => p.isActive !== false && p.isPublished !== false && p.slug);

  const urlNodes = activeProducts.map((p) => {
    const label = p.official_label_name || p.name;
    const imgs = Array.from(
      new Set(
        (p.images && p.images.length > 0 ? p.images : [p.image]).filter(
          (u): u is string => typeof u === 'string' && u.trim().length > 0
        )
      )
    ).slice(0, 6);

    const imgTags = imgs
      .map((img) => {
        const absUrl = img.startsWith('http') ? img : `${baseUrl}${img.startsWith('/') ? img : `/${img}`}`;
        const title = `${label}${p.weight ? ` (${p.weight})` : ''} — NatureMud Nepal`;
        const caption = p.shortDescription || `Buy ${label} in Nepal at Rs. ${p.price} — 100% pure whole food from NatureMud.`;
        return `    <image:image>
      <image:loc>${escapeXml(absUrl)}</image:loc>
      <image:title>${escapeXml(title)}</image:title>
      <image:caption>${escapeXml(caption)}</image:caption>
      <image:geo_location>Kathmandu, Nepal</image:geo_location>
    </image:image>`;
      })
      .join('\n');

    return `  <url>
    <loc>${escapeXml(`${baseUrl}/products/${p.slug}`)}</loc>
${imgTags}
  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlNodes.join('\n')}
</urlset>
`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
    },
  });
}
