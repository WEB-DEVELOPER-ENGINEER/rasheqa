'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, ArrowLeft, X, Sparkles } from 'lucide-react';

interface StickyActionBarProps {
  showAfterScroll?: number; // Show after scrolling this many pixels
  hideAtBottom?: boolean; // Hide when near bottom of page
}

export default function StickyActionBar({ 
  showAfterScroll = 600,
  hideAtBottom = true 
}: StickyActionBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  // NUCLEAR: Direct scroll function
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

  useEffect(() => {
    const handleScroll = () => {
      if (isDismissed) return;

      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const nearBottom = scrollY + windowHeight > docHeight - 300;

      if (hideAtBottom && nearBottom) {
        setIsVisible(false);
      } else if (scrollY > showAfterScroll) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showAfterScroll, hideAtBottom, isDismissed]);

  const handleDismiss = () => {
    setIsDismissed(true);
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none"
        >
          <div className="container-clinical py-4">
            <div className="relative pointer-events-auto">
              {/* Glass morphism background */}
              <div className="absolute inset-0 bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl shadow-gray-900/10 border border-gray-100" />
              
              {/* Content */}
              <div className="relative px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                {/* Left side - Message */}
                <div className="flex items-center gap-3">
                  <div className="hidden sm:flex w-10 h-10 rounded-xl bg-gradient-to-br from-primary-100 to-secondary-100 items-center justify-center">
                    <Sparkles className="w-5 h-5 text-primary-600" />
                  </div>
                  <div className="text-center sm:text-right">
                    <p className="font-semibold text-gray-900 text-sm sm:text-base">
                      ابدأ رحلتك الصحية اليوم
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500 hidden sm:block">
                      برامج مبنية على أسس علمية • ضمان 30 يوم
                    </p>
                  </div>
                </div>

                {/* Right side - Actions */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => scrollToSection('programs')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 bg-gradient-to-l from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 text-sm sm:text-base cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>تصفح البرامج</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  
                  {/* Dismiss button */}
                  <button
                    onClick={handleDismiss}
                    className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                    aria-label="إغلاق"
                  >
                    <X className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </div>

              {/* Subtle progress/urgency indicator */}
              <div className="absolute bottom-0 left-4 right-4 h-0.5 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: '100%' }}
                  animate={{ width: '0%' }}
                  transition={{ duration: 30, ease: 'linear' }}
                  className="h-full bg-gradient-to-l from-primary-400 to-secondary-400"
                  onAnimationComplete={handleDismiss}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
