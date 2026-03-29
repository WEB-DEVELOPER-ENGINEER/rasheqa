'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, CheckCircle, Clock, RefreshCw, MessageCircle, Award } from 'lucide-react';

const guaranteeFeatures = [
  {
    icon: Clock,
    title: '30 يوم كاملة',
    description: 'لديك شهر كامل لتجربة البرنامج',
  },
  {
    icon: RefreshCw,
    title: 'استرجاع فوري',
    description: 'نعيد أموالك خلال 24-48 ساعة',
  },
  {
    icon: MessageCircle,
    title: 'بدون أسئلة',
    description: 'لا نسألك عن سبب الإرجاع',
  },
];

const whyGuarantee = [
  'نحن واثقون من جودة برامجنا',
  'نريدك أن تجرب بدون أي مخاطرة',
  'رضاك التام هو هدفنا الأول',
  'نجاحك هو نجاحنا',
];

export default function GuaranteeSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
      ref={ref}
      className="py-24 lg:py-32 bg-gradient-to-b from-white to-green-50/30 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-100/40 rounded-full blur-[150px]" />

      <div className="container-clinical relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Main guarantee card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="bg-gradient-to-br from-green-50 via-white to-blue-50 rounded-3xl p-8 lg:p-12 shadow-2xl border-2 border-green-200 relative overflow-hidden"
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-200/30 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl" />

            <div className="relative z-10">
              {/* Header */}
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full mb-6 shadow-lg"
                >
                  <Shield className="w-10 h-10 text-white" />
                </motion.div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                  ضمان استرجاع المال{' '}
                  <span className="bg-gradient-to-l from-green-600 to-blue-600 bg-clip-text text-transparent">
                    لمدة 30 يوم
                  </span>
                </h2>

                <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                  جرّب البرنامج بدون أي مخاطرة. إذا لم تكن راضياً تماماً، نعيد لك أموالك كاملة
                </p>
              </div>

              {/* Features grid */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {guaranteeFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-green-100 text-center"
                  >
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {feature.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Why we offer this */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-green-100"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      لماذا نقدم هذا الضمان؟
                    </h3>
                    <p className="text-gray-600 mb-4">
                      لأننا نؤمن بجودة برامجنا ونريدك أن تجرب بثقة تامة
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-3">
                  {whyGuarantee.map((reason, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.7 + index * 0.05 }}
                      className="flex items-center gap-2"
                    >
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-gray-700">{reason}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="text-center mt-8"
              >
                <p className="text-gray-600 mb-4">
                  جاهز للبدء بدون أي مخاطرة؟
                </p>
                <a
                  href="#programs"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Shield className="w-5 h-5" />
                  <span>ابدأ الآن بضمان كامل</span>
                </a>
              </motion.div>
            </div>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500"
          >
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>دفع آمن 100%</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>معلومات محمية</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span>دعم فني متواصل</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
