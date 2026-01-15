'use client';

import { useEffect } from 'react';
import analytics from '@/lib/analytics';

interface TrackPageViewProps {
  pageName: string;
  pageType?: string;
  additionalData?: Record<string, unknown>;
}

/**
 * Client component for tracking page views on Server Components.
 * Use this on pages that are Server Components and need page view tracking.
 */
export default function TrackPageView({ 
  pageName, 
  pageType = 'page',
  additionalData = {} 
}: TrackPageViewProps) {
  useEffect(() => {
    analytics.pageView(pageName, {
      page_type: pageType,
      ...additionalData,
    });
  }, [pageName, pageType, additionalData]);

  return null;
}
