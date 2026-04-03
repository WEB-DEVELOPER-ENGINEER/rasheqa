'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Star, ChevronRight, ChevronLeft, Award, TrendingDown, Users, Download, Heart } from 'lucide-react';

interface Testimonial {
  id: string;
  imageUrl: string;
  altText: string;
  displayOrder: number;
}

// Social proof stats
const stats = [
  {
    icon: Users,
    value: '9,000+',
    label: 'عميل سعيد',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Download,
    value: '10,000+',
    label: 'تحميل ناجح',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Star,
    value: '4.9/5',
    label: 'تقييم العملاء',
    color: 'from-yellow-500 to-yellow-600',
  },
  {
    icon: TrendingDown,
    value: '12 كجم',
    label: 'متوسط الخسارة',
    color: 'from-purple-500 to-purple-600',
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [activeMobileIndex, setActiveMobileIndex] = useState(0);
  const [activeDesktopSlide, setActiveDesktopSlide] = useState(0);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch testimonials from API
  useEffect(() => {
    fetch('/api/testimonials')
      .then((res) => res.json())
      .then((data) => {
        setTestimonials(data.testimonials || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching testimonials:', error);
        setLoading(false);
      });
  }, []);

  const nextMobileTestimonial = () => {
    setActiveMobileIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevMobileTestimonial = () => {
    setActiveMobileIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  // Desktop: Group testimonials into slides of 3
  const desktopSlides = [];
  for (let i = 0; i < testimonials.length; i += 3) {
    desktopSlides.push(testimonials.slice(i, i + 3));
  }

  const nextDesktopSlide = () => {
    setActiveDesktopSlide((prev) => (prev + 1) % desktopSlides.length);
  };

  const prevDesktopSlide = () => {
    setActiveDesktopSlide((prev) => (prev - 1 + desktopSlides.length) % desktopSlides.length);
  };

  if (loading || testimonials.length === 0) {
    return null;
  }

  return (
    <section 
      ref={ref}
      id="testimonials" 
      className="py-24 lg:py-32 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary-100/40 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-secondary-100/40 rounded-full blur-[120px]" />

      <div className="container-clinical relative z-10">
        {/* Section header with social proof */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-100 text-primary-700 rounded-full mb-6"
          >
            <Award className="w-4 h-4" />
            <span className="font-semibold">موثوق من آلاف العملاء</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            نتائج عملائنا{' '}
            <span className="bg-gradient-to-l from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              تتحدث عن نفسها
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            اكتشف كيف ساعدت برامجنا الرقمية آلاف العملاء في تحقيق أهدافهم الصحية
          </p>

          {/* Inline stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.05 }}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
              >
                <stat.icon className={`w-6 h-6 mx-auto mb-2 bg-gradient-to-br ${stat.color} bg-clip-text`} style={{ WebkitTextFillColor: 'transparent' }} />
                <div className={`text-2xl font-bold bg-gradient-to-br ${stat.color} bg-clip-text text-transparent mb-1`}>
                  {stat.value}
                </div>
                <div className="text-xs text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mobile carousel - Single image */}
        <div className="block lg:hidden mb-12">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMobileIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100"
              >
                <div className="relative w-full aspect-[3/4]">
                  <Image
                    src={testimonials[activeMobileIndex].imageUrl}
                    alt={testimonials[activeMobileIndex].altText}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 400px"
                    priority={activeMobileIndex === 0}
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <button
              onClick={prevMobileTestimonial}
              className="absolute top-1/2 -translate-y-1/2 -right-4 z-10 p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 border border-gray-100"
              aria-label="السابق"
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
            
            <button
              onClick={nextMobileTestimonial}
              className="absolute top-1/2 -translate-y-1/2 -left-4 z-10 p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 border border-gray-100"
              aria-label="التالي"
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>

            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveMobileIndex(i)}
                  className={`transition-all duration-300 rounded-full ${
                    i === activeMobileIndex 
                      ? 'bg-primary-500 w-8 h-2' 
                      : 'bg-gray-300 w-2 h-2 hover:bg-gray-400'
                  }`}
                  aria-label={`انتقل إلى الشهادة ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Desktop carousel - 3 images per slide */}
        <div className="hidden lg:block mb-16">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDesktopSlide}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="grid grid-cols-3 gap-6"
              >
                {desktopSlides[activeDesktopSlide].map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-primary-200"
                  >
                    <div className="relative w-full aspect-[3/4]">
                      <Image
                        src={testimonial.imageUrl}
                        alt={testimonial.altText}
                        fill
                        className="object-contain group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 1280px) 33vw, 400px"
                        loading={activeDesktopSlide === 0 && index === 0 ? 'eager' : 'lazy'}
                      />
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            {desktopSlides.length > 1 && (
              <>
                <button
                  onClick={prevDesktopSlide}
                  className="absolute top-1/2 -translate-y-1/2 -right-6 z-10 p-4 rounded-full bg-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 border border-gray-100 hover:border-primary-200"
                  aria-label="الشريحة السابقة"
                >
                  <ChevronRight className="w-6 h-6 text-gray-700" />
                </button>
                
                <button
                  onClick={nextDesktopSlide}
                  className="absolute top-1/2 -translate-y-1/2 -left-6 z-10 p-4 rounded-full bg-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 border border-gray-100 hover:border-primary-200"
                  aria-label="الشريحة التالية"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-700" />
                </button>
              </>
            )}

            {/* Dots indicator */}
            {desktopSlides.length > 1 && (
              <div className="flex justify-center gap-3 mt-8">
                {desktopSlides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveDesktopSlide(i)}
                    className={`transition-all duration-300 rounded-full ${
                      i === activeDesktopSlide 
                        ? 'bg-primary-500 w-12 h-3' 
                        : 'bg-gray-300 w-3 h-3 hover:bg-gray-400'
                    }`}
                    aria-label={`انتقل إلى الشريحة ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Trust message with community */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 px-8 py-6 bg-gradient-to-l from-primary-50 via-white to-secondary-50 rounded-2xl border border-primary-100 shadow-lg">
            <div className="flex -space-x-2 rtl:space-x-reverse">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 border-2 border-white flex items-center justify-center text-white text-sm font-bold shadow-md"
                  style={{ zIndex: 5 - i }}
                >
                  {['س', 'أ', 'ن', 'خ', 'ر'][i]}
                </div>
              ))}
            </div>
            <div className="text-center sm:text-right">
              <div className="flex items-center gap-2 mb-1">
                <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                <p className="text-gray-900 font-bold">
                  انضم إلى أكثر من <span className="text-primary-600">+9,000</span> عميل سعيد
                </p>
              </div>
              <p className="text-sm text-gray-600">
                حققوا أهدافهم الصحية وغيروا حياتهم للأفضل
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
