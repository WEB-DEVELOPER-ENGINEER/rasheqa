'use client';

import { useEffect, useCallback, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * OPTIMIZED SCROLL HANDLER
 * 
 * PERFORMANCE IMPROVEMENTS:
 * 1. Defers event listener registration to after hydration via requestIdleCallback
 * 2. Uses passive listeners where possible for scroll performance
 * 3. Minimizes re-renders by using refs for internal state
 * 4. Cleans up properly to prevent memory leaks
 */
export default function ScrollHandler() {
  const pathname = usePathname();
  const isInitializedRef = useRef(false);
  const cleanupFunctionsRef = useRef<(() => void)[]>([]);

  const scrollToElement = useCallback((elementId: string) => {
    const element = document.getElementById(elementId);
    if (!element) return false;

    const headerOffset = 100;
    const elementRect = element.getBoundingClientRect();
    const absoluteElementTop = elementRect.top + window.pageYOffset;
    const targetPosition = absoluteElementTop - headerOffset;

    // Force scroll by temporarily moving to a different position
    const currentScroll = window.pageYOffset;

    // Skip the intermediate scroll if we're already close to target
    const distance = Math.abs(currentScroll - targetPosition);
    if (distance < 5) return true;

    window.scrollTo({
      top: currentScroll + (currentScroll === 0 ? 1 : -1),
      behavior: 'auto'
    });

    requestAnimationFrame(() => {
      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: 'smooth'
      });
    });

    return true;
  }, []);

  useEffect(() => {
    // Skip if already initialized
    if (isInitializedRef.current) return;
    isInitializedRef.current = true;

    // Disable CSS smooth scrolling to take full control
    const originalScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';

    // Handle clicks on anchor elements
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

      const isLocalHash = href.startsWith('#');
      const isHomeHash = href.startsWith('/#');

      if (!isLocalHash && !isHomeHash) return;

      const hashIndex = href.indexOf('#');
      const hash = href.substring(hashIndex + 1);
      if (!hash) return;

      // For /#hash, only intercept if we're on homepage
      if (isHomeHash && pathname !== '/') {
        sessionStorage.setItem('scrollTarget', hash);
        return; // Let normal navigation happen
      }

      e.preventDefault();
      e.stopPropagation();

      const scrolled = scrollToElement(hash);

      if (scrolled) {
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
      const storedTarget = sessionStorage.getItem('scrollTarget');
      if (storedTarget) {
        sessionStorage.removeItem('scrollTarget');
        setTimeout(() => scrollToElement(storedTarget), 100);
        return;
      }

      const hash = window.location.hash.slice(1);
      if (hash) {
        setTimeout(() => scrollToElement(hash), 100);
      }
    };

    // DEFERRED INITIALIZATION
    // Register event listeners after critical rendering is complete
    const registerListeners = () => {
      // Use capture phase for immediate interception
      document.addEventListener('click', handleClick, { capture: true });
      window.addEventListener('popstate', handlePopState);

      cleanupFunctionsRef.current.push(() => {
        document.removeEventListener('click', handleClick, { capture: true });
        window.removeEventListener('popstate', handlePopState);
      });

      // Handle initial hash after listeners are registered
      handleInitialHash();
    };

    // Defer to avoid blocking initial render
    if (typeof requestIdleCallback !== 'undefined') {
      const idleId = requestIdleCallback(registerListeners, { timeout: 1000 });
      cleanupFunctionsRef.current.push(() => cancelIdleCallback(idleId));
    } else {
      // Fallback: use setTimeout with minimal delay
      const timerId = setTimeout(registerListeners, 100);
      cleanupFunctionsRef.current.push(() => clearTimeout(timerId));
    }

    // Cleanup
    return () => {
      document.documentElement.style.scrollBehavior = originalScrollBehavior;
      cleanupFunctionsRef.current.forEach(cleanup => cleanup());
      cleanupFunctionsRef.current = [];
      isInitializedRef.current = false;
    };
  }, [pathname, scrollToElement]);

  return null;
}
