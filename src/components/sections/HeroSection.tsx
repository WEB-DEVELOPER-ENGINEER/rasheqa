'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, 
  Star, 
  Users, 
  ShieldCheck, 
  ArrowLeft, 
  Sparkles,
  CheckCircle,
  Play,
  ChevronDown,
  Heart,
  Award,
  Clock
} from 'lucide-react';

const stats = [
  { icon: Download, value: '+10,000', label: 'تحميل ناجح', delay: 0 },
  { icon: Star, value: '4.9', label: 'تقييم من 5', delay: 0.1 },
  { icon: Users, value: '+9,000', label: 'عميل سعيد', delay: 0.2 },
];

const trustMarkers = [
  { icon: ShieldCheck, text: 'ضمان استرجاع 30 يوم' },
  { icon: Download, text: 'تحميل فوري' },
  { icon: Clock, text: 'وصول مدى الحياة' },
];

const heroPromises = [
  'برامج مبنية على أسس علمية موثقة',
  'نتائج حقيقية خلال أسابيع',
  'دعم مستمر طوال رحلتك',
];

export default function HeroSection() {
  const [currentPromise, setCurrentPromise] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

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

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPromise((prev) => (prev + 1) % heroPromises.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary-800 via-secondary-700 to-primary-700" />
      
      {/* Ambient glow effects */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-primary-500/20 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-secondary-400/20 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '1s' }} />
      
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0di00aC0ydjRoLTR2Mmg0djRoMnYtNGg0di0yaC00em0wLTMwVjBoLTJ2NGgtNHYyaDR2NGgyVjZoNFY0aC00ek02IDM0di00SDR2NEgwdjJoNHY0aDJ2LTRoNHYtMkg2ek02IDRWMEI0djRIMHYyaDR2NGgyVjZoNFY0SDZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />

      <div className="container-clinical relative z-10 pt-28 pb-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Content Column - 7 cols */}
          <div className="lg:col-span-7 text-center lg:text-right">
            {/* Credibility badge with animation */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/10 backdrop-blur-md text-white/90 rounded-full mb-8 border border-white/10"
            >
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="w-px h-4 bg-white/30" />
              <span className="text-sm font-medium">موثوق من آلاف العملاء</span>
            </motion.div>

            {/* Main headline - Emotional & Clear */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-[1.15]"
            >
              <span className="block">ابدأ رحلتك نحو</span>
              <span className="block mt-2 bg-gradient-to-l from-primary-300 via-primary-400 to-primary-300 bg-clip-text text-transparent">
                جسم صحي ورشيق
              </span>
            </motion.h1>

            {/* Rotating promises - Progressive disclosure */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="h-8 mb-8 overflow-hidden"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPromise}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center justify-center lg:justify-start gap-2 text-primary-300"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-lg font-medium">{heroPromises[currentPromise]}</span>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Value proposition */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              برامج تغذية رقمية شاملة بصيغة PDF، مُعدّة بعناية من متخصصين.
              وصول فوري إلى خطة واضحة ومبنية بأسلوب مدروس.
            </motion.p>

            {/* CTA Buttons - Clear hierarchy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
            >
              {/* Primary CTA */}
              <button
                onClick={() => scrollToSection('programs')}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary-500 hover:bg-primary-400 text-white font-bold text-lg rounded-2xl transition-all duration-300 shadow-xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/40 hover:-translate-y-0.5 overflow-hidden cursor-pointer"
              >
                <span className="relative z-10">اكتشف البرامج</span>
                <ArrowLeft className="w-5 h-5 relative z-10 transition-transform group-hover:-translate-x-1" />
                <div className="absolute inset-0 bg-gradient-to-l from-primary-400 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              
              {/* Secondary CTA */}
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-lg rounded-2xl border border-white/20 hover:border-white/30 backdrop-blur-sm transition-all duration-300 cursor-pointer"
              >
                <Play className="w-5 h-5" />
                <span>كيف يعمل؟</span>
              </button>
            </motion.div>

            {/* Trust markers - Reassurance */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center gap-6 justify-center lg:justify-start"
            >
              {trustMarkers.map((marker, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                  className="flex items-center gap-2 text-white/70 hover:text-white/90 transition-colors"
                >
                  <marker.icon className="w-4 h-4 text-primary-400" />
                  <span className="text-sm font-medium">{marker.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Visual Column - 5 cols */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Main card - Premium feel */}
            <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.9 }}
                className="absolute -top-4 -right-4 bg-gradient-to-br from-primary-500 to-primary-600 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-primary-500/30"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span className="font-bold text-sm">دليل تغذية شامل</span>
                </div>
              </motion.div>

              {/* Icon with glow */}
              <div className="text-center mb-8">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-primary-500/30 rounded-2xl blur-xl" />
                  <div className="relative w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Download className="w-10 h-10 text-white" />
                  </div>
                </div>
              </div>

              {/* Card heading */}
              <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">
                وصول مباشر
              </h3>
              <p className="text-gray-600 text-center mb-8">
                ابدأ فورًا بعد إتمام الشراء
              </p>

              {/* Stats grid */}
              <div className="grid grid-cols-3 gap-3">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 + stat.delay }}
                    className="group text-center p-4 bg-gradient-to-br from-gray-50 to-primary-50/50 rounded-xl hover:shadow-md transition-all duration-300 cursor-default"
                  >
                    <stat.icon className="w-5 h-5 text-primary-600 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                    <div className="text-xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Social proof strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="mt-6 pt-6 border-t border-gray-100"
              >
                <div className="flex items-center justify-center gap-3">
                  <div className="flex -space-x-2 rtl:space-x-reverse">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                        style={{ zIndex: 4 - i }}
                      >
                        {['س', 'أ', 'ن', 'خ'][i]}
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    +5,000 انضموا هذا الشهر
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Floating elements for depth */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="absolute -left-6 top-1/4 bg-white rounded-xl shadow-lg p-3 hidden lg:flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Award className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900">محتوى موثق</div>
                <div className="text-xs text-gray-500">مراجعة علمية</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="absolute -right-4 bottom-1/4 bg-white rounded-xl shadow-lg p-3 hidden lg:flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center">
                <Heart className="w-5 h-5 text-rose-600 fill-rose-600" />
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900">98%</div>
                <div className="text-xs text-gray-500">رضا العملاء</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isScrolled ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/60 text-sm">اكتشف المزيد</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-white/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
