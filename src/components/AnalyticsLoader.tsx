"use client";
import { useEffect } from 'react';
import CookieConsent from './CookieConsent';
import { captureUtmFromUrl } from '@/lib/utm';

// Disable eslint for this file - pixel snippets use intentional patterns from official docs
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable prefer-rest-params */
/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable prefer-spread */

/**
 * Initialize dataLayer before any scripts load.
 * This ensures GTM and all other tools have a dataLayer to push to.
 */
function initDataLayer() {
  if (typeof window === 'undefined') return;
  (window as any).dataLayer = (window as any).dataLayer || [];
}

/**
 * Initialize GTM Consent Mode v2 BEFORE GTM loads
 * This is critical for GDPR/CCPA compliance and Google Ads conversion modeling
 */
function initConsentMode() {
  if (typeof window === 'undefined') return;
  
  (window as any).dataLayer = (window as any).dataLayer || [];
  
  // Helper function to push consent commands
  function gtag(...args: any[]) {
    (window as any).dataLayer.push(arguments);
  }
  
  // Set default consent to denied for all storage types
  // This must happen BEFORE GTM loads
  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied',
    'ad_user_data': 'denied',
    'ad_personalization': 'denied',
    'functionality_storage': 'granted',
    'security_storage': 'granted',
    'wait_for_update': 500, // Wait 500ms for consent update
  });
  
  // Set region-specific defaults
  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied',
    'region': ['EG', 'EU', 'US-CA'], // Egypt, EU, California
  });
}

/**
 * Update consent when user accepts cookies
 */
function updateConsentGranted() {
  if (typeof window === 'undefined') return;
  
  function gtag(...args: any[]) {
    (window as any).dataLayer.push(arguments);
  }
  
  gtag('consent', 'update', {
    'analytics_storage': 'granted',
    'ad_storage': 'granted',
    'ad_user_data': 'granted',
    'ad_personalization': 'granted',
  });
}

/**
 * Load Google Tag Manager - PRIMARY ORCHESTRATOR
 * GTM should be loaded first and will handle GA4, pixels, etc. via its container.
 * Direct pixel loading below serves as fallback for when GTM tags aren't configured.
 */
function loadGTM(id: string) {
  if (!id) return;
  if (typeof window === 'undefined') return;
  
  // Check if GTM already loaded
  if ((window as any).google_tag_manager?.[id]) return;
  
  // Initialize dataLayer first
  initDataLayer();
  
  // Official Google Tag Manager snippet
  (window as any).dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
  document.head.appendChild(script);
}

/**
 * Load Meta Pixel (Facebook) - FALLBACK
 * This serves as fallback when GTM isn't configured to handle Meta Pixel.
 * Ideally, Meta Pixel should be loaded via GTM for centralized control.
 */
function loadMetaPixel(id: string) {
  if (!id) return;
  if (typeof window === 'undefined') return;
  if ((window as any).fbq) return;
  
  // Official Meta Pixel snippet (minified)
  (function(f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
    if (f.fbq) return;
    n = f.fbq = function() {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = true;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  
  (window as any).fbq('init', id);
}

/**
 * Load TikTok Pixel - FALLBACK
 */
function loadTikTok(id: string) {
  if (!id) return;
  if (typeof window === 'undefined') return;
  if ((window as any).ttq) return;
  
  // Official TikTok Pixel snippet
  const w = window as any;
  const d = document;
  const t = 'ttq';
  
  w.TiktokAnalyticsObject = t;
  const ttq = w[t] = w[t] || [];
  ttq.methods = ["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"];
  ttq.setAndDefer = function(obj: any, method: any) {
    obj[method] = function() {
      obj.push([method].concat(Array.prototype.slice.call(arguments, 0)));
    };
  };
  for (let i = 0; i < ttq.methods.length; i++) {
    ttq.setAndDefer(ttq, ttq.methods[i]);
  }
  ttq.instance = function(tokenId: any) {
    const e = ttq._i[tokenId] || [];
    for (let n = 0; n < ttq.methods.length; n++) {
      ttq.setAndDefer(e, ttq.methods[n]);
    }
    return e;
  };
  ttq.load = function(pixelId: string, options?: any) {
    const r = "https://analytics.tiktok.com/i18n/pixel/events.js";
    ttq._i = ttq._i || {};
    ttq._i[pixelId] = [];
    ttq._i[pixelId]._u = r;
    ttq._t = ttq._t || {};
    ttq._t[pixelId] = +new Date();
    ttq._o = ttq._o || {};
    ttq._o[pixelId] = options || {};
    const script = d.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src = r + "?sdkid=" + pixelId + "&lib=" + t;
    const firstScript = d.getElementsByTagName("script")[0];
    firstScript.parentNode?.insertBefore(script, firstScript);
  };
  
  ttq.load(id);
  ttq.page();
}

/**
 * Load Microsoft Clarity - Session Recording
 */
function loadClarity(id: string) {
  if (!id) return;
  if (typeof window === 'undefined') return;
  if ((window as any).clarity) return;
  
  // Official Microsoft Clarity snippet
  (function(c: any, l: any, a: any, r: any, i: any, t?: any, y?: any) {
    c[a] = c[a] || function() { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r);
    t.async = 1;
    t.src = "https://www.clarity.ms/tag/" + i;
    y = l.getElementsByTagName(r)[0];
    y.parentNode.insertBefore(t, y);
  })(window, document, "clarity", "script", id);
}

/**
 * Load Hotjar - Session Recording & Heatmaps
 */
function loadHotjar(id: string) {
  if (!id) return;
  if (typeof window === 'undefined') return;
  if ((window as any).hj) return;
  
  // Official Hotjar snippet
  (function(h: any, o: any, t: any, j: any, a?: any, r?: any) {
    h.hj = h.hj || function() { (h.hj.q = h.hj.q || []).push(arguments); };
    h._hjSettings = { hjid: parseInt(id), hjsv: 6 };
    a = o.getElementsByTagName('head')[0];
    r = o.createElement('script');
    r.async = 1;
    r.src = t + h._hjSettings.hjid + j + h._hjSettings.hjsv;
    a.appendChild(r);
  })(window, document, 'https://static.hotjar.com/c/hotjar-', '.js?sv=');
}

/**
 * Load Mixpanel - Product Analytics
 * Reduced session recording to 10% to improve performance
 */
function loadMixpanel(token: string) {
  if (!token) return;
  if (typeof window === 'undefined') return;
  if ((window as any).mixpanel?.__SV) return;
  
  // Official Mixpanel snippet
  (function(e: any, c: any) {
    if (!c.__SV) {
      let l: string[], h: number;
      (window as any).mixpanel = c;
      c._i = [];
      c.init = function(q: string, r?: any, f?: string) {
        function t(d: any, a: string) {
          const g = a.split(".");
          if (g.length === 2) { d = d[g[0]]; a = g[1]; }
          d[a] = function() { d.push([a].concat(Array.prototype.slice.call(arguments, 0))); };
        }
        let b = c;
        if (typeof f !== "undefined") { b = c[f] = []; } else { f = "mixpanel"; }
        b.people = b.people || [];
        b.toString = function(d: boolean) {
          let a = "mixpanel";
          if ("mixpanel" !== f) a += "." + f;
          if (!d) a += " (stub)";
          return a;
        };
        b.people.toString = function() { return b.toString(true) + ".people (stub)"; };
        l = "disable time_event track track_pageview track_links track_forms track_with_groups add_group set_group remove_group register register_once alias unregister identify name_tag set_config reset opt_in_tracking opt_out_tracking has_opted_in_tracking has_opted_out_tracking clear_opt_in_out_tracking start_batch_senders start_session_recording stop_session_recording people.set people.set_once people.unset people.increment people.append people.union people.track_charge people.clear_charges people.delete_user people.remove".split(" ");
        for (h = 0; h < l.length; h++) t(b, l[h]);
        const n = "set set_once union unset remove delete".split(" ");
        b.get_group = function() {
          function d(p: string) {
            a[p] = function() { b.push([g, [p].concat(Array.prototype.slice.call(arguments, 0))]); };
          }
          const a: any = {};
          const g = ["get_group"].concat(Array.prototype.slice.call(arguments, 0));
          for (let m = 0; m < n.length; m++) d(n[m]);
          return a;
        };
        c._i.push([q, r, f]);
      };
      c.__SV = 1.2;
      const k = e.createElement("script");
      k.type = "text/javascript";
      k.async = true;
      k.src = "https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js";
      const first = e.getElementsByTagName("script")[0];
      first.parentNode.insertBefore(k, first);
    }
  })(document, (window as any).mixpanel || []);

  (window as any).mixpanel.init(token, {
    autocapture: true,
    record_sessions_percent: 10, // Reduced from 100% for performance
  });
}

export default function AnalyticsLoader() {
  useEffect(() => {
    // 1. Initialize Consent Mode FIRST (before anything else)
    initConsentMode();
    
    // 2. Initialize dataLayer immediately for any early pushes
    initDataLayer();
    
    // 3. Capture UTMs on first load
    captureUtmFromUrl();

    const loadAnalytics = () => {
      const gtm = process.env.NEXT_PUBLIC_GTM_ID;
      const meta = process.env.NEXT_PUBLIC_META_PIXEL_ID;
      const tt = process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID;
      const clarity = process.env.NEXT_PUBLIC_CLARITY_ID;
      const hotjar = process.env.NEXT_PUBLIC_HOTJAR_ID;
      const mixpanel = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;
      
      // 4. Update consent to granted
      updateConsentGranted();
      
      // 5. Load GTM FIRST - it's the primary orchestrator
      // GTM should handle GA4 configuration through its container
      if (gtm) loadGTM(gtm);
      
      // 6. Load conversion pixels (essential for revenue tracking)
      // These are fallbacks - ideally configure these in GTM
      if (meta) loadMetaPixel(meta);
      if (tt) loadTikTok(tt);
      
      // 7. Load session recording tools (defer slightly for performance)
      // NOTE: Consider removing Hotjar to reduce performance overhead
      if (typeof requestIdleCallback !== 'undefined') {
        requestIdleCallback(() => {
          if (clarity) loadClarity(clarity);
          if (hotjar) loadHotjar(hotjar);
          if (mixpanel) loadMixpanel(mixpanel);
        }, { timeout: 2000 });
      } else {
        // Fallback for browsers without requestIdleCallback
        setTimeout(() => {
          if (clarity) loadClarity(clarity);
          if (hotjar) loadHotjar(hotjar);
          if (mixpanel) loadMixpanel(mixpanel);
        }, 1000);
      }
    };

    // If cookies already accepted, load immediately
    if (localStorage.getItem('cookies_accepted') === 'true') {
      loadAnalytics();
    }

    // Listen for consent acceptance
    window.addEventListener('cookies:accepted', loadAnalytics);
    return () => window.removeEventListener('cookies:accepted', loadAnalytics);
  }, []);

  return <CookieConsent />;
}
