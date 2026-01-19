'use client';

import { useCallback } from 'react';

/**
 * SkipLink - Accessibility component for keyboard navigation
 * 
 * Allows keyboard and screen reader users to skip repetitive navigation
 * and jump directly to main content. This is a WCAG 2.1 Level A requirement.
 * 
 * The link is visually hidden until focused, then becomes visible.
 * When clicked/activated, it moves focus to the main content area.
 */
export default function SkipLink() {
    const handleClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();

        // Find main content by ID or semantic element
        const mainContent = document.getElementById('main-content') ||
            document.querySelector('main');

        if (mainContent) {
            // Make main content focusable temporarily
            mainContent.setAttribute('tabindex', '-1');
            mainContent.focus();

            // Scroll into view
            mainContent.scrollIntoView({ behavior: 'smooth' });

            // Remove tabindex after focus (element doesn't need to be in tab order)
            setTimeout(() => {
                mainContent.removeAttribute('tabindex');
            }, 1000);
        }
    }, []);

    return (
        <a
            href="#main-content"
            onClick={handleClick}
            className="
        sr-only focus:not-sr-only
        focus:fixed focus:top-4 focus:left-1/2 focus:-translate-x-1/2
        focus:z-[9999] focus:px-6 focus:py-3
        focus:bg-primary-600 focus:text-white
        focus:rounded-xl focus:shadow-2xl
        focus:font-bold focus:text-base
        focus:outline-none focus:ring-4 focus:ring-primary-300
        transition-all duration-200
      "
        >
            تخطي إلى المحتوى الرئيسي
        </a>
    );
}
