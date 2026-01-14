'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { 
  Eye,
  ArrowLeft,
  Sparkles,
  ZoomIn,
  X
} from 'lucide-react';

interface VisualStory {
  id: string;
  imageUrl: string;
  title: string;
  caption?: string;
  order: number;
  aspectRatio?: string;
}

interface FunnelVisualStoryProps {
  stories: VisualStory[];
  config?: {
    title?: string;
    subtitle?: string;
    ctaText?: string;
    ctaLink?: string;
    layout?: 'grid' | 'masonry' | 'carousel';
    backgroundColor?: string;
  };
}

export default function FunnelVisualStorySection({ stories, config }: FunnelVisualStoryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [selectedImage, setSelectedImage] = useState<VisualStory | null>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  const bgColor = config?.backgroundColor || 'bg-white';
  const layout = config?.layout || 'masonry';

  const scrollToCheckout = () => {
    const checkoutSection = document.getElementById('funnel-checkout');
    if (checkoutSection) {
      checkoutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section 
        ref={sectionRef}
        className={`py-20 lg:py-28 ${bgColor} relative overflow-hidden`}
        id="funnel-visual"
      >
        {/* Animated background */}
        <motion.div 
          className="absolute inset-0 opacity-50"
          style={{ y: backgroundY }}
        >
          <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#7DD6A5]/10 to-transparent blur-3xl" />
          <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-[#286CAF]/10 to-transparent blur-3xl" />
        </motion.div>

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
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7DD6A5]/10 mb-6"
            >
              <Eye className="w-4 h-4 text-[#7DD6A5]" />
              <span className="text-sm font-medium text-[#7DD6A5]">معاينة المحتوى</span>
            </motion.div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              {config?.title || 'شاهد ما بداخل الكتاب'}
            </h2>
            
            {config?.subtitle && (
              <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
                {config.subtitle}
              </p>
            )}
          </motion.div>

          {/* Visual stories grid */}
          <div 
            className={`
              ${layout === 'masonry' ? 'columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6' : ''}
              ${layout === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : ''}
              ${layout === 'carousel' ? 'flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 -mx-4 px-4' : ''}
            `}
          >
            {stories.map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.15, duration: 0.6 }}
                className={`
                  group relative bg-white rounded-2xl overflow-hidden shadow-lg shadow-gray-200/50 
                  border border-gray-100 hover:shadow-xl hover:border-[#7DD6A5]/30 
                  transition-all duration-500 cursor-pointer
                  ${layout === 'masonry' ? 'break-inside-avoid' : ''}
                  ${layout === 'carousel' ? 'flex-shrink-0 w-80 snap-center' : ''}
                `}
                onClick={() => setSelectedImage(story)}
              >
                {/* Image container */}
                <div 
                  className="relative overflow-hidden"
                  style={{ aspectRatio: story.aspectRatio || '4/3' }}
                >
                  <Image
                    src={story.imageUrl}
                    alt={story.caption || story.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Zoom icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-500">
                      <ZoomIn className="w-6 h-6 text-gray-700" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  {story.title && (
                    <h3 className="font-bold text-gray-900 mb-2 line-clamp-1">
                      {story.title}
                    </h3>
                  )}
                  {story.caption && (
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {story.caption}
                    </p>
                  )}
                </div>

                {/* Order badge */}
                <div className="absolute top-4 right-4">
                  <div className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                    <span className="text-sm font-bold text-gray-700">{story.order}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          {config?.ctaText && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-center mt-12"
            >
              <button
                onClick={config.ctaLink ? undefined : scrollToCheckout}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#7DD6A5] to-[#5BC389] text-white font-bold rounded-full shadow-lg shadow-[#7DD6A5]/30 hover:shadow-xl hover:shadow-[#7DD6A5]/40 hover:-translate-y-1 transition-all duration-300"
              >
                <Sparkles className="w-5 h-5" />
                <span>{config.ctaText}</span>
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative max-w-4xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 left-0 text-white/80 hover:text-white transition-colors flex items-center gap-2"
            >
              <X className="w-5 h-5" />
              <span className="text-sm">إغلاق</span>
            </button>

            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden bg-gray-900 shadow-2xl">
              <Image
                src={selectedImage.imageUrl}
                alt={selectedImage.caption || selectedImage.title}
                width={1200}
                height={800}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
              
              {/* Caption */}
              {(selectedImage.title || selectedImage.caption) && (
                <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  {selectedImage.title && (
                    <h3 className="text-xl font-bold text-white mb-2">{selectedImage.title}</h3>
                  )}
                  {selectedImage.caption && (
                    <p className="text-white/80">{selectedImage.caption}</p>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
