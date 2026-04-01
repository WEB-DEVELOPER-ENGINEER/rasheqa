'use client';

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { 
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  MapPin
} from 'lucide-react';
import type { FunnelTestimonial } from '@/types/funnel';

interface FunnelTestimonialsProps {
  testimonials: FunnelTestimonial[];
  config?: {
    title?: string;
    subtitle?: string;
    layout?: 'carousel' | 'grid' | 'masonry';
    autoPlay?: boolean;
    autoPlayInterval?: number;
    backgroundColor?: string;
    accentColor?: string;
  };
}

interface TestimonialCardProps {
  testimonial: FunnelTestimonial;
  index?: number;
  accentColor: string;
}

function renderStars(rating: number) {
  return Array.from({ length: 5 }).map((_, i) => (
    <Star 
      key={i} 
      className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
    />
  ));
}

function TestimonialCard({ testimonial, index, accentColor }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index ? 0.3 + index * 0.1 : 0, duration: 0.6 }}
      className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg shadow-gray-200/50 border border-gray-100 hover:shadow-xl transition-shadow duration-500"
    >
      {/* Quote icon */}
      <div 
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
        style={{ backgroundColor: `${accentColor}15` }}
      >
        <Quote className="w-6 h-6" style={{ color: accentColor }} />
      </div>

      {/* Rating */}
      {testimonial.rating && (
        <div className="flex gap-1 mb-4">
          {renderStars(testimonial.rating)}
        </div>
      )}

      {/* Quote */}
      <blockquote className="text-gray-700 text-lg leading-relaxed mb-6">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
        {testimonial.avatar ? (
          <div className="relative w-12 h-12 rounded-full overflow-hidden">
            <Image
              src={testimonial.avatar}
              alt={testimonial.name}
              fill
              className="object-cover"
            />
          </div>
        ) : (
          <div 
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
            style={{ backgroundColor: accentColor }}
          >
            {testimonial.name.charAt(0)}
          </div>
        )}
        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
            {testimonial.verified && (
              <ShieldCheck className="w-4 h-4 text-green-500" />
            )}
          </div>
          {testimonial.location && (
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <MapPin className="w-3 h-3" />
              <span>{testimonial.location}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function FunnelTestimonials({ testimonials, config }: FunnelTestimonialsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const bgColor = config?.backgroundColor || 'bg-gray-50';
  const accentColor = config?.accentColor || '#7DD6A5';
  const layout = config?.layout || 'carousel';
  const autoPlay = config?.autoPlay ?? true;
  const autoPlayInterval = config?.autoPlayInterval || 5000;

  const nextTestimonial = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prevTestimonial = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    if (!autoPlay || layout !== 'carousel') return;
    
    const interval = setInterval(nextTestimonial, autoPlayInterval);
    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, layout, nextTestimonial]);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    })
  };

  return (
    <section 
      ref={sectionRef}
      className={`py-20 lg:py-28 ${bgColor} relative overflow-hidden`}
      id="funnel-testimonials"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-30"
          style={{ background: `radial-gradient(circle, ${accentColor}40, transparent 70%)` }}
        />
        <div 
          className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #286CAF40, transparent 70%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ backgroundColor: `${accentColor}15` }}
          >
            <Star className="w-4 h-4" style={{ color: accentColor }} />
            <span className="text-sm font-medium" style={{ color: accentColor }}>
              آراء العملاء
            </span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {config?.title || 'ماذا قال عملاؤنا؟'}
          </h2>
          
          {config?.subtitle && (
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              {config.subtitle}
            </p>
          )}
        </motion.div>

        {/* Carousel layout */}
        {layout === 'carousel' && (
          <div className="relative max-w-4xl mx-auto">
            {/* Navigation buttons */}
            <button
              onClick={prevTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16 z-10 w-12 h-12 rounded-full bg-white shadow-lg shadow-gray-200/50 border border-gray-100 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:shadow-xl transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 z-10 w-12 h-12 rounded-full bg-white shadow-lg shadow-gray-200/50 border border-gray-100 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:shadow-xl transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Testimonial slider */}
            <div className="overflow-hidden rounded-2xl">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                >
                  <TestimonialCard 
                    testimonial={testimonials[currentIndex]} 
                    accentColor={accentColor}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${index === currentIndex ? 'w-8' : 'w-2.5 bg-gray-300 hover:bg-gray-400'}`}
                  style={index === currentIndex ? { backgroundColor: accentColor } : {}}
                />
              ))}
            </div>
          </div>
        )}

        {/* Grid layout */}
        {layout === 'grid' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard 
                key={index} 
                testimonial={testimonial} 
                index={index} 
                accentColor={accentColor}
              />
            ))}
          </div>
        )}

        {/* Masonry layout */}
        {layout === 'masonry' && (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="break-inside-avoid">
                <TestimonialCard 
                  testimonial={testimonial} 
                  index={index} 
                  accentColor={accentColor}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
