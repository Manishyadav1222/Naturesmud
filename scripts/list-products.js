const fs = require('fs');

const ts = fs.readFileSync('lib/data/products.ts', 'utf8');
// Find the array
const startIdx = ts.indexOf('export const products: Product[] = [');
const arrayStr = ts.slice(startIdx + 'export const products: Product[] = '.length);
// Find matching closing bracket or use regex
const jsonMatch = arrayStr.match(/\[\s*\{[\s\S]*\}\s*\];/);

let products = [];
if (jsonMatch) {
  try {
    products = JSON.parse(jsonMatch[0].replace(/;$/, ''));
  } catch (e) {
    // eval safely
  }
}

if (!products.length) {
  // Extract by regex
  const blockRegex = /\{\s*"id":\s*"([^"]+)"[\s\S]*?"slug":\s*"([^"]+)"[\s\S]*?"name":\s*"([^"]+)"[\s\S]*?"category":\s*"([^"]+)"/g;
  let m;
  while ((m = blockRegex.exec(ts)) !== null) {
    products.push({ id: m[1], slug: m[2], name: m[3], category: m[4] });
  }
}

console.log('Total Products Found:', products.length);
products.forEach((p, i) => {
  console.log(`${i + 1}. [ID: ${p.id}] [${p.category}] ${p.name} (slug: ${p.slug})`);
});
