export const formatPrice = (amount: number): string => {
  return `Rs. ${amount.toLocaleString('en-IN')}`;
};

export const parseNepalDate = (date: string | Date | null | undefined): Date | null => {
  if (!date) return null;
  if (date instanceof Date) return isNaN(date.getTime()) ? null : date;
  const str = String(date).trim();
  if (!str) return null;

  if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}/.test(str)) {
    if (str.endsWith('Z') || /[+-]\d{2}:\d{2}$/.test(str)) {
      const parsed = new Date(str);
      return isNaN(parsed.getTime()) ? null : parsed;
    }
    const parsed = new Date(`${str.replace(' ', 'T')}+05:45`);
    return isNaN(parsed.getTime()) ? new Date(str) : parsed;
  }
  const parsed = new Date(str);
  return isNaN(parsed.getTime()) ? null : parsed;
};

export const formatDate = (date: string | Date | null | undefined): string => {
  const d = parseNepalDate(date);
  if (!d) return 'N/A';
  return d.toLocaleDateString('en-NP', {
    timeZone: 'Asia/Kathmandu',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (date: string | Date | null | undefined): string => {
  const d = parseNepalDate(date);
  if (!d) return 'N/A';
  return d.toLocaleString('en-NP', {
    timeZone: 'Asia/Kathmandu',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

export const calculateDiscount = (price: number, compareAtPrice?: number): number | null => {
  if (!compareAtPrice || compareAtPrice <= price) return null;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
};

export const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

/**
 * Authoritative product weight & package size formatter.
 * Enforces valid metric mass and volume units (GM, G, KG, ML, L).
 * Discards packaging count units (PC, JAR, BOTTLE) and guards against "NaN GM".
 * Falls back to approved product record fallback (default: '100 GM').
 */
export const formatProductWeight = (
  weight: any,
  unit?: any,
  fallback: string = '100 GM'
): string => {
  if (weight === null || weight === undefined) return fallback;

  const rawStr = String(weight).trim();
  if (!rawStr || rawStr === '' || /nan/i.test(rawStr)) {
    return fallback;
  }

  // Reject packaging-unit artifacts (e.g. "100 PC", "200 JAR", "1 BOTTLE")
  if (/\b(pc|pcs|piece|pieces|jar|jars|bottle|bottles|pack|packs|box|boxes)\b/i.test(rawStr)) {
    return fallback;
  }

  const unitStr = unit ? String(unit).trim().toUpperCase() : '';

  // Numeric input (e.g. 100, "100", 100.0)
  if (/^\d+(?:\.\d+)?$/.test(rawStr)) {
    const num = parseFloat(rawStr);
    if (isNaN(num) || num <= 0) return fallback;

    let targetUnit = 'GM';
    if (unitStr) {
      if (['GM', 'G', 'GMS', 'GRAM', 'GRAMS'].includes(unitStr)) targetUnit = 'GM';
      else if (['KG', 'KGS', 'KILOGRAM', 'KILOGRAMS'].includes(unitStr)) targetUnit = 'KG';
      else if (['ML', 'MILLILITER', 'MILLILITERS'].includes(unitStr)) targetUnit = 'ML';
      else if (['L', 'LTR', 'LITER', 'LITRE', 'LITERS'].includes(unitStr)) targetUnit = 'L';
      else if (['PC', 'JAR', 'BOTTLE'].includes(unitStr)) targetUnit = 'GM';
    }
    return `${num} ${targetUnit}`;
  }

  // String containing quantity and unit (e.g. "100 GM", "100g", "500 ML", "20 GM")
  const match = rawStr.match(/^(\d+(?:\.\d+)?)\s*([a-zA-Z]+)?$/);
  if (match) {
    const num = parseFloat(match[1]);
    if (isNaN(num) || num <= 0) return fallback;

    let u = (match[2] || unitStr || 'GM').toUpperCase();
    if (['GM', 'G', 'GMS', 'GRAM', 'GRAMS'].includes(u)) u = 'GM';
    else if (['KG', 'KGS', 'KILOGRAM', 'KILOGRAMS'].includes(u)) u = 'KG';
    else if (['ML', 'MILLILITER', 'MILLILITERS'].includes(u)) u = 'ML';
    else if (['L', 'LTR', 'LITER', 'LITRE', 'LITERS'].includes(u)) u = 'L';
    else {
      return fallback;
    }
    return `${num} ${u}`;
  }

  if (/^[a-zA-Z\s]+$/.test(rawStr)) {
    return rawStr;
  }

  return fallback;
};

export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export const classNames = (...classes: (string | false | null | undefined)[]): string => {
  return classes.filter(Boolean).join(' ');
};

const IMAGE_ALIAS_MAP: Record<string, string> = {
  '/products/dehydrated-mango.jpg': '/products/authentic-dehydrated-mango.jpg',
  '/products/mango.jpg': '/products/authentic-dehydrated-mango.jpg',
  '/products/dehydrated-apple.jpg': '/products/authentic-dehydrated-apple.jpg',
  '/products/apple.jpg': '/products/authentic-dehydrated-apple.jpg',
  '/products/apples.jpg': '/products/authentic-dehydrated-apple.jpg',
  '/products/dehydrated-pineapple.jpg': '/products/authentic-dehydrated-pineapple.jpg',
  '/products/pineapple.jpg': '/products/authentic-dehydrated-pineapple.jpg',
  '/products/almonds.jpg': '/products/authentic-almonds.jpg',
  '/products/raw-almonds.jpg': '/products/authentic-almonds.jpg',
  '/products/cashewnuts-roasted.jpg': '/products/nm-roasted-cashew-new.jpg',
  '/products/cashews-roasted.jpg': '/products/nm-roasted-cashew-new.jpg',
  '/products/roasted-cashews.jpeg': '/products/nm-roasted-cashew-new.jpg',
  '/products/authentic-cashewnuts-roasted.jpg': '/products/nm-roasted-cashew-new.jpg',
  '/products/cashews.jpg': '/products/nm-cashew-new-jar.jpg',
  '/products/cashew.jpg': '/products/nm-cashew-new-jar.jpg',
  '/products/cashewnuts.jpg': '/products/nm-cashew-new-jar.jpg',
  '/products/dates.jpg': '/products/dates-powder-100g.jpg',
  '/products/flaxseed.jpg': '/products/flax-seeds.jpg',
  '/products/apricots.jpg': '/products/papaya.jpg',
  '/products/yarsagumba.jpg': '/products/shilajit.jpg',
  '/products/honey.jpg': '/products/raw-honey.jpg',
  '/products/trail-mix.jpg': '/products/superfood-mix.jpg',
  '/products/turmeric.jpg': '/products/carrot-powder-marble.jpg',
  '/products/ginger.jpg': '/products/sweet-potato-powder-100g.jpg',
  '/products/mustard-seeds.jpg': '/products/chia-seeds.jpg',
  '/products/chia.jpg': '/products/chia-seeds.jpg',
  '/products/chia-seed.jpg': '/products/chia-seeds.jpg',
  '/products/beetroot.jpg': '/products/beetroot-powder-100g.jpg',
  '/products/blueberries.jpg': '/products/nm-blueberry-jar-clean.jpg',
  '/products/dried-blueberries.jpg': '/products/nm-blueberry-jar-clean.jpg',
  '/products/dried-blueberries-100g.jpg': '/products/nm-blueberry-jar-clean.jpg',
  '/products/dried-blueberries-orchard.jpg': '/products/nm-blueberry-jar-clean.jpg',
  '/products/nm-blueberry-jar.jpeg': '/products/nm-blueberry-jar-clean.jpg',
  '/products/dried-mix-berries.jpg': '/products/dried-mix-berries-clean.jpg',
  '/products/pista.jpg': '/products/pistachios.jpg',
  '/products/coconut-chips.jpg': '/products/dehydrated-coconut-chips.jpg',
  '/products/coconut-chips-100g.jpg': '/products/dehydrated-coconut-chips.jpg',
  '/products/dehydrated-coconut-chips-100g.jpg': '/products/dehydrated-coconut-chips.jpg',
  '/products/coconut-chips-pouch.jpg': '/products/dehydrated-coconut-chips.jpg',
  '/products/coconut-chips-standup-pouch.jpg': '/products/dehydrated-coconut-chips.jpg',
  '/products/black-salt.jpg': '/products/black-salt-200g-digestive.jpg',
  '/products/black-salt-jar.jpg': '/products/black-salt-200g-digestive.jpg',
  '/products/himalayan-black-salt-digestive.jpg': '/products/black-salt-200g-digestive.jpg',
  '/products/client-authentic-label-2.jpg': '/products/black-salt-200g-authentic.jpg',
  '/products/client-authentic-label-1.jpg': '/products/pink-salt-200g-authentic.jpg',
  '/products/pink-salt-moss.jpg': '/products/pink-salt-moss-200g.jpg',
  '/products/pink-salt-health-poster.jpg': '/products/pink-salt-health-poster-200g.jpg',
  '/products/posters/pink-salt-crystals-roses-2k.jpg': '/products/posters/pink-salt-crystals-roses-200g-2k.jpg',
  '/products/posters/pink-salt-flat-2k.jpg': '/products/posters/pink-salt-wooden-bowl-200g-2k.jpg',
  '/products/carrot.jpg': '/products/carrot-powder-100g.jpg',
  '/products/carrot-powder.jpg': '/products/carrot-powder-100g.jpg',
  '/products/pink-salt-jar.jpg': '/products/pink-salt.jpg',
};

/**
 * Products that must NEVER carry "no added sugar" / "0% added sugar" / "sugar-free" / "unsweetened" claims.
 */
export const NO_ADDED_SUGAR_RESTRICTED_SLUGS = [
  'dried-blueberries',
  'dried-cranberries',
  'dried-mix-berries',
] as const;

export function isNoAddedSugarRestricted(slug?: string | null): boolean {
  if (!slug) return false;
  return (NO_ADDED_SUGAR_RESTRICTED_SLUGS as readonly string[]).includes(slug.toLowerCase().trim());
}

export const resolveImageUrl = (
  img?: any,
  fallback = '/products/sweet-potato-powder-100g.jpg'
): string => {
  if (!img) return fallback;

  let raw = '';
  if (typeof img === 'string') {
    raw = img.trim();
  } else if (typeof img === 'object' && img !== null) {
    raw = String(img.url || img.secure_url || img.preview || img.src || img.path || '').trim();
  }

  if (!raw) return fallback;

  // Handle JSON stringified arrays or objects
  if (raw.startsWith('[') || raw.startsWith('{')) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return resolveImageUrl(parsed[0], fallback);
      }
      if (parsed && typeof parsed === 'object') {
        return resolveImageUrl(parsed, fallback);
      }
    } catch {
      // not JSON, continue
    }
  }

  if (IMAGE_ALIAS_MAP[raw]) {
    return IMAGE_ALIAS_MAP[raw];
  }

  // Full URLs (Cloudinary, external CDN, full domain, data URI, blob URL)
  if (
    raw.startsWith('http://') ||
    raw.startsWith('https://') ||
    raw.startsWith('data:') ||
    raw.startsWith('blob:')
  ) {
    return raw;
  }

  // Handle /uploads/ or uploads/
  if (raw.startsWith('uploads/')) {
    return `/${raw}`;
  }

  // Absolute path within public
  if (raw.startsWith('/')) {
    return raw;
  }

  // Relative image filename fallback to /products/
  const resolved = `/products/${raw}`;
  return IMAGE_ALIAS_MAP[resolved] || resolved;
};