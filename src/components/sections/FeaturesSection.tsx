'use client';

import { useRef, memo } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Download,
  FileText,
  Shield,
  Clock,
  Smartphone,
  RefreshCw,
  Star,
  Users,
  CheckCircle,
  Sparkles
} from 'lucide-react';

const features = [
  {
    icon: Download,
    title: 'وصول فوري',
    description: 'احصل على برنامجك مباشرة بعد إتمام الشراء. لا انتظار، ابدأ فورًا.',
    highlight: 'خلال دقائق',
    color: 'from-primary-500 to-primary-600',
    bgColor: 'bg-primary-50',
    iconColor: 'text-primary-600',
  },
  {
    icon: FileText,
    title: 'محتوى علمي موثق',
    description: 'برامج مبنية على أحدث الأبحاث العلمية في مجال التغذية والصحة.',
    highlight: 'مراجعة طبية',
    color: 'from-secondary-500 to-secondary-600',
    bgColor: 'bg-secondary-50',
    iconColor: 'text-secondary-600',
  },
  {
    icon: Shield,
    title: 'ضمان نتائج حقيقية',
    description: 'تم تصميم البرنامج لتحقيق نتائج ملموسة خلال 30 يومًا.',
    highlight: '30 يوم',
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    icon: Clock,
    title: 'وصول مدى الحياة',
    description: 'اشترِ مرة واحدة واحصل على الوصول للأبد مع جميع التحديثات المستقبلية.',
    highlight: 'دائم',
    color: 'from-amber-500 to-amber-600',
    bgColor: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
  {
    icon: Smartphone,
    title: 'متوافق مع جميع الأجهزة',
    description: 'اقرأ على الجوال، الحاسوب، أو التابلت. ملفات PDF سهلة الاستخدام.',
    highlight: 'كل الأجهزة',
    color: 'from-violet-500 to-violet-600',
    bgColor: 'bg-violet-50',
    iconColor: 'text-violet-600',
  },
  {
    icon: RefreshCw,
    title: 'تحديثات مجانية',
    description: 'نقوم بتحديث المحتوى بشكل دوري وستحصل على جميع التحديثات مجانًا.',
    highlight: 'مجاني',
    color: 'from-rose-500 to-rose-600',
    bgColor: 'bg-rose-50',
    iconColor: 'text-rose-600',
  },
];

const stats = [
  { icon: Download, value: '+10,000', label: 'تحميل ناجح' },
  { icon: Star, value: '4.9/5', label: 'تقييم العملاء' },
  { icon: Users, value: '+9,000', label: 'عميل سعيد' },
  { icon: Clock, value: '3+', label: 'سنوات خبرة' },
];

// Memoized feature card for better performance
const FeatureCard = memo(function FeatureCard({
  feature,
  index,
  isInView
}: {
  feature: typeof features[0];
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
      className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100 hover:border-gray-200 overflow-hidden"
    >
      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Feature highlight badge */}
      <div className={`absolute top-4 left-4 px-3 py-1 ${feature.bgColor} rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200`}>
        <span className={`text-xs font-bold ${feature.iconColor}`}>{feature.highlight}</span>
      </div>

      {/* Icon */}
      <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        <feature.icon className="w-7 h-7 text-white" />
      </div>

      {/* Content */}
      <h3 className="relative text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-700 transition-colors duration-200">
        {feature.title}
      </h3>
      <p className="relative text-gray-600 leading-relaxed">
        {feature.description}
      </p>

      {/* Check mark indicator */}
      <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <CheckCircle className="w-6 h-6 text-primary-500" />
      </div>
    </motion.div>
  );
});

// Memoized stat card
const StatCard = memo(function StatCard({
  stat,
  index,
  isInView
}: {
  stat: typeof stats[0];
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
      className="text-center group cursor-default"
    >
      <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/25 group-hover:scale-110 transition-all duration-200">
        <stat.icon className="w-7 h-7 text-white" />
      </div>
      <div className="text-3xl md:text-4xl font-bold text-white mb-1">
        {stat.value}
      </div>
      <div className="text-white/80 font-medium">{stat.label}</div>
    </motion.div>
  );
});

export default function FeaturesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      ref={ref}
      id="features"
      className="py-24 lg:py-32 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden"
    >
      {/* Background decoration - reduced blur for mobile performance */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-primary-100/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-secondary-100/20 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="container-clinical relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-100 text-primary-700 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4" />
            <span className="font-semibold">لماذا تختار برامجنا؟</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            مميزات تجعل{' '}
            <span className="bg-gradient-to-l from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              رحلتك أسهل
            </span>
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            نوفر لك تجربة استثنائية مع برامج رقمية عالية الجودة مصممة لتحقيق نتائج حقيقية
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              feature={feature}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative bg-gradient-to-br from-secondary-600 via-secondary-700 to-primary-600 rounded-3xl p-10 md:p-12 overflow-hidden"
        >
          {/* Decorative elements - simplified */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary-400/15 rounded-full blur-2xl pointer-events-none" />

          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                stat={stat}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
