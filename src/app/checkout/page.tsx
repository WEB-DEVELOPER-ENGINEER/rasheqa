'use client';

import { useState, useEffect, Suspense, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { formatPriceNumber } from '@/lib/utils';
import toast, { Toaster } from 'react-hot-toast';

interface Product {
  id: string;
  nameAr: string;
  shortDescAr: string;
  priceAmount: number;
  compareAtPrice: number | null;
  coverImageUrl: string | null;
}

type PaymentMethod = 'instapay' | 'card';

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const productId = searchParams.get('product');

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>('card');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formStartedRef = useRef(false);

  useEffect(() => {
    if (!productId) {
      router.push('/');
      return;
    }

    async function fetchProduct() {
      try {
        const response = await fetch(`/api/products/${productId}`);
        if (response.ok) {
          const data = await response.json();
          setProduct(data);
        } else {
          toast.error('المنتج غير موجود');
          router.push('/');
        }
      } catch {
        toast.error('حدث خطأ في تحميل المنتج');
        router.push('/');
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [productId, router]);

  // Track page view and checkout initiation once product is loaded
  useEffect(() => {
    if (!product) return;
    import('@/lib/analytics').then((mod) => {
      const analytics = mod.default;
      analytics.pageView('Checkout - ' + product.nameAr);
      analytics.initiateCheckout({
        id: product.id,
        name: product.nameAr,
        price: product.priceAmount / 100
      });
    }).catch(() => { });
  }, [product]);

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

    // Email validation - required for card, optional for instapay
    if (selectedPaymentMethod === 'card') {
      if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        return false;
      }
    } else if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      // If email is provided for instapay, it must be valid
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
    if (!formData.phone.trim()) {
      newErrors.phone = 'رقم الهاتف مطلوب';
    } else if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'يرجى إدخال رقم هاتف مصري صحيح (مثال: +201234567890)';
    }

    // Email is required for card payments (Kashier)
    if (selectedPaymentMethod === 'card') {
      if (!formData.email.trim()) {
        newErrors.email = 'البريد الإلكتروني مطلوب للدفع بالبطاقة';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'البريد الإلكتروني غير صحيح';
      }
    } else if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'البريد الإلكتروني غير صحيح';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('يرجى تصحيح الأخطاء في النموذج');
      // Track form validation error
      import('@/lib/analytics').then((mod) => {
        mod.default.formError({ formId: 'checkout-form', formName: 'Checkout', errors: ['Validation failed'] });
      }).catch(() => { });
      return;
    }

    if (!product) return;

    setSubmitting(true);

    try {
      const response = await fetch('/api/checkout/create-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productId: product.id,
          fullName: formData.fullName.trim(),
          phone: formData.phone.replace(/\s/g, ''),
          email: formData.email.trim() || undefined,
          paymentMethod: selectedPaymentMethod,
          sessionId: sessionStorage.getItem('analytics_session_id') || undefined,
          utmSource: sessionStorage.getItem('utm_source') || undefined,
          utmMedium: sessionStorage.getItem('utm_medium') || undefined,
          utmCampaign: sessionStorage.getItem('utm_campaign') || undefined,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Track successful form submission and place order
        const analytics = (await import('@/lib/analytics')).default;
        analytics.formSubmit({ formId: 'checkout-form', formName: 'Checkout', success: true });
        analytics.placeOrder({
          orderId: data.orderNumber,
          value: product.priceAmount / 100,
          productId: product.id,
          productName: product.nameAr
        });
        analytics.pageView('Payment Instructions');

        // Small delay to ensure analytics are sent
        await new Promise(resolve => setTimeout(resolve, 100));

        router.push(`/payment-instructions/${data.orderNumber}`);
      } else {
        toast.error(data.error || 'حدث خطأ في إنشاء الطلب');
        // Track form submission failure
        const analytics = (await import('@/lib/analytics')).default;
        analytics.formError({ formId: 'checkout-form', formName: 'Checkout', errors: [data.error || 'Order creation failed'] });
      }
    } catch {
      toast.error('حدث خطأ في الاتصال بالخادم');
      // Track network error
      const analytics = (await import('@/lib/analytics')).default;
      analytics.formError({ formId: 'checkout-form', formName: 'Checkout', errors: ['Network error'] });
    } finally {
      setSubmitting(false);
    }
  };

  // Track form start when user first interacts with form
  const trackFormStart = () => {
    if (formStartedRef.current || !product) return;
    formStartedRef.current = true;
    import('@/lib/analytics').then((mod) => {
      mod.default.formStart({ formId: 'checkout-form', formName: 'Checkout' });
    }).catch(() => { });
  };

  const handlePhoneChange = (value: string) => {
    trackFormStart();
    // Auto-format phone number
    let formatted = value.replace(/[^0-9+]/g, '');

    // Auto-add +20 if user types Egyptian format
    if (formatted.startsWith('01') && !formatted.startsWith('+')) {
      formatted = '+20' + formatted;
    } else if (formatted.startsWith('20') && !formatted.startsWith('+')) {
      formatted = '+' + formatted;
    }

    setFormData({ ...formData, phone: formatted });
  };

  // Track payment method selection
  useEffect(() => {
    if (!product) return;
    import('@/lib/analytics').then((mod) =>
      mod.default.addPaymentInfo(selectedPaymentMethod, {
        id: product.id,
        name: product.nameAr,
        price: product.priceAmount / 100
      })
    ).catch(() => { });
  }, [selectedPaymentMethod, product]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#7DD6A5] border-t-transparent"></div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.priceAmount;

  return (
    <>
      <Toaster position="top-center" />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="text-sm text-gray-500">
          <Link href="/" className="hover:text-[#286CAF]">الرئيسية</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">إتمام الطلب</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Order Form */}
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">إتمام الطلب</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-gray-700 font-medium mb-2">
                  الاسم الكامل <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  value={formData.fullName}
                  onChange={(e) => { trackFormStart(); setFormData({ ...formData, fullName: e.target.value }); }}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7DD6A5] ${errors.fullName ? 'border-red-500' : 'border-gray-300'
                    }`}
                  placeholder="أدخل اسمك الكامل"
                />
                {errors.fullName && (
                  <p className="mt-1 text-red-500 text-sm">{errors.fullName}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                  رقم الهاتف (واتساب) <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7DD6A5] ${errors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                  placeholder="+201234567890"
                  dir="ltr"
                />
                {errors.phone && (
                  <p className="mt-1 text-red-500 text-sm">{errors.phone}</p>
                )}
                <p className="mt-1 text-gray-500 text-sm">
                  سيتم إرسال رابط الوصول على هذا الرقم
                </p>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                  البريد الإلكتروني {selectedPaymentMethod === 'card' ? <span className="text-red-500">*</span> : <span className="text-gray-400">(اختياري)</span>}
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => { trackFormStart(); setFormData({ ...formData, email: e.target.value }); }}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7DD6A5] ${errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                  placeholder="email@example.com"
                  dir="ltr"
                />
                {errors.email && (
                  <p className="mt-1 text-red-500 text-sm">{errors.email}</p>
                )}
                {selectedPaymentMethod === 'card' && (
                  <p className="mt-1 text-[#286CAF] text-sm flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    سيتم إرسال رابط المنتج تلقائياً على هذا البريد فور اكتمال الدفع
                  </p>
                )}
              </div>

              {/* Payment Method Selection */}
              <div>
                <label className="block text-gray-700 font-medium mb-3">
                  طريقة الدفع <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {/* Card Payment Option */}
                  <button
                    type="button"
                    onClick={() => setSelectedPaymentMethod('card')}
                    className={`p-4 rounded-xl border-2 transition-all text-right ${selectedPaymentMethod === 'card'
                      ? 'border-[#7DD6A5] bg-[#7DD6A5]/5'
                      : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${selectedPaymentMethod === 'card' ? 'bg-[#7DD6A5]' : 'bg-gray-100'
                        }`}>
                        <svg
                          className={`w-5 h-5 ${selectedPaymentMethod === 'card' ? 'text-white' : 'text-gray-500'}`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm">بطاقة ائتمان</h4>
                        <p className="text-xs text-gray-500">Visa / Mastercard</p>
                      </div>
                    </div>
                    {selectedPaymentMethod === 'card' && (
                      <div className="mt-2 flex items-center gap-1 text-[#7DD6A5] text-xs">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>تسليم فوري تلقائي</span>
                      </div>
                    )}
                  </button>

                  {/* InstaPay Option */}
                  <button
                    type="button"
                    onClick={() => setSelectedPaymentMethod('instapay')}
                    className={`p-4 rounded-xl border-2 transition-all text-right ${selectedPaymentMethod === 'instapay'
                      ? 'border-[#286CAF] bg-[#286CAF]/5'
                      : 'border-gray-200 hover:border-gray-300'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${selectedPaymentMethod === 'instapay' ? 'bg-[#286CAF]' : 'bg-gray-100'
                        }`}>
                        <svg
                          className={`w-5 h-5 ${selectedPaymentMethod === 'instapay' ? 'text-white' : 'text-gray-500'}`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm">InstaPay</h4>
                        <p className="text-xs text-gray-500">محفظة إلكترونية</p>
                      </div>
                    </div>
                    {selectedPaymentMethod === 'instapay' && (
                      <div className="mt-2 flex items-center gap-1 text-[#286CAF] text-xs">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>تم الاختيار</span>
                      </div>
                    )}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <div className="bg-gray-50 p-4 rounded-xl">
                <p className="text-gray-600 text-sm">
                  بالنقر على &quot;متابعة للدفع&quot;، فإنك توافق على{' '}
                  <Link href="/terms" className="text-[#286CAF] hover:underline">
                    شروط الاستخدام
                  </Link>{' '}
                  و{' '}
                  <Link href="/privacy" className="text-[#286CAF] hover:underline">
                    سياسة الخصوصية
                  </Link>
                  .
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting || !isFormValid}
                className={`w-full px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 flex items-center justify-center gap-2 ${submitting || !isFormValid
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-[#7DD6A5] hover:bg-[#5FC994] active:scale-[0.98] text-white shadow-lg shadow-[#7DD6A5]/30 hover:shadow-xl hover:shadow-[#7DD6A5]/40'
                  }`}
              >
                {submitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                    جاري الإرسال...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    متابعة للدفع
                  </>
                )}
              </button>

              {/* Helper text for disabled state */}
              {!isFormValid && !submitting && (
                <p className="text-center text-sm text-gray-500 flex items-center justify-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  يرجى ملء جميع الحقول المطلوبة للمتابعة
                </p>
              )}
            </form>

            {/* Payment Methods Info */}
            <div className="mt-8 p-6 bg-gradient-to-br from-[#286CAF]/5 to-[#7DD6A5]/5 rounded-xl border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">طرق الدفع المتاحة</h3>
              <div className="flex items-center gap-3 flex-wrap">
                <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#7DD6A5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  <span className="font-medium text-gray-700">Visa / Mastercard</span>
                </div>
                <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#286CAF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <span className="font-medium text-gray-700">InstaPay</span>
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <p className="text-gray-600 text-sm flex items-center gap-2">
                  <svg className="w-4 h-4 text-[#7DD6A5] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span><strong>بطاقة ائتمان:</strong> تسليم فوري تلقائي على البريد الإلكتروني</span>
                </p>
                <p className="text-gray-600 text-sm flex items-center gap-2">
                  <svg className="w-4 h-4 text-[#286CAF] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span><strong>InstaPay:</strong> تسليم عبر واتساب بعد تأكيد الدفع</span>
                </p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-gray-50 rounded-2xl p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">ملخص الطلب</h2>

              {/* Product Card */}
              <div className="flex gap-4 pb-6 border-b border-gray-200">
                <div className="w-24 h-24 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                  {product.coverImageUrl ? (
                    <Image
                      src={product.coverImageUrl}
                      alt={product.nameAr}
                      width={96}
                      height={96}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">📚</div>
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{product.nameAr}</h3>
                  <p className="text-gray-500 text-sm mt-1">{product.shortDescAr}</p>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="py-6 border-b border-gray-200 space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>السعر</span>
                  <span>
                    {hasDiscount ? (
                      <span className="line-through text-gray-400">
                        {formatPriceNumber(product.compareAtPrice!)} جنيه
                      </span>
                    ) : (
                      `${formatPriceNumber(product.priceAmount)} جنيه`
                    )}
                  </span>
                </div>
                {hasDiscount && (
                  <div className="flex justify-between text-[#7DD6A5]">
                    <span>الخصم</span>
                    <span>
                      -{formatPriceNumber(product.compareAtPrice! - product.priceAmount)} جنيه
                    </span>
                  </div>
                )}
              </div>

              {/* Total */}
              <div className="pt-6">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-gray-900">الإجمالي</span>
                  <span className="text-2xl font-bold text-[#286CAF]">
                    {formatPriceNumber(product.priceAmount)} جنيه
                  </span>
                </div>
              </div>

              {/* Guarantees */}
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <svg className="w-5 h-5 text-[#7DD6A5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>دفع آمن ومشفر 100%</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <svg className="w-5 h-5 text-[#7DD6A5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>دعم فني عبر واتساب</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <div className="pt-20">
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#7DD6A5] border-t-transparent"></div>
          </div>
        }>
          <CheckoutContent />
        </Suspense>
      </div>
      <Footer />
    </main>
  );
}
