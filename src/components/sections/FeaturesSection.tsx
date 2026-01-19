'use client';

import { memo } from 'react';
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
import { useOptimizedInView } from '@/hooks/useOptimizedInView';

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
    <div
      className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 border border-gray-100 hover:border-gray-200 overflow-hidden"
      style={{
        opacity: isInView ? 1 : 0.5, // Never hide completely
        transform: isInView ? 'translateY(0)' : 'translateY(10px)',
      }}
    >
      <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
        <feature.icon className="w-7 h-7 text-white" />
      </div>

      <h3 className="relative text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-700 transition-colors duration-200">
        {feature.title}
      </h3>
      <p className="relative text-gray-600 leading-relaxed">
        {feature.description}
      </p>
    </div>
  );
});

const StatCard = memo(function StatCard({
  stat,
  isInView
}: {
  stat: typeof stats[0];
  isInView: boolean;
}) {
  return (
    <div
      className="text-center group cursor-default transition-all duration-500"
      style={{
        opacity: isInView ? 1 : 0.5,
        transform: isInView ? 'translateY(0)' : 'translateY(10px)',
      }}
    >
      <div className="w-14 h-14 bg-white/15 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-white/25 group-hover:scale-110 transition-all duration-200">
        <stat.icon className="w-7 h-7 text-white" />
      </div>
      <div className="text-3xl md:text-4xl font-bold text-white mb-1">
        {stat.value}
      </div>
      <div className="text-white/80 font-medium">{stat.label}</div>
    </div>
  );
});

export default function FeaturesSection() {
  const { ref, isInView } = useOptimizedInView({ once: true, threshold: 0.05 });

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="features"
      className="py-24 lg:py-32 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden"
    >
      <div className="container-clinical relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            مميزات تجعل رحلتك أسهل
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            نوفر لك تجربة استثنائية مع برامج رقمية عالية الجودة مصممة لتحقيق نتائج حقيقية
          </p>
        </div>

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

        <div className="relative bg-gradient-to-br from-secondary-600 via-secondary-700 to-primary-600 rounded-3xl p-10 md:p-12 overflow-hidden">
          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <StatCard
                key={index}
                stat={stat}
                isInView={isInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
