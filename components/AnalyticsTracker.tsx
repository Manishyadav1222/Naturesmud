'use client';

import { Suspense, useEffect } from 'react';
import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { trackEcommerceEvent } from '@/lib/analytics';
import { captureAttribution } from '@/lib/attribution';

const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ||
  process.env.NEXT_PUBLIC_GA_ID ||
  '';
const CLARITY_PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || '';
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '';
const TIKTOK_PIXEL_ID = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID || '';

function AttributionRouteListener() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const attr = captureAttribution();
    if (!attr || typeof window === 'undefined') return;
    const w = window as any;

    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: 'attribution_captured',
      traffic_channel: attr.lastTouch.channel,
      first_touch_channel: attr.firstTouch.channel,
      utm_source: attr.lastTouch.utmSource || attr.firstTouch.utmSource || '(none)',
      utm_medium: attr.lastTouch.utmMedium || attr.firstTouch.utmMedium || '(none)',
      utm_campaign: attr.lastTouch.utmCampaign || attr.firstTouch.utmCampaign || '(none)',
      landing_page: attr.firstTouch.landingPage,
    });

    if (typeof w.clarity === 'function') {
      w.clarity('set', 'traffic_channel', attr.lastTouch.channel);
      w.clarity('set', 'first_touch_channel', attr.firstTouch.channel);
      if (attr.lastTouch.utmCampaign) {
        w.clarity('set', 'utm_campaign', attr.lastTouch.utmCampaign);
      }
    }
  }, [pathname, searchParams]);

  return null;
}

export default function AnalyticsTracker() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const w = window as any;
    w.dataLayer = w.dataLayer || [];
    w.__nmAnalyticsEvents = w.__nmAnalyticsEvents || [];

    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const anchor = target.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (href.includes('wa.me/') || href.includes('api.whatsapp.com')) {
        const attr = captureAttribution();
        trackEcommerceEvent('whatsapp_click', {
          link_url: href,
          link_text: (anchor.textContent || '').trim().slice(0, 80),
          page_path: window.location.pathname,
          traffic_channel: attr?.lastTouch?.channel || 'Direct',
          first_touch_channel: attr?.firstTouch?.channel || 'Direct',
        });
      }
    };

    document.addEventListener('click', handleGlobalClick, { passive: true });
    return () => {
      document.removeEventListener('click', handleGlobalClick);
    };
  }, []);

  return (
    <>
      <Suspense fallback={null}>
        <AttributionRouteListener />
      </Suspense>
      <meta
        name="nm-analytics-events"
        content="view_item,add_to_cart,remove_from_cart,begin_checkout,coupon_apply,purchase,whatsapp_click,attribution_captured"
      />
      {GA_MEASUREMENT_ID ? (
        <>
          <Script
            id="ga4-gtag-loader"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', {
                send_page_view: true,
                currency: 'NPR'
              });
            `}
          </Script>
        </>
      ) : (
        <Script id="ga4-datalayer-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.__nmAnalyticsEvents = window.__nmAnalyticsEvents || [];
          `}
        </Script>
      )}

      {CLARITY_PROJECT_ID ? (
        <Script id="ms-clarity-init" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
          `}
        </Script>
      ) : null}

      {META_PIXEL_ID ? (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
      ) : null}

      {TIKTOK_PIXEL_ID ? (
        <Script id="tiktok-pixel-init" strategy="afterInteractive">
          {`
            !function (w, d, t) {
              w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
              ttq.load('${TIKTOK_PIXEL_ID}');
              ttq.page();
            }(window, document, 'ttq');
          `}
        </Script>
      ) : null}
    </>
  );
}
