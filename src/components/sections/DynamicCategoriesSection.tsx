'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowLeft,
  Sparkles,
  CheckCircle,
  Star,
  BookOpen,
  Scale,
  Heart,
  Utensils,
  Zap,
  Leaf,
  Apple,
  Salad,
  Dumbbell,
  Brain,
  LucideIcon
} from 'lucide-react';
import { Section } from '@/types';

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

// Map icon names to Lucide icons
const iconMap: Record<string, LucideIcon> = {
  Scale,
  Heart,
  Utensils,
  Zap,
  Leaf,
  BookOpen,
  Apple,
  Salad,
  Dumbbell,
  Brain,
};

interface DynamicCategoriesSectionProps {
  sections: Section[];
}

function CategoryCard({ section, index }: { section: Section; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = section.iconName ? iconMap[section.iconName] || BookOpen : BookOpen;
  const featuresListAr = section.featuresListAr as string[] | null;
  const productsCount = section._count?.products || 0;

  // Generate color classes from hex colors
  const gradientStyle = section.gradientFrom && section.gradientTo
    ? { background: `linear-gradient(135deg, ${section.gradientFrom}, ${section.gradientTo})` }
    : { background: 'linear-gradient(135deg, var(--primary-400), var(--primary-600))' };

  const iconBgColor = section.bgColor || '#EEF8F3';
  const iconTextColor = section.gradientTo || '#3DAF77';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Popular badge */}
      {section.badgeText && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -top-3 right-4 z-10"
        >
          <span 
            className="inline-flex items-center gap-1 px-3 py-1 text-white text-xs font-bold rounded-full shadow-lg"
            style={{ backgroundColor: section.badgeColor || '#F59E0B' }}
          >
            <Star className="w-3 h-3 fill-current" />
            {section.badgeText}
          </span>
        </motion.div>
      )}

      <Link href={`/sections/${section.slug}`} className="block h-full">
        <div className={`
          relative h-full rounded-2xl border overflow-hidden transition-all duration-500
          ${isHovered 
            ? 'border-transparent shadow-2xl -translate-y-2' 
            : 'border-gray-100 shadow-sm bg-white'
          }
        `}>
          {/* Background gradient on hover */}
          <motion.div
            initial={false}
            animate={{ opacity: isHovered ? 0.05 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
            style={gradientStyle}
          />

          {/* Card content */}
          <div className="relative p-6 flex flex-col h-full bg-white">
            {/* Icon with animated background */}
            <div className="relative mb-5">
              <motion.div
                animate={{ 
                  scale: isHovered ? 1.1 : 1,
                  rotate: isHovered ? 5 : 0
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: iconBgColor }}
              >
                <Icon className="w-8 h-8" style={{ color: iconTextColor }} />
              </motion.div>
              
              {/* Products count badge */}
              {section.showProductCount && (
                <div 
                  className="absolute -bottom-1 -left-1 w-7 h-7 rounded-full flex items-center justify-center border-2 border-white"
                  style={{ backgroundColor: iconBgColor }}
                >
                  <span className="text-xs font-bold" style={{ color: iconTextColor }}>
                    {productsCount}
                  </span>
                </div>
              )}
            </div>

            {/* Title */}
            <h3 
              className="text-xl font-bold mb-3 transition-colors duration-300"
              style={{ color: isHovered ? iconTextColor : '#111827' }}
            >
              {section.nameAr}
            </h3>

            {/* Description */}
            {section.descriptionAr && (
              <p className="text-gray-600 leading-relaxed mb-5 flex-grow line-clamp-3">
                {section.descriptionAr}
              </p>
            )}

            {/* Features */}
            {featuresListAr && featuresListAr.length > 0 && (
              <div className="space-y-2 mb-6">
                {featuresListAr.slice(0, 3).map((feature, featureIndex) => (
                  <motion.div 
                    key={featureIndex} 
                    className="flex items-center gap-2"
                    animate={{ x: isHovered ? 4 : 0 }}
                    transition={{ duration: 0.3, delay: featureIndex * 0.05 }}
                  >
                    <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: iconTextColor }} />
                    <span className="text-sm text-gray-600">{feature}</span>
                  </motion.div>
                ))}
              </div>
            )}

            {/* CTA with arrow animation */}
            <div 
              className="inline-flex items-center gap-2 font-semibold text-sm mt-auto"
              style={{ color: iconTextColor }}
            >
              <span>تصفح البرامج</span>
              <motion.div
                animate={{ x: isHovered ? -6 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ArrowLeft className="w-4 h-4" />
              </motion.div>
            </div>
          </div>

          {/* Bottom accent line on hover */}
          <motion.div
            initial={false}
            animate={{ scaleX: isHovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            className="absolute bottom-0 left-0 right-0 h-1 origin-right"
            style={gradientStyle}
          />
        </div>
      </Link>
    </motion.div>
  );
}

export default function DynamicCategoriesSection({ sections }: DynamicCategoriesSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  if (sections.length === 0) {
    return null;
  }

  return (
    <section 
      ref={ref}
      id="categories" 
      className="py-24 lg:py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-100/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-100/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      <div className="container-clinical relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-l from-primary-100 to-secondary-100 text-primary-700 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span className="font-semibold">تصنيفات متنوعة</span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            اختر المسار الذي{' '}
            <span className="bg-gradient-to-l from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              يناسبك
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            مجموعة متنوعة من البرامج والأدلة الرقمية المصممة بعناية 
            لتلبية احتياجاتك الصحية المختلفة
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {sections.map((section, index) => (
            <CategoryCard key={section.id} section={section} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-4">
            لا تعرف من أين تبدأ؟
          </p>
          <button 
            onClick={() => scrollToSection('programs')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-l from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold rounded-xl transition-all duration-300 shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>تصفح جميع البرامج</span>
            <ArrowLeft className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
