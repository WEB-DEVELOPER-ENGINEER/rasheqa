import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import ScrollHandler from "@/components/ScrollHandler";
import { HeaderThemeProvider } from "@/components/HeaderThemeProvider";
import "./globals.css";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "رشيقة | برامج غذائية احترافية بالعربي",
  description: "برامج غذائية احترافية بالعربي، محمية ومخصصة لك. حميات غذائية فعالة للتنحيف والصحة من خبراء التغذية.",
  keywords: ["حمية غذائية", "رجيم", "تنحيف", "كيتو", "صيام متقطع", "دايت صحي", "نظام غذائي"],
  authors: [{ name: "رشيقة" }],
  openGraph: {
    title: "رشيقة | برامج غذائية احترافية بالعربي",
    description: "برامج غذائية احترافية بالعربي، محمية ومخصصة لك",
    siteName: "رشيقة",
    locale: "ar_EG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "رشيقة | برامج غذائية احترافية بالعربي",
    description: "برامج غذائية احترافية بالعربي، محمية ومخصصة لك",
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
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#286CAF" />
      </head>
      <body
        className={`${cairo.variable} ${inter.variable} antialiased bg-white text-gray-900`}
        style={{ fontFamily: "'Cairo', 'Inter', Arial, sans-serif" }}
      >
        <HeaderThemeProvider>
          <ScrollHandler />
          {children}
          <Toaster 
            position="top-center"
            toastOptions={{
              duration: 4000,
              style: {
                fontFamily: "'Cairo', sans-serif",
                direction: 'rtl',
              },
            }}
          />
        </HeaderThemeProvider>
      </body>
    </html>
  );
}
