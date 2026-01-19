'use client';

import { useState, useEffect, useCallback, useMemo, memo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { LazyMotion, domAnimation, m, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import {
  Menu,
  X,
  ChevronDown,
  Download,
  BookOpen,
  Utensils,
  Salad,
  Heart,
  Sparkles,
  Phone,
  ArrowLeft,
  Apple,
  Scale,
  Leaf,
  Activity,
  Target,
  Flame,
  Coffee,
  Dumbbell,
  type LucideIcon
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/button';
import { useHeaderTheme } from '@/components/HeaderThemeProvider';

// Dynamic imports for sub-components - loaded on interaction
const MobileMenu = dynamic(() => import('./MobileMenu'), {
  ssr: false,
  loading: () => null, // No visual loading state to avoid CLS
});
const SectionsDropdown = dynamic(() => import('./SectionsDropdown'), {
  ssr: false,
  loading: () => null,
});

// Map icon names to Lucide components - memoized outside component
const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  BookOpen,
  Utensils,
  Salad,
  Heart,
  Apple,
  Scale,
  Leaf,
  Activity,
  Target,
  Flame,
  Coffee,
  Dumbbell,
};

interface Section {
  id: string;
  slug: string;
  nameAr: string;
  iconName: string | null;
}

const navigation = {
  main: [
    { name: 'الرئيسية', href: '/' },
    { name: 'البرامج', href: '/#programs' },
    { name: 'المميزات', href: '/#features' },
    { name: 'كيف يعمل', href: '/#how-it-works' },
    { name: 'الأسئلة الشائعة', href: '/#faq' },
  ],
};

// Memoized NavLink component to prevent unnecessary re-renders
const NavLink = memo(function NavLink({
  item,
  useLightText,
  handleNavClick
}: {
  item: { name: string; href: string };
  useLightText: boolean;
  handleNavClick: (href: string) => void;
}) {
  const isHashLink = item.href.includes('#');

  if (isHashLink) {
    return (
      <button
        onClick={() => handleNavClick(item.href)}
        className={cn(
          "px-4 py-2 rounded-xl font-medium transition-colors duration-200 cursor-pointer",
          !useLightText
            ? "text-gray-700 hover:text-primary-600 hover:bg-primary-50"
            : "text-white/90 hover:text-white hover:bg-white/10"
        )}
      >
        {item.name}
      </button>
    );
  }

  return (
    <Link
      href={item.href}
      className={cn(
        "px-4 py-2 rounded-xl font-medium transition-colors duration-200",
        !useLightText
          ? "text-gray-700 hover:text-primary-600 hover:bg-primary-50"
          : "text-white/90 hover:text-white hover:bg-white/10"
      )}
    >
      {item.name}
    </Link>
  );
});

// Memoized TopBar to prevent re-renders
const TopBar = memo(function TopBar({ isScrolled, isHomepage }: { isScrolled: boolean; isHomepage: boolean }) {
  if (isScrolled || !isHomepage) return null;

  return (
    <m.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      className="bg-secondary-700 text-white/90 text-sm overflow-hidden hidden md:block"
    >
      <div className="container-clinical py-2 flex items-center justify-between">
        <div className="flex items-center gap-6" />
        <div className="flex items-center gap-2">
          <Phone className="w-3.5 h-3.5" />
          <span>الدعم: info@rasheqa.shop</span>
        </div>
      </div>
    </m.div>
  );
});

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [sections, setSections] = useState<Section[]>([]);
  const [sectionsLoaded, setSectionsLoaded] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { theme: headerTheme } = useHeaderTheme();

  // Check if we're on the homepage (which has a dark hero)
  const isHomepage = pathname === '/';

  // Check if we have a custom theme from section pages
  const hasCustomTheme = headerTheme.hasHeroBlend && headerTheme.gradientFrom;

  // Determine text color based on context - memoized
  const useLightText = useMemo((): boolean => {
    return !isScrolled && (isHomepage || Boolean(hasCustomTheme && headerTheme.useLightText));
  }, [isScrolled, isHomepage, hasCustomTheme, headerTheme.useLightText]);

  // Build dynamic header background style - memoized
  const headerBackground = useMemo(() => {
    if (isScrolled) {
      return {
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
      };
    }

    if (hasCustomTheme && headerTheme.gradientFrom && headerTheme.gradientTo) {
      return {
        background: `linear-gradient(135deg, ${headerTheme.gradientFrom}, ${headerTheme.gradientTo})`,
      };
    }

    return {
      background: 'transparent',
    };
  }, [isScrolled, hasCustomTheme, headerTheme.gradientFrom, headerTheme.gradientTo]);

  // Direct scroll function - memoized
  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const headerOffset = 100;
    const elementRect = element.getBoundingClientRect();
    const absoluteTop = elementRect.top + window.pageYOffset;
    const targetPosition = absoluteTop - headerOffset;

    const currentPos = window.pageYOffset;
    window.scrollTo({ top: currentPos === 0 ? 1 : currentPos - 1, behavior: 'auto' });

    requestAnimationFrame(() => {
      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: 'smooth'
      });
    });

    window.history.pushState(null, '', `/#${sectionId}`);
  }, []);

  // Handle navigation - memoized
  const handleNavClick = useCallback((href: string) => {
    setIsMobileMenuOpen(false);

    if (href.startsWith('/#')) {
      const sectionId = href.substring(2);

      if (pathname === '/') {
        scrollToSection(sectionId);
      } else {
        sessionStorage.setItem('scrollTarget', sectionId);
        router.push('/');
      }
    } else if (href.startsWith('#')) {
      const sectionId = href.substring(1);
      scrollToSection(sectionId);
    }
  }, [pathname, router, scrollToSection]);

  // Scroll detection with RAF throttle - passive for performance
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch sections from API - DEFERRED for performance
  // Uses requestIdleCallback to avoid blocking main thread during initial render
  useEffect(() => {
    const fetchSections = async () => {
      try {
        const response = await fetch('/api/sections?products=false');
        if (response.ok) {
          const data = await response.json();
          setSections(Array.isArray(data) ? data : []);
          setSectionsLoaded(true);
        }
      } catch (error) {
        console.error('Failed to fetch sections:', error);
        setSectionsLoaded(true); // Mark as loaded even on error to prevent retries
      }
    };

    // Defer API call to after critical rendering is complete
    if (typeof requestIdleCallback !== 'undefined') {
      requestIdleCallback(() => fetchSections(), { timeout: 3000 });
    } else {
      // Fallback for browsers without requestIdleCallback
      const timerId = setTimeout(fetchSections, 1000);
      return () => clearTimeout(timerId);
    }
  }, []);

  // Handle body scroll lock when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Helper to get icon component - stable reference
  const getIcon = useCallback((iconName: string | null): LucideIcon => {
    if (iconName && iconMap[iconName]) {
      return iconMap[iconName];
    }
    return Sparkles;
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <header
        role="banner"
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-shadow duration-300',
          isScrolled && 'shadow-lg shadow-gray-900/5'
        )}
        style={headerBackground}
      >
        {/* Optional: Top bar for additional trust/contact info */}
        <AnimatePresence>
          <TopBar isScrolled={isScrolled} isHomepage={isHomepage} />
        </AnimatePresence>

        <div className="container-clinical">
          <nav role="navigation" aria-label="التنقل الرئيسي" className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className={cn(
                "relative w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 overflow-hidden",
                !useLightText
                  ? "bg-white shadow-lg shadow-primary-500/20"
                  : "bg-white/20 backdrop-blur-sm"
              )}>
                <Image
                  src="/logo.webp"
                  alt="رشيقة - شعار العلامة التجارية"
                  width={44}
                  height={44}
                  className="object-contain p-1"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className={cn(
                  "text-2xl font-bold transition-colors duration-200",
                  !useLightText ? "text-gray-900" : "text-white"
                )}>
                  رشيقة
                </span>
                <span className={cn(
                  "text-xs font-medium transition-colors duration-200 -mt-1",
                  !useLightText ? "text-gray-500" : "text-white/70"
                )}>
                  برامج تغذية رقمية
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigation.main.map((item) => (
                <NavLink
                  key={item.name}
                  item={item}
                  useLightText={useLightText}
                  handleNavClick={handleNavClick}
                />
              ))}

              {/* Products Dropdown */}
              <div className="relative">
                <button
                  id="sections-menu-button"
                  aria-expanded={isProductsOpen}
                  aria-controls="sections-menu"
                  aria-haspopup="true"
                  onMouseEnter={() => setIsProductsOpen(true)}
                  onMouseLeave={() => setIsProductsOpen(false)}
                  onFocus={() => setIsProductsOpen(true)}
                  onBlur={(e) => {
                    if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
                      setIsProductsOpen(false);
                    }
                  }}
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-2 rounded-xl font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
                    !useLightText
                      ? "text-gray-700 hover:text-primary-600 hover:bg-primary-50"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  )}
                >
                  الأقسام
                  <ChevronDown className={cn(
                    "w-4 h-4 transition-transform duration-200",
                    isProductsOpen && "rotate-180"
                  )} aria-hidden="true" />
                </button>

                <AnimatePresence>
                  {isProductsOpen && (
                    <SectionsDropdown
                      isOpen={isProductsOpen}
                      sections={sections}
                      handleNavClick={handleNavClick}
                      setIsProductsOpen={setIsProductsOpen}
                      getIcon={getIcon}
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={() => handleNavClick('/#programs')}
                className={cn(
                  "font-medium rounded-xl transition-colors duration-200 cursor-pointer",
                  !useLightText
                    ? "text-gray-700 hover:text-primary-600 hover:bg-primary-50"
                    : "text-white hover:text-white hover:bg-white/20"
                )}
              >
                جميع البرامج
              </Button>
              <Button
                onClick={() => handleNavClick('/#programs')}
                className={cn(
                  "rounded-xl font-semibold shadow-lg transition-all duration-200 flex items-center gap-2 cursor-pointer",
                  !useLightText
                    ? "bg-primary-500 hover:bg-primary-600 shadow-primary-500/20"
                    : "bg-white text-secondary-700 hover:bg-white/90 shadow-white/20"
                )}
              >
                <Download className="w-4 h-4" />
                <span>ابدأ الآن</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "lg:hidden p-2.5 rounded-xl transition-colors duration-200",
                !useLightText
                  ? "text-gray-700 hover:bg-gray-100"
                  : "text-white hover:bg-white/20"
              )}
              aria-label={isMobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </nav>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <MobileMenu
              isOpen={isMobileMenuOpen}
              navigation={navigation}
              sections={sections}
              handleNavClick={handleNavClick}
              setIsMobileMenuOpen={setIsMobileMenuOpen}
              getIcon={getIcon}
            />
          )}
        </AnimatePresence>
      </header>

      {/* Spacer for fixed header - only needed when there's a top bar */}
      <div className="h-0" />
    </LazyMotion>
  );
}
