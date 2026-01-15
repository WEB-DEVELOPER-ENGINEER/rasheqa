'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Download, ArrowLeft, Sparkles, Clock, Gift, Star, CheckCircle } from 'lucide-react';

const benefits = [
  { icon: Download, text: 'وصول فوري بعد الشراء' },
  { icon: Clock, text: 'متاح مدى الحياة' },
  { icon: Gift, text: 'تحديثات مجانية' },
];

const guarantees = [
  'برامج مبنية على أسس علمية',
  'محتوى عربي أصيل',
  'دعم فني متواصل',
];

// Nuclear scroll function - bypasses all browser navigation
const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    const headerOffset = 100;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - headerOffset;
    
    // Force scroll with instant behavior
    if (window.scrollY === 0) {
      window.scrollTo({ top: 1, behavior: 'instant' as ScrollBehavior });
    }
    
    requestAnimationFrame(() => {
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    });
  }
};

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section 
      ref={ref}
      className="py-24 lg:py-32 relative overflow-hidden"
    >
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary-700 via-secondary-600 to-primary-600" />
      
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary-400/10 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />
        
        {/* Concentric circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-white/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-white/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full" />
      </div>

      {/* Pattern overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PHBhdGggZD0iTTM2IDM0di00aC0ydjRoLTR2Mmg0djRoMnYtNGg0di0yaC00em0wLTMwVjBoLTJ2NGgtNHYyaDR2NGgyVjZoNFY0aC00ek02IDM0di00SDR2NEgwdjJoNHY0aDJ2LTRoNHYtMkg2ek02IDRWMEI0djRIMHYyaDR2NGgyVjZoNFY0SDZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />

      <div className="container-clinical relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/15 backdrop-blur-sm rounded-full mb-8 border border-white/10"
          >
            <Sparkles className="w-5 h-5 text-yellow-300" />
            <span className="text-white font-medium">ابدأ رحلتك نحو حياة صحية</span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
          >
            جاهز للتغيير؟
            <br />
            <span className="bg-gradient-to-l from-primary-300 to-primary-200 bg-clip-text text-transparent">
              ابدأ اليوم
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-white/85 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            برامج غذائية شاملة مبنية على أسس علمية، جاهزة للتحميل الفوري.
            اختر البرنامج المناسب لك وابدأ رحلتك نحو جسم صحي.
          </motion.p>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 md:gap-6 mb-12"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.08 }}
                className="flex items-center gap-2.5 text-white/90 bg-white/10 backdrop-blur-sm px-4 py-2.5 rounded-xl border border-white/10 hover:bg-white/15 transition-colors"
              >
                <benefit.icon className="w-4 h-4 text-primary-300" />
                <span className="font-medium text-sm">{benefit.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <button
              onClick={() => scrollToSection('programs')}
              className="group relative inline-flex items-center gap-3 px-10 py-5 bg-white text-secondary-700 rounded-2xl font-bold text-lg shadow-2xl shadow-black/20 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 overflow-hidden cursor-pointer"
            >
              <Download className="w-5 h-5" />
              <span>تصفح البرامج</span>
              <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
              
              {/* Shimmer effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-l from-transparent via-white/30 to-transparent" />
            </button>
            
            <button
              onClick={() => scrollToSection('features')}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-2xl font-semibold text-lg border border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-300 cursor-pointer"
            >
              اكتشف المميزات
            </button>
          </motion.div>

          {/* Guarantees */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6"
          >
            {guarantees.map((guarantee, index) => (
              <div key={index} className="flex items-center gap-2 text-white/70">
                <CheckCircle className="w-4 h-4 text-primary-300" />
                <span className="text-sm">{guarantee}</span>
              </div>
            ))}
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-12 pt-12 border-t border-white/10"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {/* Avatars */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3 rtl:space-x-reverse">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 border-2 border-white/20 flex items-center justify-center text-white text-sm font-bold"
                      style={{ zIndex: 5 - i }}
                    >
                      {['س', 'أ', 'ن', 'خ', 'ر'][i]}
                    </div>
                  ))}
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 mb-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-white/70 text-sm">
                    <span className="text-white font-bold">+10,000</span> عميل سعيد
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
