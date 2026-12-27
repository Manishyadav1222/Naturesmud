/**
 * First-party customer acquisition & channel attribution tracker.
 * Captures UTMs, click IDs (gclid/fbclid/ttclid), external referrers,
 * and landing pages across sessions so every order records how the customer
 * reached NatureMud (e.g., Google Business Profile, Google Search, AI Search,
 * Instagram, Facebook, TikTok, Daraz, Direct).
 */

export interface AttributionTouch {
  channel: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  clickIdType?: 'gclid' | 'fbclid' | 'ttclid' | 'gbraid' | 'wbraid';
  referrerHost?: string;
  referrerUrl?: string;
  landingPage: string;
  capturedAt: string;
}

export interface StoredAttribution {
  firstTouch: AttributionTouch;
  lastTouch: AttributionTouch;
  selfReportedSource?: string;
  pageViews: number;
}

export interface ParsedOrderAttribution {
  channel: string;
  firstChannel?: string;
  landingPage?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  referrerHost?: string;
  selfReported?: string;
  isTracked: boolean;
  cleanNotes: string | null;
}

const STORAGE_KEY = 'nm_attribution_v1';
const COOKIE_NAME = 'nm_attr';
const OWN_HOSTS = new Set([
  'naturesmud.com',
  'www.naturesmud.com',
  'naturesmud.shop',
  'www.naturesmud.shop',
  'localhost',
  '127.0.0.1',
]);

export const SELF_REPORTED_SOURCES = [
  'Google Business / Maps',
  'Google Search',
  'Instagram',
  'Facebook',
  'TikTok',
  'ChatGPT / Gemini / AI',
  'Daraz Nepal',
  'Friend / Family',
] as const;

function safeHost(urlStr: string): string {
  if (!urlStr) return '';
  try {
    return new URL(urlStr).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

function isOwnHost(host: string): boolean {
  if (!host) return true;
  if (OWN_HOSTS.has(host)) return true;
  return host.endsWith('.naturesmud.com') || host.endsWith('.naturesmud.shop');
}

export function classifyTouchChannel(params: {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  clickIdType?: string;
  referrerHost?: string;
  referrerUrl?: string;
}): string {
  const src = (params.utmSource || '').toLowerCase().trim();
  const med = (params.utmMedium || '').toLowerCase().trim();
  const cmp = (params.utmCampaign || '').toLowerCase().trim();
  const ref = (params.referrerHost || '').toLowerCase().trim();
  const refUrl = (params.referrerUrl || '').toLowerCase();

  // 1. Google Business Profile / Maps
  if (
    med === 'gbp' ||
    src === 'gbp' ||
    src === 'google_business' ||
    cmp.includes('gbp') ||
    ref.includes('maps.google') ||
    ref.includes('business.google') ||
    ref === 'maps.app.goo.gl' ||
    ref === 'g.page' ||
    (ref.includes('google.') && refUrl.includes('/maps'))
  ) {
    return 'Google Business Profile';
  }

  // 2. Paid Search / Google Ads
  if (
    params.clickIdType === 'gclid' ||
    params.clickIdType === 'gbraid' ||
    params.clickIdType === 'wbraid' ||
    ((src === 'google' || src === 'adwords') && ['cpc', 'ppc', 'paid', 'paid_search', 'pmax', 'shopping'].includes(med))
  ) {
    return 'Google Ads';
  }

  // 3. AI Answer Engines (GEO traffic)
  if (
    ref.includes('chatgpt.com') ||
    ref.includes('chat.openai.com') ||
    ref.includes('openai.com') ||
    ref.includes('perplexity.ai') ||
    ref.includes('gemini.google.com') ||
    ref.includes('claude.ai') ||
    ref.includes('copilot.microsoft.com') ||
    ref.includes('you.com') ||
    med === 'ai' ||
    med === 'ai_search' ||
    med === 'geo'
  ) {
    return 'AI Search (ChatGPT/Perplexity/Gemini)';
  }

  // 4. Organic Search Engines
  if (
    ref.includes('google.') ||
    (src === 'google' && (!med || med === 'organic'))
  ) {
    return 'Google Search (Organic)';
  }
  if (ref.includes('bing.com') || src === 'bing') {
    return 'Bing / Copilot Search';
  }
  if (ref.includes('duckduckgo.com') || ref.includes('search.yahoo.com')) {
    return 'Other Search Engine';
  }

  // 5. Social & Messaging Channels
  if (src === 'instagram' || src === 'ig' || ref.includes('instagram.com') || ref === 'l.instagram.com' || ref === 'ig.me') {
    return med.includes('paid') || med === 'cpc' || med === 'ads' ? 'Instagram Ads' : 'Instagram';
  }
  if (src === 'facebook' || src === 'fb' || src === 'meta' || ref.includes('facebook.com') || ref === 'l.facebook.com' || ref === 'm.facebook.com' || ref === 'fb.me' || params.clickIdType === 'fbclid') {
    return med.includes('paid') || med === 'cpc' || med === 'ads' ? 'Facebook Ads' : 'Facebook';
  }
  if (src === 'tiktok' || ref.includes('tiktok.com') || params.clickIdType === 'ttclid') {
    return med.includes('paid') || med === 'cpc' || med === 'ads' ? 'TikTok Ads' : 'TikTok';
  }
  if (src === 'youtube' || src === 'yt' || ref.includes('youtube.com') || ref === 'youtu.be') {
    return 'YouTube';
  }
  if (src === 'whatsapp' || src === 'wa' || ref.includes('whatsapp.com') || ref === 'wa.me') {
    return 'WhatsApp';
  }
  if (src === 'daraz' || ref.includes('daraz.com')) {
    return 'Daraz Nepal';
  }

  // 6. Generic UTM / Referral / Direct
  if (src) {
    return med ? `${src} (${med})` : src;
  }
  if (ref && !isOwnHost(ref)) {
    return `Referral (${ref})`;
  }
  return 'Direct';
}

function readStoredAttribution(): StoredAttribution | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.firstTouch && parsed?.lastTouch) return parsed;
    }
  } catch {
    // Ignore localStorage failures
  }
  try {
    const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_NAME}=([^;]*)`));
    if (match?.[1]) {
      const parsed = JSON.parse(decodeURIComponent(match[1]));
      if (parsed?.firstTouch && parsed?.lastTouch) return parsed;
    }
  } catch {
    // Ignore cookie parse failures
  }
  return null;
}

function persistStoredAttribution(data: StoredAttribution): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
  try {
    const compact = encodeURIComponent(
      JSON.stringify({
        firstTouch: data.firstTouch,
        lastTouch: data.lastTouch,
        selfReportedSource: data.selfReportedSource,
        pageViews: data.pageViews,
      })
    );
    if (compact.length < 3500) {
      document.cookie = `${COOKIE_NAME}=${compact}; path=/; max-age=7776000; SameSite=Lax`;
    }
  } catch {
    // Ignore cookie write errors
  }
}

export function captureAttribution(): StoredAttribution | null {
  if (typeof window === 'undefined') return null;

  const url = new URL(window.location.href);
  const sp = url.searchParams;
  const utmSource = sp.get('utm_source')?.trim() || undefined;
  const utmMedium = sp.get('utm_medium')?.trim() || undefined;
  const utmCampaign = sp.get('utm_campaign')?.trim() || undefined;
  const utmTerm = sp.get('utm_term')?.trim() || undefined;
  const utmContent = sp.get('utm_content')?.trim() || undefined;

  let clickIdType: AttributionTouch['clickIdType'] | undefined;
  if (sp.get('gclid')) clickIdType = 'gclid';
  else if (sp.get('gbraid')) clickIdType = 'gbraid';
  else if (sp.get('wbraid')) clickIdType = 'wbraid';
  else if (sp.get('fbclid')) clickIdType = 'fbclid';
  else if (sp.get('ttclid')) clickIdType = 'ttclid';

  const referrerUrl = document.referrer || '';
  const referrerHostRaw = safeHost(referrerUrl);
  const externalReferrerHost = referrerHostRaw && !isOwnHost(referrerHostRaw) ? referrerHostRaw : undefined;
  const externalReferrerUrl = externalReferrerHost ? referrerUrl.slice(0, 240) : undefined;

  const landingPage = `${url.pathname}${url.search ? url.search.slice(0, 120) : ''}` || '/';
  const nowIso = new Date().toISOString();

  const hasCampaignSignal = Boolean(utmSource || utmMedium || utmCampaign || clickIdType);
  const hasExternalReferrer = Boolean(externalReferrerHost);

  const currentTouch: AttributionTouch = {
    channel: classifyTouchChannel({
      utmSource,
      utmMedium,
      utmCampaign,
      clickIdType,
      referrerHost: externalReferrerHost,
      referrerUrl: externalReferrerUrl,
    }),
    utmSource,
    utmMedium,
    utmCampaign,
    utmTerm,
    utmContent,
    clickIdType,
    referrerHost: externalReferrerHost,
    referrerUrl: externalReferrerUrl,
    landingPage,
    capturedAt: nowIso,
  };

  const existing = readStoredAttribution();
  let updated: StoredAttribution;

  if (!existing) {
    updated = {
      firstTouch: currentTouch,
      lastTouch: currentTouch,
      pageViews: 1,
    };
  } else {
    updated = {
      ...existing,
      pageViews: (existing.pageViews || 0) + 1,
      lastTouch:
        hasCampaignSignal || hasExternalReferrer
          ? currentTouch
          : existing.lastTouch,
    };
  }

  persistStoredAttribution(updated);
  return updated;
}

export function getStoredAttribution(): StoredAttribution | null {
  return readStoredAttribution() || captureAttribution();
}

export function setSelfReportedSource(source: string): void {
  const existing = getStoredAttribution();
  if (!existing) return;
  persistStoredAttribution({
    ...existing,
    selfReportedSource: source || undefined,
  });
}

function cleanField(val: string | undefined, maxLen = 90): string {
  if (!val) return '';
  return val.replace(/[\|\[\]\r\n]/g, ' ').trim().slice(0, maxLen);
}

export function buildOrderAttributionData(selfReported?: string) {
  const stored = getStoredAttribution();
  const last = stored?.lastTouch;
  const first = stored?.firstTouch;

  const reported = cleanField(selfReported || stored?.selfReportedSource, 60);
  const lastChannel = last?.channel || 'Direct';
  const firstChannel = first?.channel || lastChannel;

  // Prefer explicit tracked non-direct channel; fallback to self-reported if tracked is Direct
  const effectiveChannel =
    lastChannel !== 'Direct'
      ? lastChannel
      : firstChannel !== 'Direct'
      ? firstChannel
      : reported || 'Direct';

  const parts = [
    `ch=${cleanField(effectiveChannel, 60)}`,
    firstChannel !== effectiveChannel ? `first=${cleanField(firstChannel, 60)}` : '',
    first?.landingPage ? `land=${cleanField(first.landingPage, 100)}` : '',
    last?.utmSource ? `us=${cleanField(last.utmSource, 40)}` : '',
    last?.utmMedium ? `um=${cleanField(last.utmMedium, 40)}` : '',
    last?.utmCampaign ? `uc=${cleanField(last.utmCampaign, 50)}` : '',
    last?.referrerHost ? `ref=${cleanField(last.referrerHost, 60)}` : '',
    reported ? `rep=${reported}` : '',
  ].filter(Boolean);

  const noteTag = `[SRC|${parts.join('|')}]`;

  return {
    traffic_channel: effectiveChannel,
    first_touch_channel: firstChannel,
    utm_source: last?.utmSource || first?.utmSource || undefined,
    utm_medium: last?.utmMedium || first?.utmMedium || undefined,
    utm_campaign: last?.utmCampaign || first?.utmCampaign || undefined,
    referrer_host: last?.referrerHost || first?.referrerHost || undefined,
    landing_page: first?.landingPage || last?.landingPage || undefined,
    self_reported_source: reported || undefined,
    noteTag,
  };
}

export function parseAttributionFromNotes(notes: string | null | undefined): ParsedOrderAttribution {
  const raw = String(notes || '');
  const match = raw.match(/\[SRC\|([^\]]+)\]/);
  const cleanNotes = raw.replace(/\s*\[SRC\|[^\]]+\]\s*/g, ' ').trim() || null;

  if (!match) {
    return {
      channel: 'Untracked (Pre-Attribution)',
      isTracked: false,
      cleanNotes,
    };
  }

  const kv: Record<string, string> = {};
  for (const seg of match[1].split('|')) {
    const eq = seg.indexOf('=');
    if (eq > 0) {
      kv[seg.slice(0, eq)] = seg.slice(eq + 1);
    }
  }

  return {
    channel: kv.ch || 'Direct',
    firstChannel: kv.first || kv.ch || undefined,
    landingPage: kv.land || undefined,
    utmSource: kv.us || undefined,
    utmMedium: kv.um || undefined,
    utmCampaign: kv.uc || undefined,
    referrerHost: kv.ref || undefined,
    selfReported: kv.rep || undefined,
    isTracked: true,
    cleanNotes,
  };
}
