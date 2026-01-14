'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { 
  Apple, 
  Heart, 
  Stethoscope, 
  Clock,
  ChartLine,
  Users,
  ArrowLeft,
  Sparkles
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: Apple,
    title: 'التغذية الصحية',
    description: 'برامج غذائية مصممة خصيصاً لاحتياجاتك، مبنية على أسس علمية حديثة ومثبتة.',
    features: ['تحليل شامل للحالة', 'خطة غذائية مخصصة', 'متابعة أسبوعية'],
    color: 'primary',
    href: '#nutrition',
  },
  {
    icon: Heart,
    title: 'إنقاص الوزن',
    description: 'برامج متقدمة لإنقاص الوزن بطريقة صحية وآمنة، مع نتائج مستدامة وطويلة الأمد.',
    features: ['تقييم شامل', 'برنامج متكامل', 'دعم نفسي متخصص'],
    color: 'secondary',
    href: '#obesity',
  },
  {
    icon: Stethoscope,
    title: 'استشارات فردية',
    description: 'جلسات استشارية فردية مع خبراء التغذية لمناقشة احتياجاتك والإجابة على تساؤلاتك.',
    features: ['استشارة فردية', 'تقييم دقيق', 'خطة واضحة'],
    color: 'primary',
    href: '#consultation',
  },
  {
    icon: Clock,
    title: 'المتابعة الدورية',
    description: 'نظام متابعة مستمر لضمان تحقيق أهدافك الصحية وتعديل الخطة حسب تقدمك.',
    features: ['جلسات متابعة منتظمة', 'تعديل الخطة', 'دعم مستمر'],
    color: 'secondary',
    href: '#followup',
  },
  {
    icon: ChartLine,
    title: 'تحليل الجسم',
    description: 'تحليل متقدم لتركيب الجسم وتحديد نقاط القوة والضعف في نظامك الغذائي.',
    features: ['تحليل InBody', 'قياسات دقيقة', 'تقارير مفصلة'],
    color: 'primary',
    href: '#analysis',
  },
  {
    icon: Users,
    title: 'برامج جماعية',
    description: 'برامج تغذية جماعية للشركات والمؤسسات، لتعزيز صحة الموظفين والإنتاجية.',
    features: ['برامج للشركات', 'ورش عمل', 'تقييم جماعي'],
    color: 'secondary',
    href: '#corporate',
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    },
  };

  return (
    <section 
      ref={ref}
      id="services" 
      className="section-clinical bg-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-primary-50/50 to-transparent" />
      
      <div className="container-clinical relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="default" className="mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            خدماتنا
          </Badge>
          <h2 className="heading-xl text-gray-900 mb-4">
            رعاية صحية شاملة ومتكاملة
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            نقدم مجموعة متكاملة من الخدمات المتخصصة في مجال التغذية الصحية،
            لمساعدتك في تحقيق أهدافك بأمان وفعالية.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl mb-5 flex items-center justify-center transition-transform group-hover:scale-110 ${
                    service.color === 'primary' 
                      ? 'bg-primary-100 text-primary-600' 
                      : 'bg-secondary-100 text-secondary-600'
                  }`}>
                    <service.icon className="w-7 h-7" />
                  </div>

                  {/* Title */}
                  <h3 className="heading-md text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 mb-5 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          service.color === 'primary' ? 'bg-primary-500' : 'bg-secondary-500'
                        }`} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link 
                    href={service.href}
                    className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${
                      service.color === 'primary' 
                        ? 'text-primary-600 hover:text-primary-700' 
                        : 'text-secondary-600 hover:text-secondary-700'
                    }`}
                  >
                    اعرف المزيد
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">
            هل تحتاج مساعدة في اختيار الخدمة المناسبة؟
          </p>
          <Button variant="secondary" size="lg" asChild>
            <a href="tel:+201029307157">
              تحدث مع متخصص مجاناً
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
