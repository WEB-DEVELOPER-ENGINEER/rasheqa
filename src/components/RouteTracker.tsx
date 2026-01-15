'use client';

import { Suspense } from 'react';
import { useRouteAnalytics } from '@/hooks/useRouteAnalytics';
import { useScrollDepth } from '@/hooks/useScrollDepth';

/**
 * Client component that handles automatic route change tracking for SPA navigation
 * and scroll depth tracking. Must be wrapped in Suspense due to useSearchParams.
 */
function RouteTrackerInner() {
  useRouteAnalytics();
  useScrollDepth();
  return null;
}

/**
 * RouteTracker component with Suspense boundary.
 * Include this in your root layout to enable automatic analytics tracking.
 */
export default function RouteTracker() {
  return (
    <Suspense fallback={null}>
      <RouteTrackerInner />
    </Suspense>
  );
}
