'use client';

import { useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';

/**
 * NUCLEAR SCROLL HANDLER
 * 
 * This completely overrides all hash-based navigation behavior.
 * It disables CSS scroll-behavior and handles everything via JS.
 */
export default function ScrollHandler() {
  const pathname = usePathname();

  const scrollToElement = useCallback((elementId: string) => {
    const element = document.getElementById(elementId);
    if (!element) return false;

    const headerOffset = 100;
    const elementRect = element.getBoundingClientRect();
    const absoluteElementTop = elementRect.top + window.pageYOffset;
    const targetPosition = absoluteElementTop - headerOffset;

    // NUCLEAR: Force scroll by temporarily moving to a different position
    // This ensures the browser ALWAYS performs a scroll action
    const currentScroll = window.pageYOffset;
    
    // Step 1: Jump to a slightly different position instantly (forces state change)
    window.scrollTo({
      top: currentScroll + (currentScroll === 0 ? 1 : -1),
      behavior: 'auto'
    });

    // Step 2: Use requestAnimationFrame to ensure the first scroll is processed
    requestAnimationFrame(() => {
      // Step 3: Now do the actual smooth scroll
      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: 'smooth'
      });
    });

    return true;
  }, []);

  useEffect(() => {
    // NUCLEAR: Disable CSS smooth scrolling to take full control
    const originalScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';

    // Handle clicks on ANY element that might trigger hash navigation
    const handleClick = (e: MouseEvent) => {
      // Find the closest anchor element
      let target = e.target as HTMLElement | null;
      let anchor: HTMLAnchorElement | null = null;

      while (target && !anchor) {
        if (target.tagName === 'A') {
          anchor = target as HTMLAnchorElement;
        }
        target = target.parentElement;
      }

      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href) return;

      // Check if this is a hash link
      const isLocalHash = href.startsWith('#');
      const isHomeHash = href.startsWith('/#');

      if (!isLocalHash && !isHomeHash) return;

      // Extract hash
      const hashIndex = href.indexOf('#');
      const hash = href.substring(hashIndex + 1);
      if (!hash) return;

      // For /#hash, only intercept if we're on homepage
      if (isHomeHash && pathname !== '/') {
        // Need to navigate to home first, then scroll
        // Store the target in sessionStorage for after navigation
        sessionStorage.setItem('scrollTarget', hash);
        return; // Let normal navigation happen
      }

      // NUCLEAR: Stop everything
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      // Perform the scroll
      const scrolled = scrollToElement(hash);

      if (scrolled) {
        // Update URL
        const newUrl = `${pathname}#${hash}`;
        window.history.pushState({ scrollTarget: hash }, '', newUrl);
      }
    };

    // Handle popstate (back/forward buttons)
    const handlePopState = () => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        setTimeout(() => scrollToElement(hash), 50);
      }
    };

    // Handle initial load with hash
    const handleInitialHash = () => {
      // Check if we have a stored scroll target from navigation
      const storedTarget = sessionStorage.getItem('scrollTarget');
      if (storedTarget) {
        sessionStorage.removeItem('scrollTarget');
        setTimeout(() => scrollToElement(storedTarget), 100);
        return;
      }

      // Check URL hash
      const hash = window.location.hash.slice(1);
      if (hash) {
        setTimeout(() => scrollToElement(hash), 100);
      }
    };

    // NUCLEAR: Use capture phase AND add to window
    document.addEventListener('click', handleClick, { capture: true, passive: false });
    window.addEventListener('click', handleClick, { capture: true, passive: false });
    window.addEventListener('popstate', handlePopState);

    // Run initial hash handler
    handleInitialHash();

    // Cleanup
    return () => {
      document.documentElement.style.scrollBehavior = originalScrollBehavior;
      document.removeEventListener('click', handleClick, { capture: true });
      window.removeEventListener('click', handleClick, { capture: true });
      window.removeEventListener('popstate', handlePopState);
    };
  }, [pathname, scrollToElement]);

  return null;
}
