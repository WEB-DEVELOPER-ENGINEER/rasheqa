'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronRight, ChevronLeft, Award, TrendingDown } from 'lucide-react';

const testimonials = [
  {
    name: 'سارة المحمد',
    result: 'خسرت 15 كيلو',
    duration: '3 أشهر',
    content: 'برنامج رائع ومفصل! المعلومات واضحة وسهلة التطبيق. خسرت 25 كيلو خلال 3 أشهر بفضل هذا البرنامج. أنصح الجميع به.',
    rating: 5,
    verified: true,
    program: 'الحمية المائية',
  },
  {
    name: 'أحمد العلي',
    result: 'تحسن نمط حياتي',
    duration: 'شهرين',
    content: 'أفضل استثمار في صحتي! المحتوى علمي وموثق، والوصفات لذيذة وصحية. أنصح الجميع بشراء هذا البرنامج.',
    rating: 5,
    verified: true,
    program: 'حمية الطوارئ',
  },
  {
    name: 'نورة القحطاني',
    result: 'خسرت 10 كيلو',
    duration: '6 أسابيع',
    content: 'التحميل كان فوري والملف منظم بشكل ممتاز. أعجبني جدًا قسم الوصفات والجداول الأسبوعية. نتائج مذهلة!',
    rating: 5,
    verified: true,
    program: 'الحمية السلوكية',
  },
  {
    name: 'خالد الشمري',
    result: 'تحسن الأداء الرياضي',
    duration: 'شهر',
    content: 'البرنامج ساعدني في فهم التغذية الصحيحة للرياضيين. النتائج كانت واضحة خلال شهر واحد فقط!',
    rating: 5,
    verified: true,
    program: 'كتيب القرنفل',
  },
  {
    name: 'ريم السالم',
    result: 'صحة أفضل للعائلة',
    duration: 'شهرين',
    content: 'وجدت وصفات صحية سهلة وسريعة التحضير. الآن كل العائلة تستمتع بوجبات صحية ولذيذة.',
    rating: 5,
    verified: true,
    program: 'تكميم بلا تكميم',
  },
  {
    name: 'محمد الدوسري',
    result: 'خسر 20 كيلو',
    duration: '4 أشهر',
    content: 'ضمان الاسترجاع أعطاني الثقة للشراء، والنتيجة فاقت توقعاتي! برنامج شامل ومتكامل.',
    rating: 5,
    verified: true,
    program: 'الحمية المائية',
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section 
      ref={ref}
      id="testimonials" 
      className="py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-primary-100/40 rounded-full blur-[120px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-secondary-100/40 rounded-full blur-[120px] -translate-y-1/2" />

      <div className="container-clinical relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-100 text-primary-700 rounded-full mb-6"
          >
            <Award className="w-4 h-4" />
            <span className="font-semibold">قصص نجاح حقيقية</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            نتائج عملائنا{' '}
            <span className="bg-gradient-to-l from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              تتحدث
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 leading-relaxed">
            اكتشف كيف ساعدت برامجنا الرقمية آلاف العملاء في تحقيق أهدافهم الصحية
          </p>
        </motion.div>

        {/* Featured testimonial - Mobile carousel */}
        <div className="lg:hidden mb-12">
          <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                {/* Quote icon */}
                <Quote className="w-10 h-10 text-primary-200 mb-4" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  &ldquo;{testimonials[activeIndex].content}&rdquo;
                </p>

                {/* Result badge */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    <TrendingDown className="w-4 h-4" />
                    {testimonials[activeIndex].result}
                  </div>
                  <span className="text-gray-500 text-sm">
                    في {testimonials[activeIndex].duration}
                  </span>
                </div>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white font-bold text-xl">
                    {testimonials[activeIndex].name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonials[activeIndex].name}</h4>
                    <p className="text-sm text-primary-600">{testimonials[activeIndex].program}</p>
                  </div>
                  {testimonials[activeIndex].verified && (
                    <div className="mr-auto px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                      ✓ موثق
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100">
              <button
                onClick={prevTestimonial}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                aria-label="السابق"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === activeIndex ? 'bg-primary-500 w-6' : 'bg-gray-300'
                    }`}
                    aria-label={`انتقل إلى الشهادة ${i + 1}`}
                  />
                ))}
              </div>
              
              <button
                onClick={nextTestimonial}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                aria-label="التالي"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Testimonials grid - Desktop */}
        <div className="hidden lg:grid grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
              className="group bg-white rounded-2xl p-8 relative shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-primary-100"
            >
              {/* Quote icon */}
              <div className="absolute top-6 left-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-12 h-12 text-primary-500" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 leading-relaxed mb-6 relative z-10">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Result badge */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                  <TrendingDown className="w-3 h-3" />
                  {testimonial.result}
                </div>
                <span className="text-gray-500 text-xs">
                  في {testimonial.duration}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-primary-600">{testimonial.program}</p>
                </div>
                {testimonial.verified && (
                  <div className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                    ✓ موثق
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-l from-primary-50 to-secondary-50 rounded-2xl border border-primary-100">
            <div className="flex -space-x-2 rtl:space-x-reverse">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-secondary-500 border-2 border-white flex items-center justify-center text-white text-sm font-bold"
                  style={{ zIndex: 4 - i }}
                >
                  {['س', 'أ', 'ن', 'خ'][i]}
                </div>
              ))}
            </div>
            <div className="text-right">
              <p className="text-gray-600">
                انضم إلى أكثر من{' '}
                <span className="text-primary-600 font-bold">+9,000</span>{' '}
                عميل سعيد
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
