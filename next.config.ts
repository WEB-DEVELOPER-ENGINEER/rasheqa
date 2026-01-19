import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable React Compiler for better performance
  reactCompiler: true,

  // Optimize images for mobile
  images: {
    // Use modern formats with AVIF priority (best compression)
    formats: ['image/avif', 'image/webp'],
    // Optimized device sizes for mobile-first approach
    deviceSizes: [320, 420, 640, 750, 828, 1080, 1200, 1920],
    // Smaller image sizes for icons, thumbnails
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    // Long cache TTL for immutable assets
    minimumCacheTTL: 60 * 60 * 24 * 365, // 1 year
    // Enable quality optimization
    qualities: [75, 85, 95],
  },

  // Experimental features for performance
  experimental: {
    // Enable optimized package imports for smaller bundles
    optimizePackageImports: [
      'lucide-react',
      'framer-motion',
      '@radix-ui/react-accordion',
      '@radix-ui/react-dialog',
      '@radix-ui/react-navigation-menu',
      '@radix-ui/react-scroll-area',
      '@radix-ui/react-tabs',
      '@radix-ui/react-tooltip',
      'date-fns',
    ],
  },

  // Turbopack configuration (Next.js 16+ default)
  turbopack: {
    // Empty config to acknowledge Turbopack usage
    // Turbopack handles optimization automatically
  },

  // Compiler options
  compiler: {
    // Remove console.log in production (except errors/warnings)
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn'],
    } : false,
  },

  // Optimized headers for caching and performance
  async headers() {
    return [
      // Static assets - immutable, 1 year cache
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico|woff|woff2)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          // Prevent MIME type sniffing
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
      // Next.js static bundles - immutable
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // API routes - no cache by default
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, must-revalidate',
          },
        ],
      },
      // HTML pages - short cache with revalidation for dynamic content
      {
        source: '/:path*',
        has: [
          {
            type: 'header',
            key: 'accept',
            value: '(.*text/html.*)',
          },
        ],
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, s-maxage=300, stale-while-revalidate=600',
          },
          // Security headers
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },

  // Optimize output for smaller bundle sizes
  output: 'standalone',

  // Enable source maps only in development
  productionBrowserSourceMaps: false,
};

export default nextConfig;
