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
 * PERFORMANCE OPTIMIZATIONS:
 * 1. All analytics deferred until after LCP via requestIdleCallback
 * 2. No synchronous script execution
 * 3. GTM loaded with lazyOnload strategy (after page is interactive)
 * 4. Clarity loaded only after idle with 5 second timeout
 * 5. No blocking consent checks during initial render
 */

// Environment variable IDs
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

// Track initialization to prevent duplicate loads
const initState = {
  dataLayer: false,
  consent: false,
  analytics: false,
};

/**
 * Initialize dataLayer before any scripts load
 */
function initDataLayer(): void {
  if (typeof window === 'undefined' || initState.dataLayer) return;
  window.dataLayer = window.dataLayer || [];
  initState.dataLayer = true;
}

/**
 * Push gtag commands to dataLayer
 */
function gtag(command: string, ...args: unknown[]): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push([command, ...args] as unknown as Record<string, unknown>);
}

/**
 * Initialize Consent Mode v2 defaults
 * MUST run before GTM loads
 */
function initConsentMode(): void {
  if (typeof window === 'undefined' || initState.consent) return;

  initDataLayer();

  // Default consent to denied
  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied',
    'ad_user_data': 'denied',
    'ad_personalization': 'denied',
    'functionality_storage': 'granted',
    'security_storage': 'granted',
    'wait_for_update': 500,
  });

  // Region-specific defaults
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

  window.dataLayer?.push({
    event: 'consent_update',
    consent_granted: true,
  });
}

/**
 * Load Microsoft Clarity with maximum deferral
 * Clarity is ~17KB - much lighter than Hotjar
 */
function loadClarity(id: string): void {
  if (!id || typeof window === 'undefined') return;
  if ((window as Window & { clarity?: unknown }).clarity) return;

  // Maximum deferral - wait for idle with long timeout
  const load = () => {
    ((c: Window, l: Document, a: string, r: string, i: string) => {
      const w = c as Window & { [key: string]: unknown };
      w[a] = w[a] || function (...args: unknown[]) {
        (w[a] as { q?: unknown[] }).q = (w[a] as { q?: unknown[] }).q || [];
        (w[a] as { q: unknown[] }).q.push(args);
      };
      const t = l.createElement(r) as HTMLScriptElement;
      t.async = true;
      t.src = `https://www.clarity.ms/tag/${i}`;
      t.setAttribute('data-no-cookie', '1');
      const y = l.getElementsByTagName(r)[0];
      y?.parentNode?.insertBefore(t, y);
    })(window, document, 'clarity', 'script', id);
  };

  // Use requestIdleCallback with 5 second timeout for maximum deferral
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

  window.dataLayer.push({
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

    if (GTM_ID) {
      initGTM();
    }

    if (CLARITY_ID) {
      loadClarity(CLARITY_ID);
    }
  }, []);

  useEffect(() => {
    if (isInitializedRef.current) return;
    isInitializedRef.current = true;

    // Defer all initialization to avoid blocking main thread
    const initialize = () => {
      // 1. Initialize Consent Mode
      initConsentMode();

      // 2. Initialize dataLayer
      initDataLayer();

      // 3. Capture UTM parameters
      captureUtmFromUrl();

      // 4. Check for existing consent
      const cookiesAccepted = localStorage.getItem('cookies_accepted') === 'true';

      if (cookiesAccepted) {
        loadAnalytics();
      }

      // 5. Listen for consent acceptance
      const handleConsent = () => loadAnalytics();
      window.addEventListener('cookies:accepted', handleConsent);

      return () => {
        window.removeEventListener('cookies:accepted', handleConsent);
      };
    };

    // Use requestIdleCallback to defer initialization
    if (typeof requestIdleCallback !== 'undefined') {
      const idleId = requestIdleCallback(() => {
        initialize();
      }, { timeout: 2000 });

      return () => cancelIdleCallback(idleId);
    } else {
      // Fallback with setTimeout
      const timerId = setTimeout(initialize, 500);
      return () => clearTimeout(timerId);
    }
  }, [loadAnalytics]);

  return (
    <>
      {/* 
        GTM Script - loaded via Next.js Script component
        Strategy: lazyOnload - loads after page is fully loaded and idle
      */}
      {GTM_ID && (
        <Script
          id="gtm-script"
          strategy="lazyOnload"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        />
      )}

      {/* Cookie Consent Banner - dynamically imported */}
      <CookieConsent />
    </>
  );
}

// Type augmentation for window
declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    clarity?: unknown;
  }
}
