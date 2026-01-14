'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Heart,
  Brain,
  Zap,
  Shield,
  Target,
  Clock,
  TrendingUp,
  Leaf,
  Star,
  CheckCircle2,
  Sparkles,
  LucideIcon
} from 'lucide-react';
import type { FunnelBenefit } from '@/types/funnel';

interface FunnelBenefitsProps {
  benefits: FunnelBenefit[];
  config?: {
    title?: string;
    subtitle?: string;
    layout?: 'grid' | 'list' | 'cards';
    showNumbers?: boolean;
    accentColor?: string;
    backgroundColor?: string;
  };
}

const iconMap: Record<string, LucideIcon> = {
  'heart': Heart,
  'brain': Brain,
  'zap': Zap,
  'shield': Shield,
  'target': Target,
  'clock': Clock,
  'trending': TrendingUp,
  'leaf': Leaf,
  'star': Star,
  'check': CheckCircle2,
};

export default function FunnelBenefits({ benefits, config }: FunnelBenefitsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const accentColor = config?.accentColor || '#7DD6A5';
  const bgColor = config?.backgroundColor || 'bg-gradient-to-b from-white to-gray-50';
  const layout = config?.layout || 'grid';

  const getIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName.toLowerCase()] || CheckCircle2;
    return IconComponent;
  };

  return (
    <section 
      ref={sectionRef}
      className={`py-20 lg:py-28 ${bgColor} relative overflow-hidden`}
      id="funnel-benefits"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 0.5, scale: 1 } : {}}
          transition={{ duration: 1.5 }}
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl"
          style={{ background: `radial-gradient(circle, ${accentColor}30, transparent 70%)` }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 0.3, scale: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, #286CAF30, transparent 70%)' }}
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
            <Sparkles className="w-4 h-4" style={{ color: accentColor }} />
            <span className="text-sm font-medium" style={{ color: accentColor }}>
              الفوائد والمميزات
            </span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            {config?.title || 'لماذا ستحب هذا المنتج؟'}
          </h2>
          
          {config?.subtitle && (
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              {config.subtitle}
            </p>
          )}
        </motion.div>

        {/* Benefits - Grid layout */}
        {layout === 'grid' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = getIcon(benefit.icon);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                  className="group relative bg-white rounded-2xl p-6 lg:p-8 shadow-lg shadow-gray-200/50 border border-gray-100 hover:border-transparent hover:shadow-xl transition-all duration-500"
                >
                  {/* Number badge (optional) */}
                  {config?.showNumbers && (
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-sm font-bold shadow-lg">
                      {index + 1}
                    </div>
                  )}

                  {/* Icon */}
                  <div 
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-500"
                    style={{ backgroundColor: `${accentColor}15` }}
                  >
                    <IconComponent className="w-7 h-7" style={{ color: accentColor }} />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>

                  {/* Hover gradient */}
                  <div 
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                    style={{ 
                      background: `linear-gradient(135deg, ${accentColor}05, ${accentColor}10)`,
                      boxShadow: `0 0 0 1px ${accentColor}30`
                    }}
                  />
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Benefits - List layout */}
        {layout === 'list' && (
          <div className="max-w-3xl mx-auto space-y-4">
            {benefits.map((benefit, index) => {
              const IconComponent = getIcon(benefit.icon);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                  className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-md shadow-gray-200/50 border border-gray-100"
                >
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${accentColor}15` }}
                  >
                    <IconComponent className="w-6 h-6" style={{ color: accentColor }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Benefits - Cards layout (large featured cards) */}
        {layout === 'cards' && (
          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = getIcon(benefit.icon);
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, rotateX: 10 }}
                  animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.15, duration: 0.8 }}
                  className={`group relative overflow-hidden rounded-3xl p-8 lg:p-10 ${isEven ? 'bg-gradient-to-br from-gray-900 to-gray-800' : 'bg-white shadow-xl shadow-gray-200/50 border border-gray-100'}`}
                >
                  {/* Background decoration */}
                  <div 
                    className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-30"
                    style={{ 
                      background: isEven 
                        ? `radial-gradient(circle, ${accentColor}, transparent 70%)` 
                        : 'radial-gradient(circle, #286CAF30, transparent 70%)' 
                    }}
                  />

                  <div className="relative z-10">
                    {/* Icon */}
                    <div 
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${isEven ? 'bg-white/10' : ''}`}
                      style={!isEven ? { backgroundColor: `${accentColor}15` } : {}}
                    >
                      <IconComponent 
                        className="w-8 h-8" 
                        style={{ color: isEven ? 'white' : accentColor }} 
                      />
                    </div>

                    {/* Content */}
                    <h3 className={`text-2xl font-bold mb-4 ${isEven ? 'text-white' : 'text-gray-900'}`}>
                      {benefit.title}
                    </h3>
                    <p className={`text-lg leading-relaxed ${isEven ? 'text-gray-300' : 'text-gray-600'}`}>
                      {benefit.description}
                    </p>

                    {/* Number */}
                    <div className={`absolute bottom-8 left-8 text-8xl font-black opacity-10 ${isEven ? 'text-white' : 'text-gray-900'}`}>
                      {String(index + 1).padStart(2, '0')}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
