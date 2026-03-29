'use client';

import { useState, useEffect, useCallback, useRef, memo } from 'react';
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

const StatCard = memo(function StatCard({ stat }: { stat: typeof stats[0] }) {
  return (
    <div className="group text-center p-4 bg-gradient-to-br from-gray-50 to-primary-50/50 rounded-xl hover:shadow-md transition-shadow duration-300 cursor-default">
      <stat.icon className="w-5 h-5 text-primary-600 mx-auto mb-2 group-hover:scale-110 transition-transform" aria-hidden="true" />
      <div className="text-xl font-bold text-gray-900">{stat.value}</div>
      <div className="text-xs text-gray-500">{stat.label}</div>
    </div>
  );
});

const TrustMarker = memo(function TrustMarker({ marker }: { marker: typeof trustMarkers[0] }) {
  return (
    <div className="flex items-center gap-2 text-white/70 hover:text-white/90 transition-colors">
      <marker.icon className="w-4 h-4 text-primary-400" aria-hidden="true" />
      <span className="text-sm font-medium">{marker.text}</span>
    </div>
  );
});

export default function HeroSection() {
  const [currentPromise, setCurrentPromise] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const promiseRotationRef = useRef<number | null>(null);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const headerOffset = 100;
    const elementRect = element.getBoundingClientRect();
    const absoluteTop = elementRect.top + window.pageYOffset;
    const targetPosition = absoluteTop - headerOffset;

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: 'smooth'
    });

    window.history.pushState(null, '', `/#${sectionId}`);
  }, []);

  useEffect(() => {
    const startRotation = () => {
      promiseRotationRef.current = window.setInterval(() => {
        setCurrentPromise((prev) => (prev + 1) % heroPromises.length);
      }, 3500);
    };

    if (typeof requestIdleCallback !== 'undefined') {
      requestIdleCallback(startRotation, { timeout: 2000 });
    } else {
      const timerId = setTimeout(startRotation, 1500);
      return () => clearTimeout(timerId);
    }

    return () => {
      if (promiseRotationRef.current) {
        clearInterval(promiseRotationRef.current);
      }
    };
  }, []);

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
      {/* Background - Immediate visibility */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#153966] via-[#19457A] to-[#256F4C]" />

      {/* Ambient glow - subtle */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-secondary-400/10 rounded-full blur-[100px]" />

      <div className="container-clinical relative z-10 pt-28 pb-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 text-center lg:text-right">
            {/* Credibility badge */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/10 backdrop-blur-md text-white/90 rounded-full mb-8 border border-white/10">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="w-px h-4 bg-white/30" aria-hidden="true" />
              <span className="text-sm font-medium">موثوق من آلاف العملاء</span>
            </div>

            {/* Headline - No animations that hide content */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-[1.15]">
              <span className="block">دليلك الشامل لخسارة الوزن</span>
              <span className="block mt-2 text-[#7DD6A5]">
                بطريقة صحية ومستدامة
              </span>
            </h1>

            {/* Rotating promises */}
            <div className="h-8 mb-8 overflow-hidden">
              <div className="flex items-center justify-center lg:justify-start gap-2 text-primary-300">
                <CheckCircle className="w-5 h-5" aria-hidden="true" />
                <span className="text-lg font-medium">{heroPromises[currentPromise]}</span>
              </div>
            </div>

            <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              برامج تغذية رقمية مُعدّة بعناية من متخصصين، مُصممة خصيصاً للمطبخ العربي.
              خطط واضحة ومفصلة مع وصفات سهلة التحضير ونتائج مضمونة.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <button
                onClick={() => scrollToSection('programs')}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary-500 hover:bg-primary-400 text-white font-bold text-lg rounded-2xl transition-all duration-300 shadow-xl shadow-primary-500/30 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>اكتشف البرامج</span>
                <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              </button>

              <button
                onClick={() => scrollToSection('how-it-works')}
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold text-lg rounded-2xl border border-white/20 backdrop-blur-sm transition-all duration-300 cursor-pointer"
              >
                <Play className="w-5 h-5" aria-hidden="true" />
                <span>كيف يعمل؟</span>
              </button>
            </div>

            {/* Trust markers */}
            <div className="flex flex-wrap items-center gap-6 justify-center lg:justify-start">
              {trustMarkers.map((marker, index) => (
                <TrustMarker key={index} marker={marker} />
              ))}
            </div>
          </div>

          {/* Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/20">
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-primary-500 to-primary-600 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-primary-500/30">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span className="font-bold text-sm">دليل تغذية شامل</span>
                </div>
              </div>

              <div className="text-center mb-8">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-primary-500/30 rounded-2xl blur-xl" aria-hidden="true" />
                  <div className="relative w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Download className="w-10 h-10 text-white" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">
                وصول مباشر
              </h3>
              <p className="text-gray-600 text-center mb-8">
                ابدأ فورًا بعد إتمام الشراء
              </p>

              <div className="grid grid-cols-3 gap-3">
                {stats.map((stat, index) => (
                  <StatCard key={index} stat={stat} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-300 ${isScrolled ? 'opacity-0' : 'opacity-100'}`}>
        <span className="text-white/60 text-sm">اكتشف المزيد</span>
        <ChevronDown className="w-6 h-6 text-white/60 animate-bounce" aria-hidden="true" />
      </div>
    </section>
  );
}
