'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  XCircle, 
  TrendingDown, 
  Clock, 
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Zap
} from 'lucide-react';

const problems = [
  {
    icon: XCircle,
    title: 'الحرمان الشديد',
    description: 'الحميات التقليدية تعتمد على الحرمان الشديد مما يؤدي لانتكاسات متكررة',
    color: 'text-red-500',
    bgColor: 'bg-red-50',
  },
  {
    icon: TrendingDown,
    title: 'نتائج مؤقتة',
    description: 'خسارة الوزن سريعة لكن استعادته أسرع - دورة لا تنتهي من الفشل',
    color: 'text-orange-500',
    bgColor: 'bg-orange-50',
  },
  {
    icon: Clock,
    title: 'وصفات معقدة',
    description: 'الوصفات الغربية لا تناسب مطبخنا العربي وتحتاج وقت ومكونات غير متوفرة',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
  },
  {
    icon: DollarSign,
    title: 'تكاليف باهظة',
    description: 'مكونات باهظة الثمن وصعبة الحصول عليها في الأسواق المحلية',
    color: 'text-purple-500',
    bgColor: 'bg-purple-50',
  },
  {
    icon: AlertTriangle,
    title: 'عدم وجود خطة واضحة',
    description: 'معلومات متناثرة بدون خطة عمل واضحة تسبب التشتت والإحباط',
    color: 'text-blue-500',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Zap,
    title: 'نقص المعلومات العلمية',
    description: 'معلومات غير موثقة علمياً تؤدي لنتائج عكسية وأضرار صحية',
    color: 'text-pink-500',
    bgColor: 'bg-pink-50',
  },
];

const solutions = [
  'برامج مبنية على أسس علمية موثقة',
  'وصفات عربية سهلة التحضير',
  'خطط واضحة ومفصلة خطوة بخطوة',
  'بدائل اقتصادية للوجبات',
  'نتائج مستدامة وصحية',
  'دعم مستمر طوال رحلتك',
];

export default function ProblemAgitationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      ref={ref}
      className="py-24 lg:py-32 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-red-100/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-orange-100/30 rounded-full blur-[120px]" />

      <div className="container-clinical relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-100 text-red-700 rounded-full mb-6">
            <AlertTriangle className="w-4 h-4" />
            <span className="font-semibold">الحقيقة التي لا يخبرك بها أحد</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            لماذا فشلت كل{' '}
            <span className="bg-gradient-to-l from-red-600 to-orange-600 bg-clip-text text-transparent">
              الحميات السابقة؟
            </span>
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            إذا جربت حميات كثيرة ولم تنجح، المشكلة ليست فيك - المشكلة في الحميات نفسها
          </p>
        </motion.div>

        {/* Problems grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className={`w-14 h-14 ${problem.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <problem.icon className={`w-7 h-7 ${problem.color}`} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {problem.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center justify-center mb-16"
        >
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-full max-w-md" />
          <div className="mx-6 px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-full font-bold whitespace-nowrap shadow-lg">
            نحن نحل هذه المشاكل
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent w-full max-w-md" />
        </motion.div>

        {/* Solutions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 rounded-3xl p-8 lg:p-12 border border-primary-100 shadow-xl">
            <div className="text-center mb-8">
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                برامجنا مصممة خصيصاً لحل هذه المشاكل
              </h3>
              <p className="text-gray-600">
                نهج علمي مدروس يضمن نتائج مستدامة وصحية
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {solutions.map((solution, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.05 }}
                  className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700 font-medium">{solution}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <a
                href="#programs"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>اكتشف البرامج الآن</span>
                <CheckCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
