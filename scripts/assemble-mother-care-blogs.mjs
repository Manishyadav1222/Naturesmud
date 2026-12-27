import fs from 'node:fs';
import path from 'node:path';
import { validateBatch } from './mother-care-batches/shared-helpers.mjs';
import { batchFMohUpgrade } from './mother-care-batches/batch-f-moh-upgrade.mjs';
import { batchA1Anc } from './mother-care-batches/batch-a1-anc.mjs';
import { batchA2Anc } from './mother-care-batches/batch-a2-anc.mjs';
import { batchB1Labor } from './mother-care-batches/batch-b1-labor.mjs';
import { batchB2Labor } from './mother-care-batches/batch-b2-labor.mjs';
import { batchC1Postpartum } from './mother-care-batches/batch-c1-postpartum.mjs';
import { batchC2Postpartum } from './mother-care-batches/batch-c2-postpartum.mjs';
import { batchD1Breastfeeding } from './mother-care-batches/batch-d1-breastfeeding.mjs';
import { batchD2Breastfeeding } from './mother-care-batches/batch-d2-breastfeeding.mjs';
import { batchE1Newborn } from './mother-care-batches/batch-e1-newborn.mjs';
import { batchE2Newborn } from './mother-care-batches/batch-e2-newborn.mjs';

const ROOT = process.cwd();
const BLOGS_DB_PATH = path.join(ROOT, 'lib', 'data', 'blogs-database.ts');
const PUBLIC_DIR = path.join(ROOT, 'public');

const allMotherCare = [
  ...batchFMohUpgrade,
  ...batchA1Anc,
  ...batchA2Anc,
  ...batchB1Labor,
  ...batchB2Labor,
  ...batchC1Postpartum,
  ...batchC2Postpartum,
  ...batchD1Breastfeeding,
  ...batchD2Breastfeeding,
  ...batchE1Newborn,
  ...batchE2Newborn,
];

console.log(`🔍 Validating ${allMotherCare.length} Mother Care bilingual blog posts...`);
validateBatch(allMotherCare, PUBLIC_DIR);

// Check unique IDs & slugs
const mcIds = new Set();
const mcSlugs = new Set();
for (const p of allMotherCare) {
  if (mcIds.has(p.id)) throw new Error(`Duplicate ID: ${p.id}`);
  if (mcSlugs.has(p.slug)) throw new Error(`Duplicate slug: ${p.slug}`);
  mcIds.add(p.id);
  mcSlugs.add(p.slug);
  if (p.category !== 'Mother Care') throw new Error(`[${p.id}] Wrong category: ${p.category}`);
  if (!p.infographic || !p.infographic.steps || p.infographic.steps.length < 4) {
    throw new Error(`[${p.id}] Incomplete infographic`);
  }
  if (!Array.isArray(p.keyTakeawaysNp) || p.keyTakeawaysNp.length < 4) {
    throw new Error(`[${p.id}] Missing keyTakeawaysNp`);
  }
  if (!Array.isArray(p.faqsNp) || p.faqsNp.length < 4) {
    throw new Error(`[${p.id}] Missing faqsNp`);
  }
}

// Parse existing blogs-database.ts
const rawDb = fs.readFileSync(BLOGS_DB_PATH, 'utf8');
const markerStart = 'export const masterBlogCatalog: ExtendedBlogPost[] = ';
const idxStart = rawDb.indexOf(markerStart);
if (idxStart === -1) throw new Error('Could not find masterBlogCatalog start');

const afterStart = rawDb.slice(idxStart + markerStart.length);
const splitMatch = afterStart.match(/;\r?\n\r?\nexport const /);
if (!splitMatch || splitMatch.index === undefined) {
  throw new Error('Could not find masterBlogCatalog closing marker');
}

const headerBlock = rawDb.slice(0, idxStart);
const footerBlock = afterStart.slice(splitMatch.index); // starts with ";\n\nexport const ..."
const existingJsonStr = afterStart.slice(0, splitMatch.index);
const existingCatalog = JSON.parse(existingJsonStr);

// Preserve original pillar-01..pillar-33 (removing old pillar-34..pillar-89 so clean upgrade replaces)
const basePosts = existingCatalog.filter((post) => !mcIds.has(post.id) && !mcSlugs.has(post.slug));

// Sanity check: zero slug/id collisions between base and Mother Care
for (const bp of basePosts) {
  if (mcIds.has(bp.id) || mcSlugs.has(bp.slug)) {
    throw new Error(`Collision with base post: ${bp.id} / ${bp.slug}`);
  }
}

const mergedCatalog = [...basePosts, ...allMotherCare];
const formattedJson = JSON.stringify(mergedCatalog, null, 2);
// Verify round-trip JSON.parse cleanly before writing
JSON.parse(formattedJson);

const newFileContent = `${headerBlock}${markerStart}${formattedJson}${footerBlock}`;
fs.writeFileSync(BLOGS_DB_PATH, newFileContent, 'utf8');

// Write authoritative JHPIEGO + MOH216 Mother Care documentation log in content-authority-master
const docLines = [
  '# NaturesMud Mother Care Editorial Authority Master (56 Bilingual Illustrated Guides)',
  '',
  '- **Category:** `Mother Care` (`मातृ स्याहार (Mother Care)`)',
  '- **Total Articles:** 56 (`pillar-34` to `pillar-39` upgraded Nepal `MOH216`; `pillar-40` to `pillar-89` authored from `JHPIEGO_mnh.pdf` *Basic Maternal and Newborn Care: A Guide for Skilled Providers*)',
  '- **Features per Article:** Full English & Nepali narratives, interactive `<MotherCareInfographic />`, 5 verified detail images (Hero + 4 inline editorial/clinical plates & whole-food photography), strict `metaTitle <= 60` chars, `metaDescription <= 155` chars, and schema FAQs.',
  '',
  '| ID | Slug | Title (EN) | Featured Image |',
  '| :--- | :--- | :--- | :--- |',
  ...allMotherCare.map((p) => `| \`${p.id}\` | \`/blog/${p.slug}\` | ${p.title} | \`${p.image}\` |`),
  '',
];
fs.writeFileSync(
  path.join(ROOT, 'content-authority-master', '08C_JHPIEGO_Mother_Care_Blogs_Master.md'),
  docLines.join('\n'),
  'utf8'
);

console.log(`✅ Successfully assembled ${mergedCatalog.length} total blogs (${basePosts.length} core + ${allMotherCare.length} Mother Care)!`);
console.log(`✅ Verified all metaTitle <= 60, metaDescription <= 155, >=5 visuals per post, valid JSON.parse(), & zero Shilajit references.`);
