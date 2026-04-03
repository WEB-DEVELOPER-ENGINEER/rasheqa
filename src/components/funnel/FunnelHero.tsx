'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Pause, ShoppingCart } from 'lucide-react';
import type { FunnelProduct, ProductFunnel } from '@/types/funnel';

interface FunnelHeroProps {
  funnel: ProductFunnel;
  product: FunnelProduct;
  onCtaClick: () => void;
}

export default function FunnelHero({ funnel, product, onCtaClick }: FunnelHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // heroImages can be array of objects {url, alt} or array of strings (backward compatibility)
  const heroImageUrls = funnel.heroImages || [];
  const images = heroImageUrls.length > 0 
    ? heroImageUrls.map((img: any) => 
        typeof img === 'string' 
          ? { url: img, alt: product.nameAr }
          : img
      )
    : (product.coverImageUrl ? [{ url: product.coverImageUrl, alt: product.nameAr }] : []);
    
  const headline = funnel.heroHeadline || product.nameAr;
  const subheadline = funnel.heroSubheadline || product.taglineAr || product.shortDescAr;
  const ctaText = funnel.heroCtaText || 'اطلب الآن';

  // Auto-advance carousel
  useEffect(() => {
    if (!isAutoPlaying || images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, images.length]);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.priceAmount;
  const discountPercent = hasDiscount
    ? Math.round((1 - product.priceAmount / product.compareAtPrice!) * 100)
    : 0;

  return (
    <section
      ref={containerRef}
      aria-label={headline}
      className="relative min-h-[100svh] flex items-center overflow-hidden"
    >
      {/* Background - decorative */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
        aria-hidden="true"
        role="presentation"
      >
        {funnel.heroBgType === 'image' && funnel.heroBgValue ? (
          <Image
            src={funnel.heroBgValue}
            alt=""
            fill
            className="object-cover"
            priority
          />
        ) : funnel.heroBgType === 'video' && funnel.heroBgValue ? (
          <video
            src={funnel.heroBgValue}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />
        )}

        {/* Very dark overlay for maximum text contrast */}
        <div className="absolute inset-0 bg-black/95" />

        {/* Animated gradient orbs - reduced opacity */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl animate-pulse-slow animation-delay-2000" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="container-clinical relative z-10 py-20 lg:py-32"
      >
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1 text-center lg:text-right"
          >
            {/* Discount badge */}
            {hasDiscount && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-full mb-6 shadow-lg"
              >
                <span className="text-lg">🔥</span>
                <span>خصم {discountPercent}%</span>
              </motion.div>
            )}

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="funnel-hero-text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight"
              style={{ 
                textShadow: '0 2px 20px rgba(0,0,0,0.9), 0 4px 40px rgba(0,0,0,0.7)' 
              }}
            >
              {headline}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="funnel-hero-text-white text-xl sm:text-2xl mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0"
              style={{ 
                textShadow: '0 2px 12px rgba(0,0,0,0.8)' 
              }}
            >
              {subheadline}
            </motion.p>

            {/* Price */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="flex items-center justify-center lg:justify-start gap-4 mb-8"
            >
              <span className="text-5xl sm:text-6xl font-bold text-white">
                {new Intl.NumberFormat('ar-EG').format(product.priceAmount)}
              </span>
              <span className="text-2xl text-gray-400">جنيه</span>
              {hasDiscount && (
                <span className="text-xl text-gray-500 line-through">
                  {new Intl.NumberFormat('ar-EG').format(product.compareAtPrice!)}
                </span>
              )}
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.7 }}
            >
              <button
                onClick={onCtaClick}
                className="group relative inline-flex items-center gap-3 px-10 py-5 bg-[rgb(45,140,95)] hover:bg-[rgb(35,120,80)] text-white font-bold text-xl rounded-2xl shadow-2xl shadow-[rgb(45,140,95)]/30 transition-all duration-300 hover:scale-105 hover:shadow-[rgb(45,140,95)]/50"
              >
                <ShoppingCart className="w-6 h-6 transition-transform group-hover:-translate-x-1" />
                <span>{ctaText}</span>

                {/* Shine effect */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </div>
              </button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.7 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mt-8 text-gray-400 text-sm"
            >
              <div className="flex items-center gap-2">
                <span className="text-primary-400">✓</span>
                <span>ضمان 30 يوم</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary-400">✓</span>
                <span>تحميل فوري</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary-400">✓</span>
                <span>دعم متواصل</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Image Carousel */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative aspect-[4/3] max-w-lg mx-auto">
              {/* Main image container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl shadow-black/50 bg-gray-800">
                <AnimatePresence mode="wait">
                  {images[currentSlide] && (
                    <motion.div
                      key={currentSlide}
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={images[currentSlide].url}
                        alt={images[currentSlide].alt || product.nameAr}
                        fill
                        className="object-cover"
                        priority={currentSlide === 0}
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>

              {/* Carousel controls */}
              {images.length > 1 && (
                <>
                  {/* Navigation arrows */}
                  <button
                    onClick={prevSlide}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>

                  {/* Dots */}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
                    {images.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`w-2 h-2 rounded-full transition-all ${idx === currentSlide
                            ? 'w-8 bg-primary-500'
                            : 'bg-white/30 hover:bg-white/50'
                          }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>

                  {/* Play/Pause button */}
                  <button
                    onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
                    aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
                  >
                    {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                </>
              )}

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary-500/30 to-primary-600/30 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-secondary-500/30 to-secondary-600/30 rounded-full blur-2xl" />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2"
        >
          <motion.div className="w-1 h-2 bg-white/50 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
