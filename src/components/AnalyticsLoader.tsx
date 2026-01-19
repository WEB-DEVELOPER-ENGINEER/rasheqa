"use client";
import { useEffect, useCallback } from 'react';
import Script from 'next/script';
import dynamic from 'next/dynamic';
import { captureUtmFromUrl } from '@/lib/utm';

// Lazy load CookieConsent - not needed for initial render
const CookieConsent = dynamic(() => import('./CookieConsent'), {
  ssr: false,
  loading: () => null, // No loading state needed
});

/**
 * AnalyticsLoader - Production-grade analytics initialization
 * 
 * ARCHITECTURE:
 * 1. GTM is the ONLY orchestrator - all pixels should be configured within GTM
 * 2. Consent Mode v2 is initialized BEFORE any scripts load
 * 3. Scripts use Next.js <Script> with proper loading strategies
 * 4. Session recording tools are deduplicated - only Clarity is used
 * 5. All scripts are loaded via afterInteractive or lazyOnload strategy
 * 
 * PERFORMANCE OPTIMIZATIONS:
 * - No render-blocking scripts in <head>
 * - Deferred loading via requestIdleCallback for non-essential tools
 * - Single source of truth (GTM) - no duplicate pixel loading
 * - Proper consent gating before any tracking
 */

// Environment variable IDs (configured in GTM container)
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID;

// Track initialization state to prevent duplicate loads
let isAnalyticsInitialized = false;
let isConsentInitialized = false;

/**
 * Initialize dataLayer before any scripts load.
 * This ensures GTM and all other tools have a dataLayer to push to.
 */
function initDataLayer(): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
}

/**
 * Helper to push gtag commands to dataLayer
 * Google's consent mode expects commands in a specific format
 */
function gtag(command: string, ...args: unknown[]): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push([command, ...args] as unknown as Record<string, unknown>);
}

/**
 * Initialize GTM Consent Mode v2 BEFORE GTM loads
 * This is critical for GDPR/CCPA compliance and Google Ads conversion modeling
 * 
 * IMPORTANT: This must run synchronously before GTM script loads
 */
function initConsentMode(): void {
  if (typeof window === 'undefined' || isConsentInitialized) return;

  initDataLayer();

  // Set default consent to denied for all storage types
  // This must happen BEFORE GTM loads
  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied',
    'ad_user_data': 'denied',
    'ad_personalization': 'denied',
    'functionality_storage': 'granted',
    'security_storage': 'granted',
    'wait_for_update': 500,
  });

  // Set region-specific defaults (stricter for GDPR/CCPA regions)
  gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied',
    'region': ['EG', 'EU', 'US-CA'],
  });

  isConsentInitialized = true;
}

/**
 * Update consent when user accepts cookies
 */
function updateConsentGranted(): void {
  if (typeof window === 'undefined') return;

  gtag('consent', 'update', {
    'analytics_storage': 'granted',
    'ad_storage': 'granted',
    'ad_user_data': 'granted',
    'ad_personalization': 'granted',
  });

  // Push consent update event for GTM triggers
  window.dataLayer?.push({
    event: 'consent_update',
    consent_granted: true,
  });
}

/**
 * Load Microsoft Clarity - Session Recording (preferred over Hotjar for performance)
 * Clarity is lightweight (~17KB) vs Hotjar (~100KB+)
 */
function loadClarity(id: string): void {
  if (!id || typeof window === 'undefined') return;

  // Check if already loaded
  if ((window as Window & { clarity?: unknown }).clarity) return;

  // Use requestIdleCallback for non-blocking load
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
      t.setAttribute('data-no-cookie', '1'); // Respect consent
      const y = l.getElementsByTagName(r)[0];
      y?.parentNode?.insertBefore(t, y);
    })(window, document, 'clarity', 'script', id);
  };

  if (typeof requestIdleCallback !== 'undefined') {
    requestIdleCallback(load, { timeout: 3000 });
  } else {
    setTimeout(load, 2000);
  }
}

/**
 * Initialize GTM by pushing the start event
 * The actual script is loaded via Next.js <Script> component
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
  /**
   * Handle analytics loading after consent
   */
  const loadAnalytics = useCallback(() => {
    if (isAnalyticsInitialized) return;
    isAnalyticsInitialized = true;

    // Update consent to granted
    updateConsentGranted();

    // Initialize GTM (script is loaded by Next.js <Script>)
    if (GTM_ID) {
      initGTM();
    }

    // Load Clarity for session recording (only one session recording tool)
    // Note: Meta Pixel, TikTok, Google Ads should all be configured in GTM
    if (CLARITY_ID) {
      loadClarity(CLARITY_ID);
    }
  }, []);

  useEffect(() => {
    // 1. Initialize Consent Mode FIRST (synchronously)
    initConsentMode();

    // 2. Initialize dataLayer immediately
    initDataLayer();

    // 3. Capture UTM parameters on first load
    captureUtmFromUrl();

    // 4. Check if cookies already accepted
    const cookiesAccepted = localStorage.getItem('cookies_accepted') === 'true';

    if (cookiesAccepted) {
      // Load immediately if already consented
      loadAnalytics();
    }

    // 5. Listen for consent acceptance
    const handleConsent = () => loadAnalytics();
    window.addEventListener('cookies:accepted', handleConsent);

    return () => {
      window.removeEventListener('cookies:accepted', handleConsent);
    };
  }, [loadAnalytics]);

  return (
    <>
      {/* 
        GTM Script - loaded via Next.js Script component
        Strategy: lazyOnload - loads after page is fully loaded and idle
        This gives priority to critical rendering resources
      */}
      {GTM_ID && (
        <Script
          id="gtm-script"
          strategy="lazyOnload"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        />
      )}

      {/* Cookie Consent Banner */}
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
