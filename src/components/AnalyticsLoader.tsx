"use client";
import { useEffect, useCallback, useRef } from 'react';
import Script from 'next/script';
import dynamic from 'next/dynamic';
import { captureUtmFromUrl } from '@/lib/utm';

// Lazy load CookieConsent - not needed for initial render
const CookieConsent = dynamic(() => import('./CookieConsent'), {
  ssr: false,
  loading: () => null,
});

/**
 * AnalyticsLoader - Production-grade analytics initialization
 * 
 * COMPLETE SETUP:
 * 1. GTM (afterInteractive)
 * 2. Meta Pixel (Direct Fallback)
 * 3. TikTok Pixel (Direct Fallback)
 * 4. Microsoft Clarity (Deferred)
 * 5. Mixpanel (Deferred)
 * 6. Hotjar (Deferred)
 * 7. Consent Mode v2 (Immediate)
 */

// Environment variable IDs
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const TIKTOK_PIXEL_ID = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID;
const MIXPANEL_TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;
const HOTJAR_ID = process.env.NEXT_PUBLIC_HOTJAR_ID;

// Track initialization to prevent duplicate loads
const initState = {
  dataLayer: false,
  consent: false,
  analytics: false,
  meta: false,
  tiktok: false,
  mixpanel: false,
  hotjar: false,
};

/**
 * Initialize dataLayer before any scripts load
 */
function initDataLayer(): void {
  if (typeof window === 'undefined' || initState.dataLayer) return;
  (window as any).dataLayer = (window as any).dataLayer || [];
  initState.dataLayer = true;
}

/**
 * Push gtag commands to dataLayer
 */
function gtag(command: string, ...args: any[]): void {
  if (typeof window === 'undefined') return;
  (window as any).dataLayer = (window as any).dataLayer || [];
  (window as any).dataLayer.push([command, ...args]);
}

/**
 * Initialize Meta Pixel (Facebook)
 */
function initMetaPixel(id: string): void {
  if (!id || typeof window === 'undefined' || initState.meta) return;

  const win = window as any;
  const doc = document as any;
  if (win.fbq) return;

  const n = win.fbq = function (...args: any[]) {
    n.callMethod ? n.callMethod.apply(n, args) : n.queue.push(args);
  } as any;
  n.push = n;
  n.loaded = !0;
  n.version = '2.0';
  n.queue = [];

  const t = doc.createElement('script');
  t.async = !0;
  t.src = 'https://connect.facebook.net/en_US/fbevents.js';
  const s = doc.getElementsByTagName('script')[0];
  if (s && s.parentNode) {
    s.parentNode.insertBefore(t, s);
  } else {
    doc.head.appendChild(t);
  }

  win.fbq('init', id);
  win.fbq('track', 'PageView');
  initState.meta = true;
}

/**
 * Initialize TikTok Pixel
 */
function initTikTokPixel(id: string): void {
  if (!id || typeof window === 'undefined' || initState.tiktok) return;

  const win = window as any;
  const doc = document as any;
  win.TiktokAnalyticsObject = 'ttq';
  const ttq = (win['ttq'] = win['ttq'] || []);
  ttq.methods = [
    'page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie',
  ];
  ttq.setAndDefer = function (t: any, e: any) {
    t[e] = function () {
      t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
    };
  };
  for (let i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
  ttq.instance = function (t: any) {
    const e = ttq._i[t] || [];
    for (let n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]);
    return e;
  };
  ttq.load = function (e: any, n: any) {
    const i = 'https://analytics.tiktok.com/i18n/pixel/events.js';
    ttq._i = ttq._i || {};
    ttq._i[e] = [];
    ttq._i[e]._u = i;
    ttq._t = ttq._t || {};
    ttq._t[e] = +new Date();
    ttq._o = ttq._o || {};
    ttq._o[e] = n || {};
    const o = doc.createElement('script');
    o.type = 'text/javascript';
    o.async = !0;
    o.src = i + '?sdkid=' + e + '&lib=ttq';
    const a = doc.getElementsByTagName('script')[0];
    if (a && a.parentNode) {
      a.parentNode.insertBefore(o, a);
    } else {
      doc.head.appendChild(o);
    }
  };

  win.ttq.load(id);
  win.ttq.page();
  initState.tiktok = true;
}

/**
 * Initialize Mixpanel
 */
function initMixpanel(token: string): void {
  if (!token || typeof window === 'undefined' || initState.mixpanel) return;

  const load = () => {
    const win = window as any;
    const doc = document as any;
    (function (e, a) {
      if (!a.__SV) {
        var b = window as any; try { var c, l, i, j = b.location, g = j.hash; c = function (a: any, b: any) { return (l = a.match(RegExp(b + "=([^&]*)"))) ? l[1] : null }; g && c(g, "state") && (i = JSON.parse(decodeURIComponent(c(g, "state")!)), "mpeditor" === i.action && (b.sessionStorage.setItem("_mpcehash", g), history.replaceState(i.desiredHash || "", doc.title, j.pathname + j.search))) } catch (m) { } var k, h: any; win.mixpanel = a; a._i = []; a.init = function (b: any, c: any, f: any) {
          function e(b: any, a: any) { var c = a.split("."); 2 == c.length && (b = b[c[0]], a = c[1]); b[a] = function () { b.push([a].concat(Array.prototype.slice.call(arguments, 0))) } } var d = a; "undefined" !== typeof f ? d = a[f] = [] : f = "mixpanel"; d.people = d.people || []; d.toString = function (b: any) { var a = "mixpanel"; "mixpanel" !== f && (a += "." + f); b || (a += " (stub)"); return a }; d.people.toString = function () { return d.toString(1) + ".people (stub)" }; k = "disable time_event track track_pageview track_links track_forms track_with_groups add_group set_group remove_group register register_once alias unregister identify name_tag set_config reset opt_in_tracking opt_out_tracking has_opted_in_tracking has_opted_out_tracking clear_opt_in_out_tracking start_batch_send_now people.set people.set_once people.unset people.increment people.append people.union people.track_charge people.clear_charges people.delete_user people.remove".split(" ");
          for (h = 0; h < k.length; h++)e(d, k[h]); a._i.push([b, c, f])
        }; a.__SV = 1.2; const s = doc.createElement("script"); s.type = "text/javascript"; s.async = !0; s.src = "//cdn.mxpnl.com/libs/mixpanel-2-latest.min.js"; const f = doc.getElementsByTagName("script")[0]; f.parentNode.insertBefore(s, f)
      }
    })(window, (window as any).mixpanel || []);

    win.mixpanel.init(token, { batch_requests: true });
    win.mixpanel.track('Page View');
    initState.mixpanel = true;
  };

  if (typeof requestIdleCallback !== 'undefined') {
    requestIdleCallback(load, { timeout: 5000 });
  } else {
    setTimeout(load, 3000);
  }
}

/**
 * Initialize Hotjar
 */
function initHotjar(id: string): void {
  if (!id || typeof window === 'undefined' || initState.hotjar) return;

  const load = () => {
    const win = window as any;
    const doc = document as any;
    (function (h: any, o: any, t: any, j: any) {
      h.hj = h.hj || function () { (h.hj.q = h.hj.q || []).push(arguments) };
      h._hjSettings = { hjid: id, hjsv: 6 };
      const a = o.getElementsByTagName('head')[0];
      const r = o.createElement('script'); r.async = 1;
      r.src = t + h._hjSettings.hjid + j + h._hjSettings.hjsv;
      a.appendChild(r);
    })(win, doc, 'https://static.hotjar.com/c/hotjar-', '.js?sv=');
    initState.hotjar = true;
  };

  if (typeof requestIdleCallback !== 'undefined') {
    requestIdleCallback(load, { timeout: 7000 });
  } else {
    setTimeout(load, 4000);
  }
}

/**
 * Initialize Consent Mode v2 defaults
 */
function initConsentMode(): void {
  if (typeof window === 'undefined' || initState.consent) return;

  initDataLayer();

  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied',
    'ad_user_data': 'denied',
    'ad_personalization': 'denied',
    'functionality_storage': 'granted',
    'security_storage': 'granted',
    'wait_for_update': 500,
  });

  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied',
    'region': ['EG', 'EU', 'US-CA'],
  });

  initState.consent = true;
}

/**
 * Update consent when user accepts
 */
function updateConsentGranted(): void {
  if (typeof window === 'undefined') return;

  gtag('consent', 'update', {
    'analytics_storage': 'granted',
    'ad_storage': 'granted',
    'ad_user_data': 'granted',
    'ad_personalization': 'granted',
  });

  (window as any).dataLayer?.push({
    event: 'consent_update',
    consent_granted: true,
  });
}

/**
 * Load Microsoft Clarity
 */
function loadClarity(id: string): void {
  if (!id || typeof window === 'undefined') return;
  if ((window as any).clarity) return;

  const load = () => {
    ((c: any, l: any, a: string, r: string, i: string) => {
      c[a] = c[a] || function (...args: any[]) {
        (c[a].q = c[a].q || []).push(args);
      };
      const t = l.createElement(r);
      t.async = true;
      t.src = `https://www.clarity.ms/tag/${i}`;
      t.setAttribute('data-no-cookie', '1');
      const y = l.getElementsByTagName(r)[0];
      y?.parentNode?.insertBefore(t, y);
    })(window, document, 'clarity', 'script', id);
  };

  if (typeof requestIdleCallback !== 'undefined') {
    requestIdleCallback(load, { timeout: 5000 });
  } else {
    setTimeout(load, 3000);
  }
}

/**
 * Initialize GTM via dataLayer push
 */
function initGTM(): void {
  if (!GTM_ID || typeof window === 'undefined') return;

  initDataLayer();

  (window as any).dataLayer.push({
    'gtm.start': new Date().getTime(),
    event: 'gtm.js',
  });
}

export default function AnalyticsLoader() {
  const isInitializedRef = useRef(false);

  const loadAnalytics = useCallback(() => {
    if (initState.analytics) return;
    initState.analytics = true;

    updateConsentGranted();

    if (GTM_ID) initGTM();
    if (META_PIXEL_ID) initMetaPixel(META_PIXEL_ID);
    if (TIKTOK_PIXEL_ID) initTikTokPixel(TIKTOK_PIXEL_ID);
    if (CLARITY_ID) loadClarity(CLARITY_ID);
    if (MIXPANEL_TOKEN) initMixpanel(MIXPANEL_TOKEN);
    if (HOTJAR_ID) initHotjar(HOTJAR_ID);
  }, []);

  useEffect(() => {
    if (isInitializedRef.current) return;
    isInitializedRef.current = true;

    const initialize = () => {
      initConsentMode();
      initDataLayer();
      captureUtmFromUrl();

      const cookiesAccepted = localStorage.getItem('cookies_accepted') === 'true';

      if (cookiesAccepted) {
        console.log('Analytics: Cookies already accepted, loading...');
        loadAnalytics();
      } else {
        console.log('Analytics: Waiting for cookie consent...');
      }

      const handleConsent = () => {
        console.log('Analytics: Cookie consent received, loading...');
        loadAnalytics();
      };
      
      window.addEventListener('cookies:accepted', handleConsent);

      return () => {
        window.removeEventListener('cookies:accepted', handleConsent);
      };
    };

    return initialize();
  }, [loadAnalytics]);

  return (
    <>
      {GTM_ID && (
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        />
      )}
      <CookieConsent />
    </>
  );
}
