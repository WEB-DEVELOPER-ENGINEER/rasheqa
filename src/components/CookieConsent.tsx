"use client";
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  // Check localStorage on mount
  useEffect(() => {
    // Small delay to avoid hydration issues
    const timer = setTimeout(() => {
      const stored = localStorage.getItem('cookies_accepted');
      if (stored === 'true') {
        // Already accepted - load pixels
        window.dispatchEvent(new CustomEvent('cookies:accepted'));
      } else if (stored !== 'declined') {
        // Not yet decided or first visit - show banner
        setVisible(true);
      }
      // If 'declined', don't show banner and don't load pixels
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleAccept = () => {
    setVisible(false);
    localStorage.setItem('cookies_accepted', 'true');
    window.dispatchEvent(new CustomEvent('cookies:accepted'));
  };

  const handleDecline = () => {
    setVisible(false);
    localStorage.setItem('cookies_accepted', 'declined');
    // Don't dispatch event - pixels won't load
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 z-[9999] md:max-w-md"
          dir="rtl"
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
            {/* Header with cookie icon */}
            <div className="bg-gradient-to-r from-[#286CAF] to-[#1e5289] px-5 py-3 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🍪</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-base">إعدادات الخصوصية</h3>
                <p className="text-white/80 text-xs">نحترم خصوصيتك</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                نستخدم ملفات تعريف الارتباط (Cookies) لتحسين تجربتك وتحليل استخدام الموقع وعرض إعلانات مخصصة. يمكنك قبول جميع ملفات تعريف الارتباط أو رفض غير الضرورية منها.
              </p>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAccept}
                  className="flex-1 px-5 py-3 bg-gradient-to-r from-[#7DD6A5] to-[#5bc48a] hover:from-[#6bc996] hover:to-[#4ab37a] text-white font-bold rounded-xl shadow-lg shadow-[#7DD6A5]/25 transition-all duration-300 text-sm"
                >
                  قبول الكل
                </button>
                <button
                  onClick={handleDecline}
                  className="flex-1 px-5 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors text-sm"
                >
                  الضروري فقط
                </button>
              </div>

              {/* Privacy link */}
              <div className="mt-4 pt-3 border-t border-gray-100 text-center">
                <Link 
                  href="/privacy" 
                  className="text-xs text-[#286CAF] hover:underline inline-flex items-center gap-1"
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  اقرأ سياسة الخصوصية
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
