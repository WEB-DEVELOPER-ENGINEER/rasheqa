'use client';

import { useRef, useState, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { 
  BookOpen, 
  Leaf, 
  Scale, 
  Heart,
  Utensils,
  Zap,
  ArrowLeft,
  Sparkles,
  CheckCircle,
  Star
} from 'lucide-react';

const categories = [
  {
    icon: Scale,
    title: 'برامج إنقاص الوزن',
    description: 'برامج شاملة مصممة لمساعدتك على إنقاص الوزن بطريقة صحية ومستدامة.',
    features: ['خطط غذائية مفصلة', 'وصفات صحية', 'جداول متابعة'],
    color: 'primary',
    gradient: 'from-primary-400 to-primary-600',
    lightBg: 'bg-primary-50',
    iconBg: 'bg-primary-100',
    iconColor: 'text-primary-600',
    href: '#programs',
    productsCount: 3,
    popular: true,
  },
  {
    icon: Heart,
    title: 'أدلة الحياة الصحية',
    description: 'أدلة شاملة لتبني نمط حياة صحي ومتوازن يناسب روتينك اليومي.',
    features: ['نصائح يومية', 'عادات صحية', 'توازن الحياة'],
    color: 'secondary',
    gradient: 'from-secondary-400 to-secondary-600',
    lightBg: 'bg-secondary-50',
    iconBg: 'bg-secondary-100',
    iconColor: 'text-secondary-600',
    href: '#programs',
    productsCount: 2,
    popular: false,
  },
  {
    icon: Utensils,
    title: 'كتب الوصفات الصحية',
    description: 'مجموعة وصفات لذيذة وصحية سهلة التحضير مع معلومات غذائية مفصلة.',
    features: ['وصفات سهلة', 'سعرات محسوبة', 'مكونات متوفرة'],
    color: 'primary',
    gradient: 'from-amber-400 to-orange-500',
    lightBg: 'bg-amber-50',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-600',
    href: '#programs',
    productsCount: 2,
    popular: false,
  },
  {
    icon: Zap,
    title: 'برامج الطاقة والنشاط',
    description: 'برامج تغذية مصممة لزيادة طاقتك ونشاطك اليومي وتحسين أدائك.',
    features: ['تعزيز الطاقة', 'تحسين النوم', 'زيادة التركيز'],
    color: 'secondary',
    gradient: 'from-violet-400 to-purple-600',
    lightBg: 'bg-violet-50',
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
    href: '#programs',
    productsCount: 1,
    popular: false,
  },
  {
    icon: Leaf,
    title: 'أدلة التغذية الطبيعية',
    description: 'أدلة متخصصة في التغذية الطبيعية والأطعمة العضوية وفوائدها.',
    features: ['أطعمة طبيعية', 'بدائل صحية', 'تنقية الجسم'],
    color: 'primary',
    gradient: 'from-emerald-400 to-green-600',
    lightBg: 'bg-emerald-50',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    href: '#programs',
    productsCount: 2,
    popular: false,
  },
  {
    icon: BookOpen,
    title: 'الكتيبات التعليمية',
    description: 'محتوى تعليمي متخصص لفهم أساسيات التغذية الصحية والعلم وراءها.',
    features: ['معلومات علمية', 'سهلة الفهم', 'مراجع موثوقة'],
    color: 'secondary',
    gradient: 'from-rose-400 to-pink-600',
    lightBg: 'bg-rose-50',
    iconBg: 'bg-rose-100',
    iconColor: 'text-rose-600',
    href: '#programs',
    productsCount: 1,
    popular: false,
  },
];

function CategoryCard({ category, index }: { category: typeof categories[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = category.icon;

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
      {category.popular && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute -top-3 right-4 z-10"
        >
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-l from-amber-500 to-orange-500 text-white text-xs font-bold rounded-full shadow-lg">
            <Star className="w-3 h-3 fill-current" />
            الأكثر طلباً
          </span>
        </motion.div>
      )}

      <Link href={category.href} className="block h-full">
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
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-5`}
          />

          {/* Card content */}
          <div className="relative p-6 flex flex-col h-full">
            {/* Icon with animated background */}
            <div className="relative mb-5">
              <motion.div
                animate={{ 
                  scale: isHovered ? 1.1 : 1,
                  rotate: isHovered ? 5 : 0
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`w-16 h-16 rounded-2xl ${category.iconBg} flex items-center justify-center`}
              >
                <Icon className={`w-8 h-8 ${category.iconColor}`} />
              </motion.div>
              
              {/* Products count badge */}
              <div className={`absolute -bottom-1 -left-1 w-7 h-7 rounded-full ${category.lightBg} flex items-center justify-center border-2 border-white`}>
                <span className={`text-xs font-bold ${category.iconColor}`}>{category.productsCount}</span>
              </div>
            </div>

            {/* Title */}
            <h3 className={`text-xl font-bold mb-3 transition-colors duration-300 ${
              isHovered ? category.iconColor : 'text-gray-900'
            }`}>
              {category.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed mb-5 flex-grow">
              {category.description}
            </p>

            {/* Features */}
            <div className="space-y-2 mb-6">
              {category.features.map((feature, featureIndex) => (
                <motion.div 
                  key={featureIndex} 
                  className="flex items-center gap-2"
                  animate={{ x: isHovered ? 4 : 0 }}
                  transition={{ duration: 0.3, delay: featureIndex * 0.05 }}
                >
                  <CheckCircle className={`w-4 h-4 ${category.iconColor} flex-shrink-0`} />
                  <span className="text-sm text-gray-600">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA with arrow animation */}
            <div className={`inline-flex items-center gap-2 font-semibold text-sm ${category.iconColor} mt-auto`}>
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
            className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-l ${category.gradient} origin-right`}
          />
        </div>
      </Link>
    </motion.div>
  );
}

export default function CategoriesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  // NUCLEAR: Direct scroll function
  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const headerOffset = 100;
    const elementRect = element.getBoundingClientRect();
    const absoluteTop = elementRect.top + window.pageYOffset;
    const targetPosition = absoluteTop - headerOffset;

    const currentPos = window.pageYOffset;
    window.scrollTo({ top: currentPos === 0 ? 1 : currentPos - 1, behavior: 'auto' });

    requestAnimationFrame(() => {
      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: 'smooth'
      });
    });

    window.history.pushState(null, '', `/#${sectionId}`);
  }, []);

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
          {categories.map((category, index) => (
            <CategoryCard key={index} category={category} index={index} />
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
