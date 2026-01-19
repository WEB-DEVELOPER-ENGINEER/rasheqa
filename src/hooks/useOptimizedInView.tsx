'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Optimized useInView hook that doesn't cause forced reflow
 * 
 * Uses IntersectionObserver instead of getBoundingClientRect
 * to avoid layout thrashing during scroll events.
 * 
 * PERFORMANCE: This hook is designed to avoid forced reflows by:
 * 1. Using IntersectionObserver (no layout queries)
 * 2. Not re-reading properties after state changes
 * 3. Using passive observation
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
    const [isInView, setIsInView] = useState(false);
    const hasTriggered = useRef(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        // If already triggered and once is true, don't set up observer
        if (once && hasTriggered.current) return;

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

/**
 * Simple fade-in animation component that uses CSS instead of framer-motion
 * Avoids forced reflows by not querying DOM properties
 */
export function FadeInSection({
    children,
    className = '',
    delay = 0,
}: {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}) {
    const { ref, isInView } = useOptimizedInView({ once: true, threshold: 0.1 });

    return (
        <div
            ref={ref as React.RefObject<HTMLDivElement>}
            className={`transition-all duration-500 ${className}`}
            style={{
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: `${delay}ms`,
            }}
        >
            {children}
        </div>
    );
}
