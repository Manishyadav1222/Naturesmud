import fs from 'fs';
import path from 'path';

const BASE_URL = 'https://naturesmud.com';

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function parseLocalProducts() {
  const rawFile = fs.readFileSync(path.join(process.cwd(), 'lib/data/products.ts'), 'utf8');
  const startMarker = 'export const products: Product[] = [';
  const startIdx = rawFile.indexOf(startMarker);
  const endIdx = rawFile.indexOf('export function getProductBySlug');
  const arrayStr = rawFile
    .slice(startIdx + 'export const products: Product[] = '.length, endIdx)
    .trim()
    .replace(/;$/, '');
  return JSON.parse(arrayStr).filter((p) => p.isActive !== false && p.isPublished !== false);
}

function generateImageSitemapXml() {
  const products = parseLocalProducts();
  const publicDir = path.join(process.cwd(), 'public');

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <!-- Homepage Brand Images -->
  <url>
    <loc>${BASE_URL}/</loc>
    <image:image>
      <image:loc>${BASE_URL}/naturesmud-og-image.jpg</image:loc>
      <image:title>NatureMud Nepal — 100% Pure Himalayan Superfoods &amp; Powders</image:title>
      <image:caption>NatureMud Official Storefront — Pure Dehydrated Fruits, Powders, Nuts &amp; Cold-Pressed Oils in Nepal</image:caption>
      <image:geo_location>Kathmandu, Nepal</image:geo_location>
    </image:image>
    <image:image>
      <image:loc>${BASE_URL}/icon-512x512.png</image:loc>
      <image:title>NatureMud Logo</image:title>
      <image:caption>NatureMud Nepal Verified Brand Identity</image:caption>
    </image:image>
  </url>
`;

  // Product Images
  for (const p of products) {
    const officialName = p.official_label_name || p.name;
    const weightLabel = p.weight || '100 GM';
    const rawImages = (p.images && p.images.length > 0) ? p.images : [p.image || '/products/naturesmud-all-products-100g.jpg'];
    const uniqueImages = Array.from(new Set(rawImages));

    xml += `  <url>\n    <loc>${BASE_URL}/products/${p.slug}</loc>\n`;
    for (const img of uniqueImages) {
      const fullImgUrl = img.startsWith('http') ? img : `${BASE_URL}${img}`;
      xml += `    <image:image>
      <image:loc>${escapeXml(fullImgUrl)}</image:loc>
      <image:title>${escapeXml(`${officialName} Price in Nepal (${weightLabel}) — 100% Pure NatureMud Glass Jar`)}</image:title>
      <image:caption>${escapeXml(`Buy pure cold-dehydrated Nepali ${officialName} (${weightLabel}) at Rs. ${p.price} in Nepal. 0 additives, 0 preservatives. NatureMud Nepal.`)}</image:caption>
      <image:geo_location>Kathmandu, Nepal</image:geo_location>
    </image:image>\n`;
    }
    xml += `  </url>\n`;
  }

  xml += `</urlset>\n`;

  fs.writeFileSync(path.join(publicDir, 'sitemap-images.xml'), xml, 'utf8');
  console.log(`✅ Generated public/sitemap-images.xml with ${products.length} products!`);
}

generateImageSitemapXml();
