'use client';

import { useRef, useState, memo, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
import { formatPriceNumber } from '@/lib/utils';
import { useOptimizedInView } from '@/hooks/useOptimizedInView';

interface ProgramsSectionProps {
  products: Product[];
}

// Memoized expandable content to prevent re-renders
const ExpandableContent = memo(function ExpandableContent({
  whatIsInside,
  whoIsItFor,
  isExpanded
}: {
  whatIsInside: string[];
  whoIsItFor: string;
  isExpanded: boolean;
}) {
  return (
    <div
      className="grid transition-all duration-300 ease-out"
      style={{
        gridTemplateRows: isExpanded ? '1fr' : '0fr',
        opacity: isExpanded ? 1 : 0
      }}
    >
      <div className="overflow-hidden">
        <div className="pt-2 pb-4 space-y-4">
          {whatIsInside.length > 0 && (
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
          )}

          {whoIsItFor && (
            <div className="bg-secondary-50/50 rounded-xl p-4">
              <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Users className="w-4 h-4 text-secondary-500" />
                مناسب لـ
              </h4>
              <div className="flex items-start gap-2 text-sm text-gray-600">
                <Award className="w-4 h-4 text-secondary-500 mt-0.5 flex-shrink-0" />
                <span>{whoIsItFor}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

// Memoized Program card - uses CSS animations only
const ProgramCard = memo(function ProgramCard({
  product,
  index,
  isFirst,
  isInView
}: {
  product: Product;
  index: number;
  isFirst: boolean;
  isInView: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.priceAmount;
  const discountPercent = hasDiscount
    ? Math.round((1 - product.priceAmount / product.compareAtPrice!) * 100)
    : 0;

  const whatIsInside = product.benefitsListAr || [];
  const whoIsItFor = product.whoItsForAr || '';

  const toggleExpanded = useCallback(() => {
    setIsExpanded(prev => !prev);
  }, []);

  // CSS-only animation - no framer-motion
  const animationDelay = Math.min(index * 80, 240);

  return (
    <div
      className="transition-all duration-500 ease-out"
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${animationDelay}ms`,
      }}
    >
      <Card className="h-full overflow-hidden group relative bg-white hover:shadow-xl transition-shadow duration-300 border-gray-100 hover:border-primary-200">
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-secondary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Image */}
        <div className="relative aspect-[4/3] bg-gradient-to-br from-primary-50 to-secondary-50 overflow-hidden">
          {product.coverImageUrl ? (
            <Image
              src={product.coverImageUrl}
              alt={product.nameAr}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 340px, 362px"
              loading={isFirst ? "eager" : "lazy"}
              priority={isFirst}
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
            {isFirst && (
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
        </div>

        <CardContent className="p-6 relative">
          {/* Category */}
          <Badge variant="subtle" className="mb-3">
            {product.category === 'DIET_PROGRAM' ? 'برنامج غذائي' :
              product.category === 'MEAL_PLAN' ? 'خطة وجبات' : 'كتيب علاجي'}
          </Badge>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors duration-200 line-clamp-2">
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
            <button
              onClick={toggleExpanded}
              className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-primary-50 to-transparent rounded-xl hover:from-primary-100 transition-colors duration-200 group/btn"
            >
              <div className="flex items-center gap-2 text-primary-700 font-medium">
                <Target className="w-4 h-4" />
                <span>ماذا ستحصل عليه؟</span>
              </div>
              <ChevronDown className={`w-5 h-5 text-primary-500 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
            </button>

            <ExpandableContent
              whatIsInside={whatIsInside}
              whoIsItFor={whoIsItFor}
              isExpanded={isExpanded}
            />
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0 flex flex-col gap-4">
          {/* Price section */}
          <div className="w-full flex items-center justify-between py-3 border-t border-gray-100">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-secondary-600">
                {formatPriceNumber(product.priceAmount)}
              </span>
              <span className="text-gray-500">جنيه</span>
              {hasDiscount && (
                <span className="text-gray-400 line-through text-sm">
                  {formatPriceNumber(product.compareAtPrice!)}
                </span>
              )}
            </div>
          </div>

          {/* CTA */}
          <Button size="lg" className="w-full group/cta" asChild>
            <Link href={`/products/${product.slug}`}>
              <span>اكتشف البرنامج</span>
              <ArrowLeft className="w-5 h-5 mr-2 transition-transform duration-200 group-hover/cta:-translate-x-1" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
});

// Memoized section header - CSS animations only
const SectionHeader = memo(function SectionHeader({ isInView }: { isInView: boolean }) {
  return (
    <div
      className="text-center mb-16 transition-all duration-500 ease-out"
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0)' : 'translateY(20px)',
      }}
    >
      <div
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-100 text-primary-700 rounded-full mb-6 transition-all duration-400"
        style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'scale(1)' : 'scale(0.95)',
          transitionDelay: '100ms',
        }}
      >
        <BookOpen className="w-4 h-4" />
        <span className="font-semibold">برامجنا الرقمية</span>
      </div>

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

      <div
        className="flex flex-wrap justify-center gap-6 mt-8 transition-all duration-400"
        style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? 'translateY(0)' : 'translateY(15px)',
          transitionDelay: '200ms',
        }}
      >
        {[
          { icon: Download, text: 'وصول فوري' },
          { icon: Clock, text: 'متاح مدى الحياة' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-gray-600">
            <item.icon className="w-5 h-5 text-primary-500" />
            <span className="font-medium">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
});

export default function ProgramsSection({ products }: ProgramsSectionProps) {
  // Use optimized IntersectionObserver-based hook instead of framer-motion
  const { ref, isInView } = useOptimizedInView({ once: true, threshold: 0.1 });

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      id="programs"
      className="py-24 lg:py-32 relative overflow-hidden bg-gradient-to-b from-white via-primary-50/30 to-white"
    >
      {/* Decorative elements - simplified */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="container-clinical relative">
        <SectionHeader isInView={isInView} />

        {/* Programs Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProgramCard
                key={product.id}
                product={product}
                index={index}
                isFirst={index === 0}
                isInView={isInView}
              />
            ))}
          </div>
        ) : (
          <div
            className="text-center py-16 bg-white rounded-3xl shadow-sm border border-gray-100 transition-opacity duration-500"
            style={{ opacity: isInView ? 1 : 0 }}
          >
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              البرامج الرقمية قيد الإعداد
            </h3>
            <p className="text-gray-500 max-w-md mx-auto">
              نعمل على إعداد برامج رقمية متخصصة. سجل بريدك الإلكتروني ليصلك إشعار عند الإطلاق.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
