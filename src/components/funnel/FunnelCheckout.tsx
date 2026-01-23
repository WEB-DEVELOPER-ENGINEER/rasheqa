'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import {
  Shield,
  Lock,
  CreditCard,
  Tag,
  CheckCircle,
  Loader2,
  AlertCircle,
  Sparkles,
  Gift
} from 'lucide-react';
import type { FunnelProduct, ProductFunnel } from '@/types/funnel';
import { useRouter } from 'next/navigation';

interface FunnelCheckoutProps {
  funnel: ProductFunnel;
  product: FunnelProduct;
  checkoutRef?: React.RefObject<HTMLDivElement | null>;
}

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  promoCode: string;
}

export default function FunnelCheckout({ funnel, product, checkoutRef }: FunnelCheckoutProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    promoCode: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoLoading, setPromoLoading] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [promoError, setPromoError] = useState('');

  const headline = funnel.checkoutHeadline || 'أكمل طلبك الآن';
  const subheadline = funnel.checkoutSubheadline || 'ادفع بأمان واحصل على المنتج فوراً';

  const originalPrice = product.priceAmount;
  const finalPrice = originalPrice - discount;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Real-time form validity check (without setting errors)
  const checkFormValidity = (): boolean => {
    // Name validation
    if (!formData.fullName.trim() || formData.fullName.trim().length < 3) {
      return false;
    }

    // Phone validation
    const phoneRegex = /^\+20[0-9]{10}$/;
    const cleanPhone = formData.phone.replace(/\s/g, '');
    if (!formData.phone.trim() || !phoneRegex.test(cleanPhone)) {
      return false;
    }

    // Email is optional in funnel checkout, but if provided must be valid
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      return false;
    }

    return true;
  };

  // Compute form validity for button state
  const isFormValid = checkFormValidity();

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'الاسم مطلوب';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'الاسم يجب أن يكون على الأقل 3 أحرف';
    }

    const phoneRegex = /^\+20[0-9]{10}$/;
    const cleanPhone = formData.phone.replace(/\s/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'رقم الهاتف مطلوب';
    } else if (!phoneRegex.test(cleanPhone)) {
      newErrors.phone = 'يرجى إدخال رقم هاتف مصري صحيح (+20...)';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'البريد الإلكتروني غير صحيح';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const applyPromoCode = async () => {
    if (!formData.promoCode.trim()) return;

    setPromoLoading(true);
    setPromoError('');

    try {
      const response = await fetch('/api/promo/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: formData.promoCode.trim(),
          productId: product.id,
          amount: originalPrice,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setDiscount(data.discountAmount);
        setPromoApplied(true);
      } else {
        const error = await response.json();
        setPromoError(error.error || 'كود الخصم غير صالح');
      }
    } catch {
      setPromoError('حدث خطأ في التحقق من الكود');
    } finally {
      setPromoLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/checkout/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          fullName: formData.fullName.trim(),
          phone: formData.phone.replace(/\s/g, ''),
          email: formData.email.trim() || undefined,
          promoCode: promoApplied ? formData.promoCode.trim() : undefined,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        router.push(`/payment-instructions/${data.orderNumber}`);
      } else {
        const error = await response.json();
        setErrors({ submit: error.error || 'حدث خطأ في إنشاء الطلب' });
      }
    } catch {
      setErrors({ submit: 'حدث خطأ في الاتصال' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={checkoutRef}
      id="checkout"
      className="py-20 lg:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary-100/50 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary-100/50 rounded-full blur-3xl" />
      </div>

      <div ref={containerRef} className="container-clinical relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full mb-4"
            >
              <Lock className="w-4 h-4" />
              <span className="font-medium">دفع آمن ومشفر</span>
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {headline}
            </h2>
            <p className="text-lg text-gray-600">{subheadline}</p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 items-start">
            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="lg:col-span-2 order-2 lg:order-1"
            >
              <div className="bg-white rounded-2xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100 sticky top-24">
                <h3 className="text-lg font-bold text-gray-900 mb-4">ملخص الطلب</h3>

                {/* Product */}
                <div className="flex gap-4 pb-4 border-b border-gray-100">
                  <div className="w-20 h-20 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0 relative">
                    {product.coverImageUrl && (
                      <Image
                        src={product.coverImageUrl}
                        alt={product.nameAr}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{product.nameAr}</h4>
                    <p className="text-sm text-gray-500 line-clamp-2">{product.shortDescAr}</p>
                  </div>
                </div>

                {/* Price breakdown */}
                <div className="py-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">السعر</span>
                    <span className="text-gray-900">
                      {new Intl.NumberFormat('ar-EG').format(originalPrice / 100)} جنيه
                    </span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span className="flex items-center gap-1">
                        <Gift className="w-4 h-4" />
                        الخصم
                      </span>
                      <span>- {new Intl.NumberFormat('ar-EG').format(discount / 100)} جنيه</span>
                    </div>
                  )}
                </div>

                {/* Total */}
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">الإجمالي</span>
                    <span className="text-2xl font-bold text-primary-600">
                      {new Intl.NumberFormat('ar-EG').format(finalPrice / 100)} جنيه
                    </span>
                  </div>
                </div>

                {/* Trust badges */}
                <div className="mt-6 pt-4 border-t border-gray-100 space-y-3">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Lock className="w-5 h-5 text-primary-500" />
                    <span>دفع آمن 100%</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Sparkles className="w-5 h-5 text-primary-500" />
                    <span>تحميل فوري بعد الدفع</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Checkout Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="lg:col-span-3 order-1 lg:order-2"
            >
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl shadow-gray-200/50 border border-gray-100">
                <div className="space-y-6">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                      الاسم الكامل *
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${errors.fullName
                        ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
                        : 'border-gray-200 focus:ring-primary-500/20 focus:border-primary-500'
                        }`}
                      placeholder="أدخل اسمك الكامل"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      رقم الهاتف *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${errors.phone
                        ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
                        : 'border-gray-200 focus:ring-primary-500/20 focus:border-primary-500'
                        }`}
                      placeholder="+201234567890"
                      dir="ltr"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      البريد الإلكتروني <span className="text-gray-400">(اختياري)</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${errors.email
                        ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
                        : 'border-gray-200 focus:ring-primary-500/20 focus:border-primary-500'
                        }`}
                      placeholder="email@example.com"
                      dir="ltr"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Promo Code */}
                  {funnel.promoCodesEnabled && (
                    <div>
                      <label htmlFor="promoCode" className="block text-sm font-medium text-gray-700 mb-2">
                        كود الخصم
                      </label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Tag className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            id="promoCode"
                            name="promoCode"
                            value={formData.promoCode}
                            onChange={handleInputChange}
                            disabled={promoApplied}
                            className="w-full pl-4 pr-10 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 disabled:bg-gray-50"
                            placeholder="أدخل الكود"
                            dir="ltr"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={applyPromoCode}
                          disabled={promoLoading || promoApplied || !formData.promoCode.trim()}
                          className="px-6 py-3 bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:text-gray-400 text-gray-700 font-medium rounded-xl transition-colors flex items-center gap-2"
                        >
                          {promoLoading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : promoApplied ? (
                            <>
                              <CheckCircle className="w-4 h-4 text-green-500" />
                              <span className="text-green-600">تم</span>
                            </>
                          ) : (
                            'تطبيق'
                          )}
                        </button>
                      </div>
                      {promoError && (
                        <p className="mt-1 text-sm text-red-500">{promoError}</p>
                      )}
                      {promoApplied && (
                        <p className="mt-1 text-sm text-green-600 flex items-center gap-1">
                          <CheckCircle className="w-4 h-4" />
                          تم تطبيق الخصم بنجاح!
                        </p>
                      )}
                    </div>
                  )}

                  {/* Submit error */}
                  {errors.submit && (
                    <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" />
                      {errors.submit}
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || !isFormValid}
                    className={`w-full py-4 font-bold text-lg rounded-xl transition-all duration-300 flex items-center justify-center gap-3 ${isSubmitting || !isFormValid
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 active:scale-[0.98] text-white shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/40'
                      }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        جاري الإرسال...
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-5 h-5" />
                        إتمام الطلب - {new Intl.NumberFormat('ar-EG').format(finalPrice / 100)} جنيه
                      </>
                    )}
                  </button>

                  {/* Helper text for disabled state */}
                  {!isFormValid && !isSubmitting && (
                    <p className="text-center text-sm text-gray-500 flex items-center justify-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      يرجى ملء جميع الحقول المطلوبة للمتابعة
                    </p>
                  )}

                  {/* Security note - show only when form is valid */}
                  {isFormValid && (
                    <p className="text-center text-sm text-gray-500 flex items-center justify-center gap-2">
                      <Lock className="w-4 h-4" />
                      بياناتك محمية ومشفرة بالكامل
                    </p>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
