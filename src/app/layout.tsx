import type { Metadata, Viewport } from "next";
import { Cairo, Inter } from "next/font/google";
import ScrollHandler from "@/components/ScrollHandler";
import { HeaderThemeProvider } from "@/components/HeaderThemeProvider";
import { ErrorBoundary } from '@/components/ErrorBoundary';
import SkipLink from '@/components/SkipLink';
import LayoutClientComponents from "@/components/LayoutClientComponents";

import "./globals.css";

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
  themeColor: '#19457A',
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* DNS prefetch for analytics */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
      </head>
      <body
        className={`${cairo.variable} ${inter.variable} antialiased bg-white text-gray-900`}
        style={{ fontFamily: "var(--font-cairo), var(--font-inter), Arial, sans-serif" }}
      >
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
            <LayoutClientComponents />
            {children}
          </HeaderThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
