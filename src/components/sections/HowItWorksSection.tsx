'use client';

import { useCallback, memo } from 'react';
import { Search, CreditCard, Download, Rocket, ArrowLeft, CheckCircle } from 'lucide-react';
import { useOptimizedInView } from '@/hooks/useOptimizedInView';

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'اختر برنامجك',
    description: 'تصفح مجموعتنا من البرامج الرقمية واختر ما يناسب أهدافك الصحية.',
    action: 'تصفح البرامج',
    color: 'from-primary-500 to-primary-600',
    bgColor: 'bg-primary-50',
    dotColor: 'bg-primary-500',
  },
  {
    icon: CreditCard,
    step: '02',
    title: 'أتمم الشراء',
    description: 'ادفع بأمان عبر المحافظ الإلكترونية أو انستاباي',
    action: 'دفع آمن',
    color: 'from-secondary-500 to-secondary-600',
    bgColor: 'bg-secondary-50',
    dotColor: 'bg-secondary-500',
  },
  {
    icon: Download,
    step: '03',
    title: 'استلم فورًا',
    description: 'استلم رابط مباشر على بريدك الإلكتروني أو رقم الواتساب خلال دقائق.',
    action: 'وصول فوري',
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-50',
    dotColor: 'bg-emerald-500',
  },
  {
    icon: Rocket,
    step: '04',
    title: 'ابدأ رحلتك',
    description: 'افتح الملف وابدأ في تطبيق البرنامج لتحقيق أهدافك.',
    action: 'ابدأ الآن',
    color: 'from-amber-500 to-amber-600',
    bgColor: 'bg-amber-50',
    dotColor: 'bg-amber-500',
  },
];

// Memoized step card for desktop - CSS animations only
const DesktopStepCard = memo(function DesktopStepCard({
  step,
  index,
  isInView
}: {
  step: typeof steps[0];
  index: number;
  isInView: boolean;
}) {
  const animationDelay = Math.min(200 + index * 100, 500);
  const dotDelay = Math.min(300 + index * 100, 600);

  return (
    <div
      className="relative text-center group transition-all duration-400 ease-out"
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${animationDelay}ms`,
      }}
    >
      {/* Step dot on timeline */}
      <div
        className={`absolute top-[5.5rem] left-1/2 -translate-x-1/2 w-4 h-4 ${step.dotColor} rounded-full ring-4 ring-white shadow-lg z-10 transition-transform duration-300`}
        style={{
          transform: isInView ? 'translateX(-50%) scale(1)' : 'translateX(-50%) scale(0)',
          transitionDelay: `${dotDelay}ms`,
        }}
      />

      {/* Icon container */}
      <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mx-auto mb-8 shadow-xl group-hover:scale-110 transition-transform duration-300`}>
        <step.icon className="w-9 h-9 text-white" />

        {/* Step number badge */}
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
          <span className="text-sm font-bold text-gray-600">{step.step}</span>
        </div>
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-200">
        {step.title}
      </h3>
      <p className="text-gray-600 leading-relaxed mb-4">
        {step.description}
      </p>

      {/* Action indicator */}
      <span className={`inline-flex items-center gap-1 text-sm font-semibold ${step.bgColor} px-3 py-1.5 rounded-full`}>
        <CheckCircle className="w-3.5 h-3.5" />
        {step.action}
      </span>
    </div>
  );
});

// Memoized step card for mobile - CSS animations only
const MobileStepCard = memo(function MobileStepCard({
  step,
  index,
  isInView,
  isLast
}: {
  step: typeof steps[0];
  index: number;
  isInView: boolean;
  isLast: boolean;
}) {
  const animationDelay = Math.min(100 + index * 80, 400);

  return (
    <div
      className="flex gap-4 group transition-all duration-400 ease-out"
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateX(0)' : 'translateX(-20px)',
        transitionDelay: `${animationDelay}ms`,
      }}
    >
      {/* Left side - icon and line */}
      <div className="flex flex-col items-center">
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200`}>
          <step.icon className="w-7 h-7 text-white" />
        </div>
        {!isLast && (
          <div className="w-0.5 h-full bg-gradient-to-b from-gray-200 to-transparent mt-2" />
        )}
      </div>

      {/* Right side - content */}
      <div className="flex-1 pb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-bold text-gray-400">{step.step}</span>
          <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
        </div>
        <p className="text-gray-600 leading-relaxed">{step.description}</p>
      </div>
    </div>
  );
});

export default function HowItWorksSection() {
  // Use optimized IntersectionObserver-based hook
  const { ref, isInView } = useOptimizedInView({ once: true, threshold: 0.1 });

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

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="how-it-works"
      className="py-24 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background decoration - hidden on mobile */}
      <div className="absolute top-1/2 right-0 w-[250px] h-[250px] bg-primary-100/15 rounded-full blur-[60px] -translate-y-1/2 pointer-events-none hidden md:block" />
      <div className="absolute top-1/2 left-0 w-[250px] h-[250px] bg-secondary-100/15 rounded-full blur-[60px] -translate-y-1/2 pointer-events-none hidden md:block" />

      <div className="container-clinical relative z-10">
        {/* Section header - CSS animations */}
        <div
          className="text-center max-w-3xl mx-auto mb-20 transition-all duration-500 ease-out"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateY(0)' : 'translateY(20px)',
          }}
        >
          <div
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary-100 text-secondary-700 rounded-full mb-6 transition-all duration-400"
            style={{
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'scale(1)' : 'scale(0.95)',
              transitionDelay: '100ms',
            }}
          >
            <CheckCircle className="w-4 h-4" />
            <span className="font-semibold">خطوات بسيطة</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            كيف تحصل على{' '}
            <span className="bg-gradient-to-l from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              برنامجك؟
            </span>
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            احصل على برنامجك الرقمي في 4 خطوات بسيطة وابدأ رحلتك نحو حياة صحية
          </p>
        </div>

        {/* Steps - Desktop */}
        <div className="hidden lg:block relative mb-20">
          {/* Progress line - CSS animation */}
          <div className="absolute top-24 left-[10%] right-[10%] h-1 bg-gray-100 rounded-full">
            <div
              className="h-full bg-gradient-to-l from-primary-500 to-secondary-500 rounded-full transition-all duration-1000 ease-out"
              style={{
                width: isInView ? '100%' : '0%',
                transitionDelay: '300ms',
              }}
            />
          </div>

          <div className="grid grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <DesktopStepCard
                key={index}
                step={step}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </div>

        {/* Steps - Mobile */}
        <div className="lg:hidden space-y-6 mb-16">
          {steps.map((step, index) => (
            <MobileStepCard
              key={index}
              step={step}
              index={index}
              isInView={isInView}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>

        {/* CTA - CSS animation */}
        <div
          className="text-center transition-all duration-500 ease-out"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: '500ms',
          }}
        >
          <button
            onClick={() => scrollToSection('programs')}
            className="group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-br from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold text-lg rounded-2xl transition-all duration-200 shadow-xl shadow-primary-500/25 hover:shadow-2xl hover:shadow-primary-500/35 hover:-translate-y-1 cursor-pointer"
          >
            <span>ابدأ الآن</span>
            <ArrowLeft className="w-5 h-5 transition-transform duration-200 group-hover:-translate-x-1" />
          </button>

          <p className="mt-6 text-gray-500 text-sm">
            انضم لأكثر من <span className="font-bold text-primary-600">10,000+</span> عميل حققوا أهدافهم
          </p>
        </div>
      </div>
    </section>
  );
}
