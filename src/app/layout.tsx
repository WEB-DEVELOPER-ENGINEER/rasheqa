import type { Metadata, Viewport } from "next";
import { Cairo, Inter } from "next/font/google";
import ScrollHandler from "@/components/ScrollHandler";
import { HeaderThemeProvider } from "@/components/HeaderThemeProvider";
import { ErrorBoundary } from '@/components/ErrorBoundary';
import SkipLink from '@/components/SkipLink';
import LayoutClientComponents from "@/components/LayoutClientComponents";

import "./globals.css";

/**
 * FONT OPTIMIZATION STRATEGY:
 * 1. Use 'display: swap' to ensure text is visible immediately with fallback font
 * 2. Preload only critical font weights (400, 600, 700)
 * 3. Subset to only needed characters (arabic + latin)
 * 4. Removed 800 weight as it's not used in the codebase
 */
const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["400", "600", "700"],
  preload: true,
  fallback: ['Arial', 'sans-serif'],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700"],
  preload: true,
  fallback: ['Arial', 'sans-serif'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#19457A', // Match secondary-700 for brand consistency
};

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
        {/* 
          CRITICAL PERFORMANCE: Resource Hints
          Order matters! Preconnect before dns-prefetch
        */}

        {/* Preconnect to critical origins */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Preload critical LCP assets */}
        <link rel="preload" href="/logo.webp" as="image" type="image/webp" />

        {/* DNS prefetch for analytics (loaded later) */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />

        {/* 
          CRITICAL CSS INLINING
          Styles for the Hero section to ensure it renders correctly 
          even before the main CSS bundle (21KB) arrives.
          This significantly improves FCP and LCP.
        */}
        <style dangerouslySetInnerHTML={{
          __html: `
          :root {
            --secondary-800: #153966;
            --secondary-700: #19457A;
            --primary-700: #256F4C;
            --primary-500: #3DAF77;
          }
          body { background: #FCFCFD; margin: 0; padding: 0; overflow-x: hidden; }
          .hero-bg {
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, var(--secondary-800) 0%, var(--secondary-700) 35%, var(--primary-700) 100%);
            z-index: -1;
          }
          .hero-fade-in { opacity: 0; animation: hero-fade-slide 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) forwards; }
          @keyframes hero-fade-slide {
            from { opacity: 0; transform: translateY(1rem); }
            to { opacity: 1; transform: translateY(0); }
          }
          header { height: 80px; }
          @media (max-width: 1024px) { .lg\\:col-span-7 { width: 100%; } }
        `}} />
      </head>
      <body
        className={`${cairo.variable} ${inter.variable} antialiased bg-white text-gray-900`}
        style={{ fontFamily: "var(--font-cairo), var(--font-inter), Arial, sans-serif" }}
      >
        {/* Skip Link for Accessibility */}
        <SkipLink />

        {/* GTM noscript fallback */}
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
            {/* Client components that need ssr: false are in this wrapper */}
            <LayoutClientComponents />
            {children}
          </HeaderThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
