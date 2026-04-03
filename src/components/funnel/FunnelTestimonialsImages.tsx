'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Star, ChevronRight, ChevronLeft } from 'lucide-react';
import type { TestimonialImage } from '@/types/funnel';

interface FunnelTestimonialsImagesProps {
  images: TestimonialImage[];
  config?: {
    title?: string;
    subtitle?: string;
    showStats?: boolean;
    backgroundColor?: string;
  };
}

export default function FunnelTestimonialsImages({ 
  images, 
  config 
}: FunnelTestimonialsImagesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);

  // Don't render if no images
  if (!images || images.length === 0) {
    return null;
  }

  // Sort images by order
  const sortedImages = [...images].sort((a, b) => a.order - b.order);

  const bgColor = config?.backgroundColor || 'bg-gray-50';
  const title = config?.title || 'آراء العملاء';
  const subtitle = config?.subtitle;

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % sortedImages.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + sortedImages.length) % sortedImages.length);
  };

  return (
    <section 
      ref={sectionRef}
      className={`py-20 lg:py-28 ${bgColor} relative overflow-hidden`}
      id="funnel-testimonials-images"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-30"
          style={{ background: 'radial-gradient(circle, #7DD6A540, transparent 70%)' }}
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
            style={{ backgroundColor: '#7DD6A515' }}
          >
            <Star className="w-4 h-4" style={{ color: '#7DD6A5' }} />
            <span className="text-sm font-medium" style={{ color: '#7DD6A5' }}>
              {title}
            </span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {title}
          </h2>
          
          {subtitle && (
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}
        </motion.div>

        {/* Mobile carousel */}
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
                  src={sortedImages[activeIndex].url}
                  alt={sortedImages[activeIndex].alt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority={activeIndex === 0}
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
                {sortedImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === activeIndex ? 'bg-[#7DD6A5] w-6' : 'bg-gray-300'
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

        {/* Desktop grid - 3 columns for 3 images */}
        {sortedImages.length === 3 && (
          <div className="hidden lg:grid grid-cols-3 gap-6">
            {sortedImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
                className="group bg-white rounded-2xl overflow-hidden relative shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#7DD6A5]/30"
              >
                <div className="relative w-full aspect-[3/4]">
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    priority={index === 0}
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Desktop grid - 2 columns for 4-5 images */}
        {(sortedImages.length === 4 || sortedImages.length === 5) && (
          <>
            <div className="hidden lg:grid grid-cols-3 gap-6 mb-6">
              {sortedImages.slice(0, 3).map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
                  className="group bg-white rounded-2xl overflow-hidden relative shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#7DD6A5]/30"
                >
                  <div className="relative w-full aspect-[3/4]">
                    <Image
                      src={image.url}
                      alt={image.alt}
                      fill
                      className="object-contain group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 1024px) 50vw, 33vw"
                      priority={index === 0}
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="hidden lg:grid grid-cols-2 gap-6 max-w-4xl mx-auto">
              {sortedImages.slice(3).map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.08 }}
                  className="group bg-white rounded-2xl overflow-hidden relative shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#7DD6A5]/30"
                >
                  <div className="relative w-full aspect-[3/4]">
                    <Image
                      src={image.url}
                      alt={image.alt}
                      fill
                      className="object-contain group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 1024px) 50vw, 40vw"
                      loading="lazy"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {/* Desktop grid - fallback for other counts */}
        {sortedImages.length !== 3 && sortedImages.length !== 4 && sortedImages.length !== 5 && (
          <div className="hidden lg:grid grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
                className="group bg-white rounded-2xl overflow-hidden relative shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#7DD6A5]/30"
              >
                <div className="relative w-full aspect-[3/4]">
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    priority={index === 0}
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
