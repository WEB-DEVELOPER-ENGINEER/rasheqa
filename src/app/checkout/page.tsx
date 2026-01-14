'use client';

import { useState, useEffect, Suspense } from 'react';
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

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const productId = searchParams.get('product');

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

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

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'البريد الإلكتروني غير صحيح';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('يرجى تصحيح الأخطاء في النموذج');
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
        }),
      });

      const data = await response.json();

      if (response.ok) {
        router.push(`/payment-instructions/${data.orderNumber}`);
      } else {
        toast.error(data.error || 'حدث خطأ في إنشاء الطلب');
      }
    } catch {
      toast.error('حدث خطأ في الاتصال بالخادم');
    } finally {
      setSubmitting(false);
    }
  };

  const handlePhoneChange = (value: string) => {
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
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7DD6A5] ${
                    errors.fullName ? 'border-red-500' : 'border-gray-300'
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
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7DD6A5] ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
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

              {/* Email (Optional) */}
              <div>
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                  البريد الإلكتروني (اختياري)
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7DD6A5] ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="email@example.com"
                  dir="ltr"
                />
                {errors.email && (
                  <p className="mt-1 text-red-500 text-sm">{errors.email}</p>
                )}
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
                disabled={submitting}
                className="w-full bg-[#7DD6A5] hover:bg-[#5FC994] disabled:bg-gray-400 text-white px-8 py-4 rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                    جاري الإرسال...
                  </>
                ) : (
                  'متابعة للدفع'
                )}
              </button>
            </form>

            {/* Payment Methods */}
            <div className="mt-8 p-6 bg-[#286CAF]/5 rounded-xl">
              <h3 className="font-bold text-gray-900 mb-4">طرق الدفع المتاحة</h3>
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-lg border border-gray-200">
                  <span className="font-medium text-[#286CAF]">Instapay</span>
                </div>
              </div>
              <p className="mt-3 text-gray-600 text-sm">
                الدفع عبر تحويل Instapay لأي محفظة إلكترونية
              </p>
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
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>ضمان استرجاع المال خلال 14 يوم</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <svg className="w-5 h-5 text-[#7DD6A5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>تسليم خلال 6 ساعات كحد أقصى</span>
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
