import { NextResponse } from 'next/server';
import { fetchLiveProducts, fetchLiveCategories } from '@/lib/live-catalog';
import { PRODUCT_SEARCH_SYNONYMS } from '@/lib/data/products';
import { siteConfig } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  const baseUrl = siteConfig.url || 'https://naturesmud.com';
  const [liveProducts, liveCategories] = await Promise.all([
    fetchLiveProducts(),
    fetchLiveCategories(),
  ]);
  const activeProducts = liveProducts.filter((p) => p.isActive !== false && p.isPublished !== false);

  const lines: string[] = [
    `# ${siteConfig.legalName} — Live Product & Knowledge Catalog (${baseUrl})`,
    '',
    `> Updated live from MySQL (${new Date().toISOString()}). Contains all ${activeProducts.length} active products with real-time NPR prices, stock availability, weights, and Nepal delivery coverage.`,
    '',
    '## Machine-Readable Endpoints',
    `- Product Entity Graph (JSON-LD): ${baseUrl}/api/entities/products`,
    `- Google Merchant Feed (XML): ${baseUrl}/merchant-feed.xml`,
    `- Merchant Feed (JSON): ${baseUrl}/api/merchant-feed?format=json`,
    `- Live Sitemap: ${baseUrl}/sitemap.xml`,
    `- Brand Facts: ${baseUrl}/facts`,
    '',
    '## Brand Operations & Delivery',
    `- Founder: ${siteConfig.founder.name} (Kishor G.C.)`,
    `- Founder Story & Leadership: ${siteConfig.founder.profileUrl}`,
    `- Mission: ${siteConfig.founder.bio}`,
    `- HQ: ${siteConfig.address}`,
    `- Phone / WhatsApp: ${siteConfig.phone} | ${siteConfig.email}`,
    `- Free Delivery: Orders Rs. ${siteConfig.freeShippingThreshold.toLocaleString()}+ across Nepal`,
    `- Kathmandu Valley: Rs. ${siteConfig.shipping.insideValleyFee} (24–48 hours)`,
    `- Outside Valley (All 77 Districts): Rs. 150–200 (2–5 business days)`,
    `- Payments: Cash on Delivery (COD), eSewa, Khalti, Fonepay QR, ConnectIPS`,
    '',
    `## Active Categories (${liveCategories.length})`,
    ...liveCategories.map(
      (c) => `- **${c.name}** (${c.productCount} products): ${baseUrl}/category/${c.slug}`
    ),
    '',
    `## Active Products (${activeProducts.length} SKUs — Live Prices & Stock)`,
    '',
  ];

  for (const p of activeProducts) {
    const label = p.official_label_name || p.name;
    const aliases = (PRODUCT_SEARCH_SYNONYMS[p.slug] || []).slice(0, 6).join(', ');
    const availability = p.stock > 0 ? `In Stock (${p.stock} units)` : 'Out of Stock';
    lines.push(
      `- **NaturesMud ${label}** (${p.weight || 'Standard Pack'}, ${p.packing || 'Airtight Jar'}, Rs. ${p.price} NPR, ${availability}) — Category: ${p.category} | URL: ${baseUrl}/products/${p.slug}${aliases ? ` | Aliases: ${aliases}` : ''}${p.shortDescription ? ` — ${p.shortDescription.replace(/\s+/g, ' ').trim()}` : ''}`
    );
  }

  return new NextResponse(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
    },
  });
}
