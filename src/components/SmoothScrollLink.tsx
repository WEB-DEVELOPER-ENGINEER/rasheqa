'use client';

import { useCallback, MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SmoothScrollLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

/**
 * A Link component that handles smooth scrolling for anchor links.
 * Fixes the issue where clicking anchor links at the top of the page
 * doesn't scroll to the target section on the first click.
 */
export default function SmoothScrollLink({ 
  href, 
  children, 
  className,
  onClick 
}: SmoothScrollLinkProps) {
  const pathname = usePathname();

  // Check if this is an anchor link
  const isAnchorLink = href.startsWith('#') || href.startsWith('/#');
  const hash = href.includes('#') ? href.split('#')[1] : '';
  const isHomepageAnchor = href.startsWith('/#');
  const isOnHomepage = pathname === '/';
  
  // Determine if we should handle this as a same-page scroll
  const isSamePageScroll = isAnchorLink && hash && (
    (isHomepageAnchor && isOnHomepage) || 
    (!isHomepageAnchor && href.startsWith('#'))
  );

  const scrollToElement = useCallback((targetHash: string) => {
    const targetElement = document.getElementById(targetHash);
    
    if (targetElement) {
      // Calculate the offset for fixed header
      const headerOffset = 100;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const currentScrollY = window.scrollY;
      const offsetPosition = currentScrollY + elementPosition - headerOffset;

      // Ensure we scroll to at least 1px if target is near the top
      const scrollTarget = Math.max(1, offsetPosition);

      // Use smooth scrolling
      window.scrollTo({
        top: scrollTarget,
        behavior: 'smooth'
      });

      // Update the URL hash
      window.history.pushState(null, '', `/#${targetHash}`);
      
      return true;
    }
    return false;
  }, []);

  const handleClick = useCallback((e: MouseEvent<HTMLAnchorElement>) => {
    if (!isSamePageScroll) {
      onClick?.();
      return;
    }

    // Prevent default and stop propagation to ensure we handle this
    e.preventDefault();
    e.stopPropagation();
    
    // Scroll to the element
    scrollToElement(hash);

    onClick?.();
  }, [isSamePageScroll, hash, onClick, scrollToElement]);

  // For same-page scrolls, use a regular anchor to avoid Next.js Link interference
  if (isSamePageScroll) {
    return (
      <a 
        href={href} 
        className={className}
        onClick={handleClick}
      >
        {children}
      </a>
    );
  }

  // For navigation to other pages, use Next.js Link
  return (
    <Link 
      href={href} 
      className={className}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
