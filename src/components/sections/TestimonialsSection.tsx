'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Star, Quote, ChevronRight, ChevronLeft, Award, TrendingDown, Users, Download, Heart } from 'lucide-react';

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
  const [activeIndex, setActiveIndex] = useState(0);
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

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  if (loading || testimonials.length === 0) {
    return null; // Or a loading skeleton
  }

  // Debug: Log testimonials in browser console
  if (typeof window !== 'undefined') {
    console.log('TestimonialsSection render:', {
      testimonialCount: testimonials.length,
      testimonials: testimonials.map(t => ({ id: t.id, url: t.imageUrl })),
      isInView,
    });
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

        {/* Featured testimonial - Mobile carousel */}
        <div className="lg:hidden mb-12">
          <div className="relative bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="relative w-full aspect-[3/4]"
              >
                <Image
                  src={testimonials[activeIndex].imageUrl}
                  alt={testimonials[activeIndex].altText}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority={activeIndex === 0}
                  unoptimized
                />
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between px-8 py-6 bg-white">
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
        <div className="hidden lg:grid grid-cols-3 gap-6 mb-8">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
              className="group bg-white rounded-2xl overflow-hidden relative shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-primary-100"
            >
              <div className="relative w-full aspect-[3/4]">
                <Image
                  src={testimonial.imageUrl}
                  alt={testimonial.altText}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  unoptimized
                />
                {/* Debug overlay */}
                <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {index + 1}: {testimonial.imageUrl.split('/').pop()}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional testimonials row - Desktop */}
        <div className="hidden lg:grid grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
          {testimonials.slice(3, 6).map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.08 }}
              className="group bg-white rounded-2xl overflow-hidden relative shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-primary-100"
            >
              <div className="relative w-full aspect-[3/4]">
                <Image
                  src={testimonial.imageUrl}
                  alt={testimonial.altText}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 50vw, 40vw"
                  unoptimized
                />
                {/* Debug overlay */}
                <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {index + 4}: {testimonial.imageUrl.split('/').pop()}
                </div>
              </div>
            </motion.div>
          ))}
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
