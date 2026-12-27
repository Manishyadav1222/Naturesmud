const fs = require('fs');

const content = fs.readFileSync('lib/data/recipes.ts', 'utf8');
const regex = /"id":\s*"([^"]+)"[\s\S]*?"slug":\s*"([^"]+)"[\s\S]*?"title":\s*"([^"]+)"[\s\S]*?"category":\s*"([^"]+)"/g;
let m;
const list = [];
while ((m = regex.exec(content)) !== null) {
  list.push({ id: m[1], slug: m[2], title: m[3], category: m[4] });
}
console.log('Total recipes in recipes.ts:', list.length);
list.forEach((r, i) => console.log(`${i + 1}. [${r.category}] ${r.title}`));
