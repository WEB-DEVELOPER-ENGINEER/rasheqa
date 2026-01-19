'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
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

// Map icon names to Lucide components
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

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [sections, setSections] = useState<Section[]>([]);
  const pathname = usePathname();
  const router = useRouter();
  const { theme: headerTheme } = useHeaderTheme();

  // Check if we're on the homepage (which has a dark hero)
  const isHomepage = pathname === '/';

  // Check if we have a custom theme from section pages
  const hasCustomTheme = headerTheme.hasHeroBlend && headerTheme.gradientFrom;

  // Determine text color based on context:
  // - When scrolled: always use dark text (white background)
  // - When not scrolled on homepage: use light text (dark hero)
  // - When not scrolled on section page with custom theme: use theme's text color
  // - When not scrolled on other pages: use dark text (light background)
  const useLightText = !isScrolled && (isHomepage || (hasCustomTheme && headerTheme.useLightText));

  // Build dynamic header background style
  const getHeaderBackground = () => {
    if (isScrolled) {
      // Always white when scrolled
      return {
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
      };
    }

    if (hasCustomTheme && headerTheme.gradientFrom && headerTheme.gradientTo) {
      // Use section's gradient colors
      return {
        background: `linear-gradient(135deg, ${headerTheme.gradientFrom}, ${headerTheme.gradientTo})`,
      };
    }

    // Transparent for homepage or other pages
    return {
      background: 'transparent',
    };
  };

  // NUCLEAR: Direct scroll function that bypasses all browser behavior
  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const headerOffset = 100;
    const elementRect = element.getBoundingClientRect();
    const absoluteTop = elementRect.top + window.pageYOffset;
    const targetPosition = absoluteTop - headerOffset;

    // Force scroll by first moving to a different position
    const currentPos = window.pageYOffset;
    window.scrollTo({ top: currentPos === 0 ? 1 : currentPos - 1, behavior: 'auto' });

    // Use RAF to ensure first scroll is processed
    requestAnimationFrame(() => {
      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: 'smooth'
      });
    });

    // Update URL
    window.history.pushState(null, '', `/#${sectionId}`);
  }, []);

  // NUCLEAR: Handle navigation that might need to go to homepage first
  const handleNavClick = useCallback((href: string) => {
    // Close mobile menu if open
    setIsMobileMenuOpen(false);

    // Check if it's a hash link
    if (href.startsWith('/#')) {
      const sectionId = href.substring(2);

      if (pathname === '/') {
        // Already on homepage, just scroll
        scrollToSection(sectionId);
      } else {
        // Need to navigate to homepage first, then scroll
        sessionStorage.setItem('scrollTarget', sectionId);
        router.push('/');
      }
    } else if (href.startsWith('#')) {
      const sectionId = href.substring(1);
      scrollToSection(sectionId);
    }
    // For other links, let them be handled normally
  }, [pathname, router, scrollToSection]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch sections from API
  useEffect(() => {
    const fetchSections = async () => {
      try {
        const response = await fetch('/api/sections?products=false');
        if (response.ok) {
          const data = await response.json();
          // API returns array directly, not { sections: [...] }
          setSections(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error('Failed to fetch sections:', error);
      }
    };
    fetchSections();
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

  // Helper to get icon component
  const getIcon = (iconName: string | null): LucideIcon => {
    if (iconName && iconMap[iconName]) {
      return iconMap[iconName];
    }
    return Sparkles; // Default icon
  };

  return (
    <>
      <header
        role="banner"
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled && 'shadow-lg shadow-gray-900/5'
        )}
        style={getHeaderBackground()}
      >
        {/* Optional: Top bar for additional trust/contact info */}
        <AnimatePresence>
          {!isScrolled && isHomepage && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-secondary-700 text-white/90 text-sm overflow-hidden hidden md:block"
            >
              <div className="container-clinical py-2 flex items-center justify-between">
                <div className="flex items-center gap-6">
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5" />
                  <span>الدعم: info@rasheqa.shop</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="container-clinical">
          <nav role="navigation" aria-label="التنقل الرئيسي" className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className={cn(
                "relative w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105 overflow-hidden",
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
                  "text-2xl font-bold transition-colors duration-300",
                  !useLightText ? "text-gray-900" : "text-white"
                )}>
                  رشيقة
                </span>
                <span className={cn(
                  "text-xs font-medium transition-colors duration-300 -mt-1",
                  !useLightText ? "text-gray-500" : "text-white/70"
                )}>
                  برامج تغذية رقمية
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigation.main.map((item) => {
                const isHashLink = item.href.includes('#');

                if (isHashLink) {
                  return (
                    <button
                      key={item.name}
                      onClick={() => handleNavClick(item.href)}
                      className={cn(
                        "px-4 py-2 rounded-xl font-medium transition-all duration-300 cursor-pointer",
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
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "px-4 py-2 rounded-xl font-medium transition-all duration-300",
                      !useLightText
                        ? "text-gray-700 hover:text-primary-600 hover:bg-primary-50"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    )}
                  >
                    {item.name}
                  </Link>
                );
              })}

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
                    // Keep menu open if focus moves within the menu
                    if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
                      setIsProductsOpen(false);
                    }
                  }}
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-2 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
                    !useLightText
                      ? "text-gray-700 hover:text-primary-600 hover:bg-primary-50"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  )}
                >
                  الأقسام
                  <ChevronDown className={cn(
                    "w-4 h-4 transition-transform duration-300",
                    isProductsOpen && "rotate-180"
                  )} aria-hidden="true" />
                </button>

                <AnimatePresence>
                  {isProductsOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      onMouseEnter={() => setIsProductsOpen(true)}
                      onMouseLeave={() => setIsProductsOpen(false)}
                      id="sections-menu"
                      role="menu"
                      aria-labelledby="sections-menu-button"
                      className="absolute top-full right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
                    >
                      <div className="p-3">
                        {sections.length > 0 ? (
                          sections.map((section, index) => {
                            const IconComponent = getIcon(section.iconName);
                            return (
                              <motion.div
                                key={section.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                              >
                                <Link
                                  href={`/sections/${section.slug}`}
                                  role="menuitem"
                                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gradient-to-l hover:from-primary-50 hover:to-transparent hover:text-primary-700 transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
                                >
                                  <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center group-hover:bg-primary-200 transition-colors" aria-hidden="true">
                                    <IconComponent className="w-5 h-5 text-primary-600" />
                                  </div>
                                  <span className="font-medium">{section.nameAr}</span>
                                </Link>
                              </motion.div>
                            );
                          })
                        ) : (
                          <div className="px-4 py-6 text-center text-gray-500">
                            <Sparkles className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                            <p className="text-sm">لا توجد أقسام متاحة</p>
                          </div>
                        )}
                      </div>

                      {/* Dropdown footer */}
                      <div className="p-3 bg-gray-50 border-t border-gray-100">
                        <button
                          onClick={() => handleNavClick('/#programs')}
                          className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl transition-colors cursor-pointer"
                        >
                          <span>تصفح جميع البرامج</span>
                          <ArrowLeft className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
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
                  "font-medium rounded-xl transition-all duration-300 cursor-pointer",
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
                  "rounded-xl font-semibold shadow-lg transition-all duration-300 flex items-center gap-2 cursor-pointer",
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
                "lg:hidden p-2.5 rounded-xl transition-all duration-300",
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
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden bg-white border-t border-gray-100 shadow-xl overflow-hidden"
            >
              <div className="container-clinical py-6 space-y-2">
                {navigation.main.map((item, index) => {
                  const isHashLink = item.href.includes('#');

                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      {isHashLink ? (
                        <button
                          onClick={() => handleNavClick(item.href)}
                          className="flex items-center justify-between w-full px-4 py-3 rounded-xl text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors font-medium cursor-pointer"
                        >
                          {item.name}
                          <ArrowLeft className="w-4 h-4 text-gray-400" />
                        </button>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center justify-between px-4 py-3 rounded-xl text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors font-medium"
                        >
                          {item.name}
                          <ArrowLeft className="w-4 h-4 text-gray-400" />
                        </Link>
                      )}
                    </motion.div>
                  );
                })}

                {/* Mobile Sections */}
                {sections.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navigation.main.length * 0.05 }}
                    className="pt-4 border-t border-gray-100"
                  >
                    <p className="px-4 py-2 text-sm font-semibold text-gray-500">الأقسام</p>
                    <div className="space-y-1">
                      {sections.map((section, index) => {
                        const IconComponent = getIcon(section.iconName);
                        return (
                          <motion.div
                            key={section.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: (navigation.main.length + index + 1) * 0.05 }}
                          >
                            <Link
                              href={`/sections/${section.slug}`}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors font-medium"
                            >
                              <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center">
                                <IconComponent className="w-4 h-4 text-primary-600" />
                              </div>
                              {section.nameAr}
                            </Link>
                          </motion.div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* Mobile CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-4 border-t border-gray-100"
                >
                  <button
                    onClick={() => handleNavClick('/#programs')}
                    className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    <Download className="w-5 h-5" />
                    <span>تصفح البرامج</span>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Spacer for fixed header - only needed when there's a top bar */}
      <div className="h-0" />
    </>
  );
}
