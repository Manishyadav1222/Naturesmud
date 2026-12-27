import fs from 'node:fs';
import path from 'node:path';

export const MOTHER_CARE_CAT_EN = 'Mother Care';
export const MOTHER_CARE_CAT_NP = 'मातृ स्याहार (Mother Care)';
export const MOTHER_CARE_AUTHOR_EN = 'NaturesMud Mother Care & Kitchen Team';
export const MOTHER_CARE_AUTHOR_NP = 'नेचर्समड मातृ स्याहार तथा पोषण टोली';

// Strictly verified whole-food, recipe, combo, lifestyle & clinical Mother Care visuals
export const IMG = {
  // 18 Bespoke Mother Care Plates
  anc4: '/images/mother-care/anc-4-visit-timeline.jpg',
  pregPlate: '/images/mother-care/pregnancy-nutrition-plate.jpg',
  pregWeight: '/images/mother-care/pregnancy-weight-gain-curve.jpg',
  birthPlan: '/images/mother-care/birth-preparedness-kit.jpg',
  dangerMaternal: '/images/mother-care/maternal-danger-signs-redflags.jpg',
  trueFalseLabor: '/images/mother-care/true-vs-false-labor-guide.jpg',
  laborPos: '/images/mother-care/labor-positions-comfort.jpg',
  goldenHour: '/images/mother-care/immediate-newborn-first-hour.jpg',
  latch44: '/images/mother-care/breastfeeding-4plus4-latch.jpg',
  sutkeriFuel: '/images/mother-care/lactation-nutrition-hydration.jpg',
  handExpressCup: '/images/mother-care/hand-expression-cup-feeding.jpg',
  engorgement: '/images/mother-care/engorgement-mastitis-relief.jpg',
  kmcWarmth: '/images/mother-care/kangaroo-mother-care-warmth.jpg',
  cordHygiene: '/images/mother-care/newborn-cord-bath-hygiene.jpg',
  newbornQuirks: '/images/mother-care/normal-newborn-quirks-reassurance.jpg',
  stoolTracker: '/images/mother-care/newborn-stool-diaper-tracker.jpg',
  dangerNewborn: '/images/mother-care/newborn-emergency-jaundice-sepsis.jpg',
  weaningOrs: '/images/mother-care/baby-weaning-6-to-24-months-ors.jpg',

  // Real Verified NaturesMud Kitchen, Baby & Whole-Food Visuals
  babySweetPotatoBlog: '/images/blog/himalayan-baby-nutrition-sweet-potato.jpg',
  babyTrio: '/images/combos/baby-food-trio.jpg',
  babyLineup: '/images/combos/baby-superfood-lineup.jpg',
  babyWeaningCombo: '/images/combos/baby-weaning-combo.jpg',
  wellnessPack: '/images/combos/wellness-pack.jpg',
  jarsPedestal: '/images/combos/jars-on-pedestals.jpg',
  organicPowders: '/images/combos/organic-powders-poster.jpg',
  datesSweetness: '/images/lifestyle/dates-powder-healthy-sweetness.jpg',
  datesGoodbyeSugar: '/images/lifestyle/dates-powder-goodbye-sugar.jpg',
  datesJarHold: '/images/lifestyle/dates-powder-holding-jar-1.jpg',
  almondsHold: '/images/lifestyle/raw-almonds-holding-jar.jpg',
  cashewsHold: '/images/lifestyle/cashews-holding-jar-1.jpg',
  pumpkinSeedsHold: '/images/lifestyle/pumpkin-seeds-holding-jar-1.jpg',
  avocadoHold: '/images/lifestyle/avocado-powder-holding-jar.jpg',
  strawberryHold: '/images/lifestyle/strawberry-powder-holding-jar.jpg',
  trioJars: '/images/lifestyle/naturesmud-refreshing-trio-jars.jpg',
  recipeCarrot: '/images/recipes/baby-carrot-powder-social.jpg',
  recipeSweetPotato: '/images/recipes/mixing-sweet-potato-powder.jpg',
  recipeSmoothie: '/images/recipes/sweet-potato-stirred-smoothie.jpg',
  recipeCoconutBowl: '/images/recipes/coconut-oil-jasmine-bowl.jpg',
  recipeOatmeal: '/images/recipes/oatmeal-bowl-daily-routine.jpg',
  recipeChia: '/images/recipes/chia-seed-pudding-recipe.jpg',
  recipeGreen: '/images/recipes/green-smoothie-powder.jpg',
  recipeBeet: '/images/recipes/beetroot-smoothie-bowl.jpg',
  prodDates: '/products/nm-dates-jar.jpeg',
  prodSweetPotato: '/products/nm-sweet-potato-jar.jpeg',
  prodBanana: '/products/banana-powder.jpg',
  prodMoringa: '/products/moringa-leaf-powder.jpg',
  prodAmla: '/products/amla-powder.jpg',
  prodPrunes: '/products/dried-prunes.jpg',
  prodPumpkin: '/products/pumpkin-seeds-product-shot.jpg',
  prodAlmonds: '/products/nm-almond-jar-v2.jpg',
  prodFigs: '/products/dry-figs-anjeer.jpg',
  prodCoconut: '/products/coconut-oil.jpg',
  prodPinkSalt: '/products/nm-pink-salt-jar.jpeg',
  prodMakhana: '/products/nm-makhana-jar.jpeg',
  prodBeetroot: '/products/beetroot-powder-100g.jpg',
  prodAvocado: '/products/avocado-powder-v2.jpg',
};

export function makePost(cfg) {
  const {
    id,
    slug,
    title,
    titleNp,
    metaTitle,
    metaDescription,
    excerpt,
    excerptNp,
    nepaliSummary,
    image,
    galleryImages,
    date,
    dateNp,
    readTime,
    tags,
    tagsNp,
    featuredProductSlug,
    keyTakeaways,
    keyTakeawaysNp,
    faqs,
    faqsNp,
    infographic,
    content,
    contentNp,
  } = cfg;

  if (!metaTitle || metaTitle.length > 60) {
    throw new Error(`[${id}] metaTitle too long (${metaTitle?.length || 0} > 60): ${metaTitle}`);
  }
  if (!metaDescription || metaDescription.length > 155) {
    throw new Error(`[${id}] metaDescription too long (${metaDescription?.length || 0} > 155): ${metaDescription}`);
  }

  return {
    id,
    slug,
    title,
    titleNp,
    metaTitle,
    metaDescription,
    excerpt,
    excerptNp,
    nepaliSummary,
    image,
    galleryImages,
    category: MOTHER_CARE_CAT_EN,
    categoryNp: MOTHER_CARE_CAT_NP,
    author: MOTHER_CARE_AUTHOR_EN,
    authorNp: MOTHER_CARE_AUTHOR_NP,
    date,
    dateNp,
    readTime,
    tags,
    tagsNp,
    featuredProductSlug,
    keyTakeaways,
    keyTakeawaysNp,
    faqs,
    faqsNp,
    infographic,
    content,
    contentNp,
  };
}

export function validateBatch(posts, rootPublicDir) {
  for (const p of posts) {
    if (!Array.isArray(p.galleryImages) || p.galleryImages.length < 4) {
      throw new Error(`[${p.id}] Needs >=4 galleryImages`);
    }
    const allImgs = [p.image, ...p.galleryImages];
    for (const imgPath of allImgs) {
      const diskPath = path.join(rootPublicDir, imgPath.replace(/^\//, ''));
      if (!fs.existsSync(diskPath)) {
        throw new Error(`[${p.id}] Missing image on disk: ${imgPath}`);
      }
    }
    const enInlineImgs = p.content.filter((line) => /^!\[[^\]]+\]\(\//.test(line.trim()));
    const npInlineImgs = p.contentNp.filter((line) => /^!\[[^\]]+\]\(\//.test(line.trim()));
    if (enInlineImgs.length < 4 || npInlineImgs.length < 4) {
      throw new Error(`[${p.id}] Needs >=4 inline markdown images in BOTH EN (${enInlineImgs.length}) & NP (${npInlineImgs.length})`);
    }
    const blob = JSON.stringify(p).toLowerCase();
    if (blob.includes('shilajit')) {
      throw new Error(`[${p.id}] Safety violation: Shilajit mentioned in Mother Care post!`);
    }
  }
}
