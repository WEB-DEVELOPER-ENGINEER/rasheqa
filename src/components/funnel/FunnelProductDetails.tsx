'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  FileText, 
  BookOpen, 
  Clock, 
  Languages, 
  Smartphone, 
  Download,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

interface ProductSpec {
  icon: React.ReactNode;
  label: string;
  value: string;
}

interface FunnelProductDetailsProps {
  product: {
    nameAr: string;
    descriptionAr: string;
    shortDescAr: string;
    pageCount?: number;
    format?: string;
    language?: string;
    benefitsListAr?: string[];
    whoItsForAr?: string[] | string;
  };
  config?: {
    title?: string;
    subtitle?: string;
    showSpecs?: boolean;
    showBenefitsList?: boolean;
    showWhoItsFor?: boolean;
    customSpecs?: Array<{
      label: string;
      value: string;
      icon: string;
    }>;
    backgroundColor?: string;
    accentColor?: string;
  };
}

const iconMap: Record<string, React.ReactNode> = {
  'file': <FileText className="w-5 h-5" />,
  'book': <BookOpen className="w-5 h-5" />,
  'clock': <Clock className="w-5 h-5" />,
  'language': <Languages className="w-5 h-5" />,
  'device': <Smartphone className="w-5 h-5" />,
  'download': <Download className="w-5 h-5" />,
};

export default function FunnelProductDetails({ product, config }: FunnelProductDetailsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const defaultSpecs: ProductSpec[] = [
    { icon: <FileText className="w-5 h-5" />, label: 'الصيغة', value: product.format || 'PDF' },
    { icon: <BookOpen className="w-5 h-5" />, label: 'عدد الصفحات', value: product.pageCount ? `${product.pageCount} صفحة` : 'متعدد الصفحات' },
    { icon: <Languages className="w-5 h-5" />, label: 'اللغة', value: product.language || 'العربية' },
    { icon: <Smartphone className="w-5 h-5" />, label: 'التوافق', value: 'جميع الأجهزة' },
    { icon: <Download className="w-5 h-5" />, label: 'التسليم', value: 'فوري عبر الإيميل' },
    { icon: <Clock className="w-5 h-5" />, label: 'الوصول', value: 'مدى الحياة' },
  ];

  const specs = config?.customSpecs 
    ? config.customSpecs.map(s => ({
        icon: iconMap[s.icon] || <FileText className="w-5 h-5" />,
        label: s.label,
        value: s.value
      }))
    : defaultSpecs;

  const benefitsList = product.benefitsListAr || [];
  const whoItsFor = Array.isArray(product.whoItsForAr) 
    ? product.whoItsForAr 
    : product.whoItsForAr 
      ? [product.whoItsForAr] 
      : [];

  const bgColor = config?.backgroundColor || 'bg-gray-50';
  const accentColor = config?.accentColor || '#7DD6A5';

  return (
    <section 
      ref={sectionRef}
      className={`py-20 lg:py-28 ${bgColor} relative overflow-hidden`}
      id="funnel-details"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div 
          className="absolute top-0 left-0 w-96 h-96 rounded-full blur-3xl"
          style={{ background: `linear-gradient(135deg, ${accentColor}20, transparent)` }}
        />
        <div 
          className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl"
          style={{ background: `linear-gradient(135deg, #286CAF20, transparent)` }}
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
              تفاصيل المنتج
            </span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {config?.title || `ماذا يتضمن ${product.nameAr}؟`}
          </h2>
          
          {config?.subtitle && (
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              {config.subtitle}
            </p>
          )}
        </motion.div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left column - Description & Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="space-y-8"
          >
            {/* Description card */}
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-xl shadow-gray-200/50 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">وصف المنتج</h3>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                {product.descriptionAr || product.shortDescAr}
              </p>
            </div>

            {/* Benefits list */}
            {config?.showBenefitsList !== false && benefitsList.length > 0 && (
              <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-xl shadow-gray-200/50 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6">ماذا ستحصل عليه؟</h3>
                <ul className="space-y-4">
                  {benefitsList.map((benefit, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div 
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ backgroundColor: `${accentColor}15` }}
                      >
                        <CheckCircle2 className="w-4 h-4" style={{ color: accentColor }} />
                      </div>
                      <span className="text-gray-700">{benefit}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            {/* Who is it for */}
            {config?.showWhoItsFor !== false && whoItsFor.length > 0 && (
              <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-xl shadow-gray-200/50 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6">لمن هذا المنتج؟</h3>
                <ul className="space-y-4">
                  {whoItsFor.map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <div 
                        className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ backgroundColor: '#286CAF15' }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#286CAF]" />
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>

          {/* Right column - Specs grid */}
          {config?.showSpecs !== false && (
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-xl shadow-gray-200/50 border border-gray-100 sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-6">مواصفات المنتج</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  {specs.map((spec, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-gray-200 transition-colors"
                    >
                      <div 
                        className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                        style={{ backgroundColor: `${accentColor}15` }}
                      >
                        <span style={{ color: accentColor }}>{spec.icon}</span>
                      </div>
                      <p className="text-sm text-gray-500 mb-1">{spec.label}</p>
                      <p className="font-semibold text-gray-900">{spec.value}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Guarantee badge */}
                <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-green-800">ضمان الجودة</p>
                      <p className="text-sm text-green-600">محتوى موثوق من متخصصين</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
