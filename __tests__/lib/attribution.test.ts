import {
  classifyTouchChannel,
  parseAttributionFromNotes,
  buildOrderAttributionData,
} from '@/lib/attribution';

describe('Attribution Engine', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.cookie = 'nm_attr=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
  });

  describe('classifyTouchChannel', () => {
    it('classifies Google Business Profile UTMs and Maps referrers accurately', () => {
      expect(classifyTouchChannel({ utmSource: 'google', utmMedium: 'gbp' })).toBe(
        'Google Business Profile'
      );
      expect(classifyTouchChannel({ referrerHost: 'maps.google.com' })).toBe(
        'Google Business Profile'
      );
      expect(classifyTouchChannel({ referrerHost: 'g.page' })).toBe(
        'Google Business Profile'
      );
      expect(
        classifyTouchChannel({
          referrerHost: 'google.com',
          referrerUrl: 'https://www.google.com/maps/place/NaturesMud',
        })
      ).toBe('Google Business Profile');
    });

    it('classifies Google Ads click IDs and paid search UTMs', () => {
      expect(classifyTouchChannel({ clickIdType: 'gclid' })).toBe('Google Ads');
      expect(classifyTouchChannel({ utmSource: 'google', utmMedium: 'cpc' })).toBe(
        'Google Ads'
      );
    });

    it('classifies AI search and GEO answer engine referrers', () => {
      expect(classifyTouchChannel({ referrerHost: 'chatgpt.com' })).toBe(
        'AI Search (ChatGPT/Perplexity/Gemini)'
      );
      expect(classifyTouchChannel({ referrerHost: 'perplexity.ai' })).toBe(
        'AI Search (ChatGPT/Perplexity/Gemini)'
      );
      expect(classifyTouchChannel({ referrerHost: 'gemini.google.com' })).toBe(
        'AI Search (ChatGPT/Perplexity/Gemini)'
      );
    });

    it('classifies Organic Google, Social, Daraz, Referral and Direct', () => {
      expect(classifyTouchChannel({ referrerHost: 'google.com.np' })).toBe(
        'Google Search (Organic)'
      );
      expect(classifyTouchChannel({ utmSource: 'instagram', utmMedium: 'social' })).toBe(
        'Instagram'
      );
      expect(classifyTouchChannel({ clickIdType: 'fbclid', utmMedium: 'paid' })).toBe(
        'Facebook Ads'
      );
      expect(classifyTouchChannel({ referrerHost: 'tiktok.com' })).toBe('TikTok');
      expect(classifyTouchChannel({ referrerHost: 'daraz.com.np' })).toBe(
        'Daraz Nepal'
      );
      expect(classifyTouchChannel({ referrerHost: 'kathmanduchilling.com' })).toBe(
        'Referral (kathmanduchilling.com)'
      );
      expect(classifyTouchChannel({})).toBe('Direct');
    });
  });

  describe('parseAttributionFromNotes', () => {
    it('extracts structured attribution and strips internal tag from cleanNotes', () => {
      const parsed = parseAttributionFromNotes(
        'Call before reaching Sitapaila [SRC|ch=Google Business Profile|land=/dates-powder-price-in-nepal|us=google|um=gbp|uc=gbp_profile|rep=Google Business / Maps]'
      );
      expect(parsed.isTracked).toBe(true);
      expect(parsed.channel).toBe('Google Business Profile');
      expect(parsed.landingPage).toBe('/dates-powder-price-in-nepal');
      expect(parsed.utmSource).toBe('google');
      expect(parsed.utmMedium).toBe('gbp');
      expect(parsed.utmCampaign).toBe('gbp_profile');
      expect(parsed.selfReported).toBe('Google Business / Maps');
      expect(parsed.cleanNotes).toBe('Call before reaching Sitapaila');
    });

    it('returns Untracked fallback for legacy orders without attribution tag', () => {
      const parsed = parseAttributionFromNotes('Deliver after 3 PM');
      expect(parsed.isTracked).toBe(false);
      expect(parsed.channel).toBe('Untracked (Pre-Attribution)');
      expect(parsed.cleanNotes).toBe('Deliver after 3 PM');
    });
  });

  describe('buildOrderAttributionData', () => {
    it('falls back to self-reported source on direct sessions and builds compact tag', () => {
      window.history.replaceState({}, '', '/');
      const data = buildOrderAttributionData('Google Business / Maps');
      expect(data.traffic_channel).toBe('Google Business / Maps');
      expect(data.self_reported_source).toBe('Google Business / Maps');
      expect(data.noteTag).toContain('[SRC|ch=Google Business / Maps|');
    });

    it('prioritizes tracked GBP UTM over Direct', () => {
      window.history.replaceState(
        {},
        '',
        '/products/dates-powder?utm_source=google&utm_medium=gbp&utm_campaign=gbp_profile'
      );
      const data = buildOrderAttributionData();
      expect(data.traffic_channel).toBe('Google Business Profile');
      expect(data.utm_source).toBe('google');
      expect(data.utm_medium).toBe('gbp');
      expect(data.landing_page).toContain('/products/dates-powder');
    });
  });
});
