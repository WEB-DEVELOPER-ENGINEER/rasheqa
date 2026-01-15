'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';

/**
 * Hook for automatic SPA route change tracking.
 * Fires page view events on every client-side navigation.
 * Skips the first render to avoid duplicate tracking on initial page load.
 */
export function useRouteAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstRender = useRef(true);
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    const currentPath = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');
    
    // Skip if same path (prevents duplicate fires)
    if (previousPath.current === currentPath) {
      return;
    }
    
    // Skip first render - initial page load is handled by individual pages or GTM
    if (isFirstRender.current) {
      isFirstRender.current = false;
      previousPath.current = currentPath;
      return;
    }

    previousPath.current = currentPath;

    // Dynamic import to avoid SSR issues
    import('@/lib/analytics').then((mod) => {
      mod.default.pageView(document.title, {
        page_path: pathname,
        page_location: window.location.href,
        page_referrer: document.referrer,
      });
    }).catch(() => {
      // Silently fail if analytics not available
    });
  }, [pathname, searchParams]);
}

export default useRouteAnalytics;
