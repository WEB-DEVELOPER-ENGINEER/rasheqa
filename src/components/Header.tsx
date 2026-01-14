'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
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
  ArrowLeft
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/button';

const navigation = {
  main: [
    { name: 'الرئيسية', href: '/' },
    { name: 'البرامج', href: '#programs' },
    { name: 'المميزات', href: '#features' },
    { name: 'كيف يعمل', href: '#how-it-works' },
    { name: 'الأسئلة الشائعة', href: '#faq' },
  ],
  products: [
    { name: 'برامج إنقاص الوزن', href: '/products?category=weight-loss', icon: Sparkles },
    { name: 'وصفات صحية', href: '/products?category=recipes', icon: Utensils },
    { name: 'أنظمة غذائية', href: '/products?category=diet-plans', icon: Salad },
    { name: 'دليل التغذية', href: '/products?category=nutrition-guides', icon: BookOpen },
    { name: 'نمط الحياة الصحي', href: '/products?category=lifestyle', icon: Heart },
  ],
};

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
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

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-gray-900/5'
            : 'bg-transparent'
        )}
      >
        {/* Optional: Top bar for additional trust/contact info */}
        <AnimatePresence>
          {!isScrolled && (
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
          <nav className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className={cn(
                "w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105",
                isScrolled 
                  ? "bg-gradient-to-br from-primary-500 to-primary-600 shadow-lg shadow-primary-500/20" 
                  : "bg-white/20 backdrop-blur-sm"
              )}>
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className={cn(
                  "text-2xl font-bold transition-colors duration-300",
                  isScrolled ? "text-gray-900" : "text-white"
                )}>
                  رشيقة
                </span>
                <span className={cn(
                  "text-xs font-medium transition-colors duration-300 -mt-1",
                  isScrolled ? "text-gray-500" : "text-white/70"
                )}>
                  برامج تغذية رقمية
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigation.main.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "px-4 py-2 rounded-xl font-medium transition-all duration-300",
                    isScrolled 
                      ? "text-gray-700 hover:text-primary-600 hover:bg-primary-50" 
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  )}
                >
                  {item.name}
                </Link>
              ))}

              {/* Products Dropdown */}
              <div className="relative">
                <button
                  onMouseEnter={() => setIsProductsOpen(true)}
                  onMouseLeave={() => setIsProductsOpen(false)}
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-2 rounded-xl font-medium transition-all duration-300",
                    isScrolled 
                      ? "text-gray-700 hover:text-primary-600 hover:bg-primary-50" 
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  )}
                >
                  الأقسام
                  <ChevronDown className={cn(
                    "w-4 h-4 transition-transform duration-300",
                    isProductsOpen && "rotate-180"
                  )} />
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
                      className="absolute top-full right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
                    >
                      <div className="p-3">
                        {navigation.products.map((item, index) => (
                          <motion.div
                            key={item.name}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <Link
                              href={item.href}
                              className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gradient-to-l hover:from-primary-50 hover:to-transparent hover:text-primary-700 transition-all duration-200 group"
                            >
                              <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                                <item.icon className="w-5 h-5 text-primary-600" />
                              </div>
                              <span className="font-medium">{item.name}</span>
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                      
                      {/* Dropdown footer */}
                      <div className="p-3 bg-gray-50 border-t border-gray-100">
                        <Link
                          href="#programs"
                          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-xl transition-colors"
                        >
                          <span>تصفح جميع البرامج</span>
                          <ArrowLeft className="w-4 h-4" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                asChild
                variant="ghost"
                className={cn(
                  "font-medium rounded-xl transition-all duration-300",
                  isScrolled 
                    ? "text-gray-700 hover:text-primary-600 hover:bg-primary-50" 
                    : "text-white hover:text-white hover:bg-white/20"
                )}
              >
                <Link href="#programs">جميع البرامج</Link>
              </Button>
              <Button
                asChild
                className={cn(
                  "rounded-xl font-semibold shadow-lg transition-all duration-300",
                  isScrolled
                    ? "bg-primary-500 hover:bg-primary-600 shadow-primary-500/20"
                    : "bg-white text-secondary-700 hover:bg-white/90 shadow-white/20"
                )}
              >
                <Link href="#programs" className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  <span>ابدأ الآن</span>
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                "lg:hidden p-2.5 rounded-xl transition-all duration-300",
                isScrolled 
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
                {navigation.main.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center justify-between px-4 py-3 rounded-xl text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors font-medium"
                    >
                      {item.name}
                      <ArrowLeft className="w-4 h-4 text-gray-400" />
                    </Link>
                  </motion.div>
                ))}
                
                {/* Mobile CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-4 border-t border-gray-100"
                >
                  <Link
                    href="#programs"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-colors"
                  >
                    <Download className="w-5 h-5" />
                    <span>تصفح البرامج</span>
                  </Link>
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
