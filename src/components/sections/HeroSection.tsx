'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import {
  Download,
  Star,
  Users,
  ArrowLeft,
  Sparkles,
  CheckCircle,
  Play,
  ChevronDown,
  Heart,
  Award,
  Clock
} from 'lucide-react';

// Stats for the hero card
const stats = [
  { icon: Download, value: '+10,000', label: 'تحميل ناجح' },
  { icon: Star, value: '4.9', label: 'تقييم من 5' },
  { icon: Users, value: '+9,000', label: 'عميل سعيد' },
];

const trustMarkers = [
  { icon: Download, text: 'تحميل فوري' },
  { icon: Clock, text: 'وصول مدى الحياة' },
];

const heroPromises = [
  'برامج مبنية على أسس علمية موثقة',
  'نتائج حقيقية خلال أسابيع',
  'دعم مستمر طوال رحلتك',
];

/**
 * Performance-optimized HeroSection
 * 
 * Uses CSS animations instead of framer-motion for initial paint
 * This significantly reduces JavaScript execution on the main thread
 * and improves First Contentful Paint (FCP) and Largest Contentful Paint (LCP)
 */
export default function HeroSection() {
  const [currentPromise, setCurrentPromise] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Direct scroll function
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

  // Trigger animation after hydration
  useEffect(() => {
    // Small delay to ensure CSS is ready
    const timer = requestAnimationFrame(() => {
      setIsVisible(true);
    });
    return () => cancelAnimationFrame(timer);
  }, []);

  // Rotating promises
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPromise((prev) => (prev + 1) % heroPromises.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Scroll detection
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 100);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex flex-col justify-center overflow-hidden"
    >
      {/* Premium gradient background - CSS only */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary-800 via-secondary-700 to-primary-700" />

      {/* Ambient glow effects - CSS animations */}
      <div
        className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-primary-500/20 rounded-full blur-[120px]"
        style={{ animation: 'pulse-slow 4s ease-in-out infinite' }}
      />
      <div
        className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-secondary-400/20 rounded-full blur-[100px]"
        style={{ animation: 'pulse-slow 4s ease-in-out infinite 1s' }}
      />

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23fff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <div className="container-clinical relative z-10 pt-28 pb-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Content Column - 7 cols */}
          <div className="lg:col-span-7 text-center lg:text-right">
            {/* Credibility badge - CSS animation */}
            <div
              className={`
                inline-flex items-center gap-3 px-5 py-2.5 
                bg-white/10 backdrop-blur-md text-white/90 rounded-full mb-8 
                border border-white/10
                transition-all duration-700 ease-out
                ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-5 scale-95'}
              `}
            >
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="w-px h-4 bg-white/30" aria-hidden="true" />
              <span className="text-sm font-medium">موثوق من آلاف العملاء</span>
            </div>

            {/* Main headline - CSS animation */}
            <h1
              className={`
                text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-[1.15]
                transition-all duration-700 ease-out delay-100
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
              `}
            >
              <span className="block">ابدأ رحلتك نحو</span>
              <span className="block mt-2 bg-gradient-to-l from-primary-300 via-primary-400 to-primary-300 bg-clip-text text-transparent">
                جسم صحي ورشيق
              </span>
            </h1>

            {/* Rotating promises - CSS transitions */}
            <div
              className={`
                h-8 mb-8 overflow-hidden
                transition-all duration-700 ease-out delay-200
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
              `}
            >
              <div
                className="flex items-center justify-center lg:justify-start gap-2 text-primary-300 transition-opacity duration-400"
                key={currentPromise}
              >
                <CheckCircle className="w-5 h-5" aria-hidden="true" />
                <span className="text-lg font-medium">{heroPromises[currentPromise]}</span>
              </div>
            </div>

            {/* Value proposition - CSS animation */}
            <p
              className={`
                text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed
                transition-all duration-700 ease-out delay-300
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
              `}
            >
              برامج تغذية رقمية شاملة بصيغة PDF، مُعدّة بعناية من متخصصين.
              وصول فوري إلى خطة واضحة ومبنية بأسلوب مدروس.
            </p>

            {/* CTA Buttons - CSS animation */}
            <div
              className={`
                flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12
                transition-all duration-700 ease-out delay-[400ms]
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
              `}
            >
              {/* Primary CTA */}
              <button
                onClick={() => scrollToSection('programs')}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary-500 hover:bg-primary-400 text-white font-bold text-lg rounded-2xl transition-all duration-300 shadow-xl shadow-primary-500/30 hover:shadow-2xl hover:shadow-primary-500/40 hover:-translate-y-0.5 overflow-hidden cursor-pointer focus:outline-none focus:ring-4 focus:ring-primary-300"
              >
                <span className="relative z-10">اكتشف البرامج</span>
                <ArrowLeft className="w-5 h-5 relative z-10 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                <div className="absolute inset-0 bg-gradient-to-l from-primary-400 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>

              {/* Secondary CTA */}
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-lg rounded-2xl border border-white/20 hover:border-white/30 backdrop-blur-sm transition-all duration-300 cursor-pointer focus:outline-none focus:ring-4 focus:ring-white/30"
              >
                <Play className="w-5 h-5" aria-hidden="true" />
                <span>كيف يعمل؟</span>
              </button>
            </div>

            {/* Trust markers - CSS animation */}
            <div
              className={`
                flex flex-wrap items-center gap-6 justify-center lg:justify-start
                transition-all duration-700 ease-out delay-500
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
              `}
            >
              {trustMarkers.map((marker, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-white/70 hover:text-white/90 transition-colors"
                >
                  <marker.icon className="w-4 h-4 text-primary-400" aria-hidden="true" />
                  <span className="text-sm font-medium">{marker.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Column - 5 cols - CSS animation */}
          <div
            className={`
              lg:col-span-5 relative
              transition-all duration-1000 ease-out delay-200
              ${isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-10 scale-95'}
            `}
          >
            {/* Main card - Premium feel */}
            <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
              {/* Floating badge */}
              <div
                className={`
                  absolute -top-4 -right-4 bg-gradient-to-br from-primary-500 to-primary-600 
                  text-white px-5 py-2.5 rounded-xl shadow-lg shadow-primary-500/30
                  transition-all duration-700 ease-out delay-700
                  ${isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-80 translate-y-2'}
                `}
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span className="font-bold text-sm">دليل تغذية شامل</span>
                </div>
              </div>

              {/* Icon with glow */}
              <div className="text-center mb-8">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-primary-500/30 rounded-2xl blur-xl" aria-hidden="true" />
                  <div className="relative w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Download className="w-10 h-10 text-white" aria-hidden="true" />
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
                  <div
                    key={index}
                    className={`
                      group text-center p-4 bg-gradient-to-br from-gray-50 to-primary-50/50 
                      rounded-xl hover:shadow-md transition-all duration-300 cursor-default
                      ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
                    `}
                    style={{ transitionDelay: `${600 + index * 100}ms` }}
                  >
                    <stat.icon className="w-5 h-5 text-primary-600 mx-auto mb-2 group-hover:scale-110 transition-transform" aria-hidden="true" />
                    <div className="text-xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Social proof strip */}
              <div
                className={`
                  mt-6 pt-6 border-t border-gray-100
                  transition-all duration-700 ease-out delay-[900ms]
                  ${isVisible ? 'opacity-100' : 'opacity-0'}
                `}
              >
                <div className="flex items-center justify-center gap-3">
                  <div className="flex -space-x-2 rtl:space-x-reverse">
                    {[...Array(4)].map((_, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                        style={{ zIndex: 4 - i }}
                        aria-hidden="true"
                      >
                        {['س', 'أ', 'ن', 'خ'][i]}
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    +5,000 انضموا هذا الشهر
                  </span>
                </div>
              </div>
            </div>

            {/* Floating elements for depth - CSS animation */}
            <div
              className={`
                absolute -left-6 top-1/4 bg-white rounded-xl shadow-lg p-3 hidden lg:flex items-center gap-3
                transition-all duration-700 ease-out delay-[800ms]
                ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-5'}
              `}
            >
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Award className="w-5 h-5 text-green-600" aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900">محتوى موثق</div>
                <div className="text-xs text-gray-500">مراجعة علمية</div>
              </div>
            </div>

            <div
              className={`
                absolute -right-4 bottom-1/4 bg-white rounded-xl shadow-lg p-3 hidden lg:flex items-center gap-3
                transition-all duration-700 ease-out delay-[900ms]
                ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-5'}
              `}
            >
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center">
                <Heart className="w-5 h-5 text-rose-600 fill-rose-600" aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900">98%</div>
                <div className="text-xs text-gray-500">رضا العملاء</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator - CSS animation */}
      <div
        className={`
          absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2
          transition-opacity duration-300
          ${isScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'}
        `}
      >
        <span className="text-white/60 text-sm">اكتشف المزيد</span>
        <div
          className="animate-bounce"
          style={{ animationDuration: '1.5s' }}
        >
          <ChevronDown className="w-6 h-6 text-white/60" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
