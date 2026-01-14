'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  Users,
  CheckCircle,
  BookOpen,
  ChevronDown,
  Download,
  ShieldCheck,
  Sparkles,
  FileText,
  Target,
  Award
} from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Product } from '@/types';

interface ProgramsSectionProps {
  products: Product[];
}

// Helper function to format price
function formatPrice(amount: number): string {
  return new Intl.NumberFormat('ar-EG').format(amount);
}

// Program card with expandable content
function ProgramCard({ product, index }: { product: Product; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.priceAmount;
  const discountPercent = hasDiscount 
    ? Math.round((1 - product.priceAmount / product.compareAtPrice!) * 100) 
    : 0;

  // Sample features for each product (in real app, these would come from product data)
  const whatIsInside = [
    'خطة غذائية مفصلة لـ 4 أسابيع',
    'أكثر من 50 وصفة صحية',
    'جدول تسوق أسبوعي',
    'دليل السعرات الحرارية',
    'نصائح للتحفيز والاستمرار',
  ];

  const whoIsItFor = [
    'من يريد إنقاص الوزن بطريقة صحية',
    'من يبحث عن نظام غذائي متوازن',
    'من يريد تحسين عاداته الغذائية',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Card className="h-full overflow-hidden group relative bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-gray-100 hover:border-primary-200">
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-secondary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        
        {/* Image */}
        <div className="relative aspect-[4/3] bg-gradient-to-br from-primary-50 to-secondary-50 overflow-hidden">
          {product.coverImageUrl ? (
            <Image
              src={product.coverImageUrl}
              alt={product.nameAr}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <BookOpen className="w-16 h-16 text-gray-300" />
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            {hasDiscount && (
              <Badge variant="warning" className="shadow-lg backdrop-blur-sm">
                خصم {discountPercent}%
              </Badge>
            )}
            {index === 0 && (
              <Badge variant="success" className="shadow-lg backdrop-blur-sm">
                <Sparkles className="w-3 h-3 ml-1" />
                الأكثر طلباً
              </Badge>
            )}
          </div>

          {/* Rating */}
          {product.averageRating && (
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl px-3 py-1.5 flex items-center gap-1.5 shadow-lg">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="font-bold text-gray-900">{product.averageRating.toFixed(1)}</span>
            </div>
          )}

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        <CardContent className="p-6 relative">
          {/* Category */}
          <Badge variant="subtle" className="mb-3">
            {product.category === 'DIET_PROGRAM' ? 'برنامج غذائي' : 
             product.category === 'MEAL_PLAN' ? 'خطة وجبات' : 'كتيب علاجي'}
          </Badge>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
            {product.nameAr}
          </h3>

          {/* Short Description */}
          <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
            {product.shortDescAr}
          </p>

          {/* Quick features */}
          <div className="flex flex-wrap gap-3 mb-4">
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <FileText className="w-4 h-4 text-primary-500" />
              <span>PDF</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <Download className="w-4 h-4 text-primary-500" />
              <span>تحميل فوري</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <ShieldCheck className="w-4 h-4 text-primary-500" />
              <span>ضمان 30 يوم</span>
            </div>
          </div>

          {/* Expandable sections */}
          <div className="space-y-2">
            {/* What's inside button */}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-primary-50 to-transparent rounded-xl hover:from-primary-100 transition-all duration-300 group/btn"
            >
              <div className="flex items-center gap-2 text-primary-700 font-medium">
                <Target className="w-4 h-4" />
                <span>ماذا ستحصل عليه؟</span>
              </div>
              <ChevronDown className={`w-5 h-5 text-primary-500 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
            </button>

            {/* Expandable content */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-2 pb-4 space-y-4">
                    {/* What's inside */}
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-secondary-500" />
                        محتويات البرنامج
                      </h4>
                      <ul className="space-y-2">
                        {whatIsInside.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Who is it for */}
                    <div className="bg-secondary-50/50 rounded-xl p-4">
                      <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <Users className="w-4 h-4 text-secondary-500" />
                        مناسب لـ
                      </h4>
                      <ul className="space-y-2">
                        {whoIsItFor.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                            <Award className="w-4 h-4 text-secondary-500 mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0 flex flex-col gap-4">
          {/* Price section */}
          <div className="w-full flex items-center justify-between py-3 border-t border-gray-100">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-secondary-600">
                {formatPrice(product.priceAmount)}
              </span>
              <span className="text-gray-500">جنيه</span>
              {hasDiscount && (
                <span className="text-gray-400 line-through text-sm">
                  {formatPrice(product.compareAtPrice!)}
                </span>
              )}
            </div>
          </div>

          {/* CTA */}
          <Button size="lg" className="w-full group/cta" asChild>
            <Link href={`/products/${product.slug}`}>
              <span>اكتشف البرنامج</span>
              <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover/cta:-translate-x-1" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

export default function ProgramsSection({ products }: ProgramsSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section 
      ref={ref}
      id="programs" 
      className="py-24 lg:py-32 relative overflow-hidden bg-gradient-to-b from-white via-primary-50/30 to-white"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      
      <div className="container-clinical relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-100 text-primary-700 rounded-full mb-6"
          >
            <BookOpen className="w-4 h-4" />
            <span className="font-semibold">برامجنا الرقمية</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            اختر البرنامج الذي{' '}
            <span className="bg-gradient-to-l from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              يناسبك
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            برامج تغذية رقمية مُعدّة بعناية من متخصصين. 
            انقر على &quot;ماذا ستحصل عليه&quot; لاستكشاف محتوى كل برنامج.
          </p>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6 mt-8"
          >
            {[
              { icon: Download, text: 'وصول فوري' },
              { icon: ShieldCheck, text: 'ضمان استرجاع 30 يوم' },
              { icon: Clock, text: 'متاح مدى الحياة' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-gray-600">
                <item.icon className="w-5 h-5 text-primary-500" />
                <span className="font-medium">{item.text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Programs Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProgramCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-center py-16 bg-white rounded-3xl shadow-sm border border-gray-100"
          >
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              البرامج الرقمية قيد الإعداد
            </h3>
            <p className="text-gray-500 max-w-md mx-auto">
              نعمل على إعداد برامج رقمية متخصصة. سجل بريدك الإلكتروني ليصلك إشعار عند الإطلاق.
            </p>
          </motion.div>
        )}

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-20 bg-gradient-to-br from-secondary-600 to-primary-600 rounded-3xl p-10 shadow-2xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '+10,000', label: 'تحميل ناجح', icon: Download },
              { value: '5+', label: 'برنامج رقمي', icon: BookOpen },
              { value: '98%', label: 'نسبة الرضا', icon: Star },
              { value: '100%', label: 'ضمان الاسترجاع', icon: ShieldCheck },
            ].map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center group"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span className="block text-3xl md:text-4xl font-bold text-white mb-1">
                  {stat.value}
                </span>
                <span className="text-white/80">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
