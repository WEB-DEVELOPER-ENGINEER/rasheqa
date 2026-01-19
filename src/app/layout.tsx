import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import dynamic from 'next/dynamic';
import ScrollHandler from "@/components/ScrollHandler";
import { HeaderThemeProvider } from "@/components/HeaderThemeProvider";
import { ErrorBoundary } from '@/components/ErrorBoundary';
import SkipLink from '@/components/SkipLink';

// Dynamic imports for non-critical layout components
const AnalyticsLoader = dynamic(() => import('@/components/AnalyticsLoader'));
const RouteTracker = dynamic(() => import('@/components/RouteTracker'));
const Toaster = dynamic(() => import('react-hot-toast').then(mod => mod.Toaster));

import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  preload: true,
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  preload: true,
});

export const metadata: Metadata = {
  title: "رشيقة | برامج غذائية احترافية بالعربي",
  description: "برامج غذائية احترافية بالعربي، محمية ومخصصة لك. حميات غذائية فعالة للتنحيف والصحة من خبراء التغذية.",
  keywords: ["حمية غذائية", "رجيم", "تنحيف", "كيتو", "صيام متقطع", "دايت صحي", "نظام غذائي"],
  authors: [{ name: "رشيقة" }],
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/logo.webp', type: 'image/webp', sizes: '512x512' },
    ],
    apple: [
      { url: '/logo.webp', sizes: '180x180', type: 'image/webp' },
    ],
  },
  openGraph: {
    title: "رشيقة | برامج غذائية احترافية بالعربي",
    description: "برامج غذائية احترافية بالعربي، محمية ومخصصة لك",
    siteName: "رشيقة",
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: '/logo.webp',
        width: 512,
        height: 512,
        alt: 'رشيقة - برامج تغذية رقمية',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "رشيقة | برامج غذائية احترافية بالعربي",
    description: "برامج غذائية احترافية بالعربي، محمية ومخصصة لك",
    images: ['/logo.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#286CAF" />

        {/* 
          Preconnect hints for external resources
          These establish early connections to reduce latency
        */}
        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.google-analytics.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />

        {/* 
          IMPORTANT: Analytics scripts are loaded via AnalyticsLoader component
          using Next.js <Script> with lazyOnload strategy.
          
          DO NOT add inline <script> tags here - they block rendering.
          
          All tracking (Google Ads, GA4, Meta Pixel, TikTok) should be 
          configured within the GTM container for:
          - Single script load (GTM)
          - Centralized management
          - Proper consent gating
          - Better cache performance
        */}
      </head>
      <body
        className={`${cairo.variable} ${inter.variable} antialiased bg-white text-gray-900`}
        style={{ fontFamily: "'Cairo', 'Inter', Arial, sans-serif" }}
      >
        {/* 
          Skip Link for Accessibility
          Allows keyboard users to skip navigation and go directly to main content
        */}
        <SkipLink />

        {/* 
          GTM noscript fallback
          Only shown when JavaScript is disabled
          Uses loading="lazy" equivalent behavior through noscript
        */}
        {process.env.NEXT_PUBLIC_GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GTM_ID}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
              title="Google Tag Manager (noscript)"
              aria-hidden="true"
            />
          </noscript>
        )}

        <ErrorBoundary>
          <HeaderThemeProvider>
            <ScrollHandler />
            {/* 
              AnalyticsLoader handles all tracking script initialization:
              - GTM (via Next.js Script with afterInteractive)
              - Consent Mode v2
              - Microsoft Clarity (deferred via requestIdleCallback)
              - Cookie consent UI
            */}
            <AnalyticsLoader />
            <RouteTracker />
            {children}
            <Toaster
              position="top-center"
              toastOptions={{
                duration: 4000,
                style: {
                  fontFamily: "'Cairo', sans-serif",
                  direction: 'rtl',
                },
                // Accessibility: ensure toasts are announced to screen readers
                ariaProps: {
                  role: 'status',
                  'aria-live': 'polite',
                },
              }}
            />
          </HeaderThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
