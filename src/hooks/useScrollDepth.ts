'use client';

import { useEffect, useRef } from 'react';

/**
 * Hook for tracking scroll depth milestones.
 * Fires events at 25%, 50%, 75%, and 100% scroll thresholds.
 * Each threshold only fires once per page load.
 */
export function useScrollDepth() {
  const firedThresholds = useRef<Set<number>>(new Set());
  const ticking = useRef(false);

  useEffect(() => {
    // Reset on mount (new page)
    firedThresholds.current = new Set();

    const handleScroll = () => {
      if (ticking.current) return;
      
      ticking.current = true;
      requestAnimationFrame(() => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Handle edge case where page is not scrollable
        if (scrollHeight <= 0) {
          ticking.current = false;
          return;
        }

        const scrollPercent = Math.round((window.scrollY / scrollHeight) * 100);
        const thresholds = [25, 50, 75, 100];

        thresholds.forEach((threshold) => {
          if (scrollPercent >= threshold && !firedThresholds.current.has(threshold)) {
            firedThresholds.current.add(threshold);
            
            // Fire to analytics helper (which pushes to dataLayer and logs internally)
            import('@/lib/analytics').then((mod) => {
              mod.default.scrollDepth(threshold);
            }).catch(() => {});
          }
        });

        ticking.current = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Check initial scroll position (for pages loaded mid-scroll)
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
}

export default useScrollDepth;
