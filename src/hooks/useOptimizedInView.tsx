'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Optimized useInView hook that doesn't cause forced reflow
 * 
 * PERFORMANCE: 
 * 1. Defaults to true if IntersectionObserver is not supported
 * 2. Uses IntersectionObserver to avoid layout thrashing
 * 3. Does not hide content initially (handled by components)
 */
export function useOptimizedInView(
    options: {
        threshold?: number;
        once?: boolean;
        rootMargin?: string;
    } = {}
) {
    const { threshold = 0.1, once = true, rootMargin = '0px' } = options;
    const ref = useRef<HTMLElement>(null);

    // Default to true on server or if IntersectionObserver is missing
    // This ensures content is visible even if JS fails
    const [isInView, setIsInView] = useState(true);
    const hasTriggered = useRef(false);

    useEffect(() => {
        // If IntersectionObserver is not supported, stay true
        if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
            return;
        }

        const element = ref.current;
        if (!element) return;

        // Reset to false only if we have observer support, to allow for entry animation
        // But we do this in useEffect so the initial render is always visible
        setIsInView(false);

        const observer = new IntersectionObserver(
            (entries) => {
                const [entry] = entries;
                if (entry.isIntersecting) {
                    setIsInView(true);
                    hasTriggered.current = true;

                    if (once) {
                        observer.disconnect();
                    }
                } else if (!once) {
                    setIsInView(false);
                }
            },
            {
                threshold,
                rootMargin,
            }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [threshold, once, rootMargin]);

    return { ref, isInView };
}
