'use client';

import { useRef, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import FunnelHero from '@/components/funnel/FunnelHero';
import FunnelProductDetails from '@/components/funnel/FunnelProductDetails';
import FunnelVisualStorySection from '@/components/funnel/FunnelVisualStory';
import FunnelBenefits from '@/components/funnel/FunnelBenefits';
import FunnelSocialProof from '@/components/funnel/FunnelSocialProof';
import FunnelTestimonials from '@/components/funnel/FunnelTestimonials';
import FunnelTestimonialsImages from '@/components/funnel/FunnelTestimonialsImages';
import FunnelFAQSection from '@/components/funnel/FunnelFAQ';
import { formatPriceNumber } from '@/lib/utils';
import toast, { Toaster } from 'react-hot-toast';
import type { ProductFunnel, FunnelProduct } from '@/types/funnel';

interface FunnelPageClientProps {
  funnel: ProductFunnel;
  product: FunnelProduct;
}

// Main Checkout Component (extracted from checkout page)
function CheckoutSection({ product, checkoutRef }: { product: FunnelProduct; checkoutRef: React.RefObject<HTMLDivElement | null> }) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formStartedRef = useRef(false);

  // Real-time form validity check
  const checkFormValidity = (): boolean => {
    if (!formData.fullName.trim() || formData.fullName.trim().length < 3) {
      return false;
    }

    const phoneRegex = /^\+20[0-9]{10}$/;
    const cleanPhone = formData.phone.replace(/\s/g, '');
    if (!formData.phone.trim() || !phoneRegex.test(cleanPhone)) {
      return false;
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      return false;
    }

    return true;
  };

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
          paymentMethod: 'instapay',
          sessionId: sessionStorage.getItem('analytics_session_id') || undefined,
          utmSource: sessionStorage.getItem('utm_source') || undefined,
          utmMedium: sessionStorage.getItem('utm_medium') || undefined,
          utmCampaign: sessionStorage.getItem('utm_campaign') || undefined,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        const analytics = (await import('@/lib/analytics')).default;
        analytics.formSubmit({ formId: 'funnel-checkout-form', formName: 'Funnel Checkout', success: true });

        await analytics.addPaymentInfo('instapay', {
          id: product.id,
          name: product.nameAr,
          price: product.priceAmount
        }, {
          email: formData.email,
          phone: formData.phone
        });

        await analytics.placeOrder({
          orderId: data.orderNumber,
          value: product.priceAmount,
          productId: product.id,
          productName: product.nameAr,
          email: formData.email,
          phone: formData.phone
        });

        await new Promise(resolve => setTimeout(resolve, 500));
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

  const trackFormStart = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    import('@/lib/analytics').then((mod) => {
      mod.default.formStart({ formId: 'funnel-checkout-form', formName: 'Funnel Checkout' });
    }).catch(() => { });
  };

  const handlePhoneChange = (value: string) => {
    trackFormStart();
    let formatted = value.replace(/[^0-9+]/g, '');

    if (formatted.startsWith('01') && !formatted.startsWith('+')) {
      formatted = '+20' + formatted;
    } else if (formatted.startsWith('20') && !formatted.startsWith('+')) {
      formatted = '+' + formatted;
    }

    setFormData({ ...formData, phone: formatted });
  };

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.priceAmount;

  return (
    <section ref={checkoutRef} id="checkout" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">إتمام الطلب</h2>
          <p className="text-lg text-gray-600">املأ بياناتك وابدأ رحلتك نحو الرشاقة</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Order Form */}
          <div>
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
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7DD6A5] ${errors.fullName ? 'border-red-500' : 'border-gray-300'}`}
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
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7DD6A5] ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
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
                  البريد الإلكتروني <span className="text-gray-400">(اختياري)</span>
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => { trackFormStart(); setFormData({ ...formData, email: e.target.value }); }}
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7DD6A5] ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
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
                disabled={submitting || !isFormValid}
                className={`w-full px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 flex items-center justify-center gap-2 ${submitting || !isFormValid
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-[rgb(45,140,95)] hover:bg-[rgb(35,120,80)] active:scale-[0.98] text-white shadow-lg shadow-[rgb(45,140,95)]/30 hover:shadow-xl hover:shadow-[rgb(45,140,95)]/40'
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

              {!isFormValid && !submitting && (
                <p className="text-center text-sm text-gray-500 flex items-center justify-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  يرجى ملء جميع الحقول المطلوبة للمتابعة
                </p>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl p-6 sticky top-24 shadow-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-6">ملخص الطلب</h3>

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
                  <h4 className="font-bold text-gray-900">{product.nameAr}</h4>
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
    </section>
  );
}

export default function FunnelPageClient({ funnel, product }: FunnelPageClientProps) {
  const checkoutRef = useRef<HTMLDivElement>(null);
  
  // Track page view and product view
  useEffect(() => {
    import('@/lib/analytics').then((mod) => {
      mod.default.pageView(funnel.heroHeadline || product.nameAr);
      mod.default.viewContent({ id: product.id, name: product.nameAr, price: product.priceAmount });
    }).catch(() => { });
  }, [funnel, product]);

  const scrollToCheckout = () => {
    checkoutRef.current?.scrollIntoView({ behavior: 'smooth' });
    // Track user initiating checkout from CTA
    import('@/lib/analytics').then((mod) => mod.default.initiateCheckout({ id: product.id, name: product.nameAr, price: product.priceAmount })).catch(() => { });
  };

  // Parse JSON arrays safely
  const benefits = funnel.benefitsList || [];
  const testimonials = funnel.testimonials || [];
  const testimonialImages = funnel.testimonialImages || [];
  const faqItems = funnel.faqItems || [];
  const customBadges = funnel.customBadges || [];
  const visualItems = funnel.visualItems || [];

  // Determine which testimonials component to use
  const hasTestimonialImages = testimonialImages.length > 0;
  const hasTextTestimonials = testimonials.length > 0;

  return (
    <main className="min-h-screen bg-white" dir="rtl">
      <Toaster position="top-center" />
      
      {/* Hero Section */}
      {funnel.heroEnabled && (
        <FunnelHero
          funnel={funnel}
          product={product}
          onCtaClick={scrollToCheckout}
        />
      )}

      {/* Social Proof - Inline style near top */}
      {funnel.socialProofEnabled && (
        <FunnelSocialProof
          purchaseCount={funnel.purchaseCount}
          verifiedBuyers={funnel.verifiedBuyers}
          averageRating={product.averageRating || 4.8}
          totalReviews={product.reviewCount}
          badges={customBadges}
          config={{
            showRating: funnel.showStarRating,
            showVerifiedBadge: true,
            style: 'inline',
          }}
        />
      )}

      {/* Product Details */}
      {funnel.detailsEnabled && (
        <FunnelProductDetails
          product={{
            nameAr: product.nameAr,
            descriptionAr: product.longDescAr,
            shortDescAr: product.shortDescAr,
            benefitsListAr: product.benefitsListAr || undefined,
            whoItsForAr: product.whoItsForAr || undefined,
          }}
          config={{
            title: funnel.detailsHeadline || undefined,
            showSpecs: true,
            showBenefitsList: true,
            showWhoItsFor: true,
          }}
        />
      )}

      {/* Visual Storytelling */}
      {funnel.visualsEnabled && visualItems.length > 0 && (
        <FunnelVisualStorySection
          stories={visualItems.map((item) => ({
            id: item.id || String(item.order),
            imageUrl: item.imageUrl,
            title: item.title || '',
            caption: item.caption,
            order: item.order,
            aspectRatio: item.aspectRatio,
          }))}
          config={{
            title: funnel.visualsHeadline || undefined,
            subtitle: funnel.visualsSubtitle || undefined,
            ctaText: funnel.visualsCtaText || 'احصل عليه الآن',
            layout: (funnel.visualsLayout as 'grid' | 'masonry' | 'carousel') || 'masonry',
            backgroundColor: funnel.visualsBgColor || undefined,
          }}
        />
      )}

      {/* Benefits Section */}
      {funnel.benefitsEnabled && benefits.length > 0 && (
        <FunnelBenefits
          benefits={benefits}
          config={{
            title: funnel.benefitsHeadline || undefined,
            layout: 'grid',
            showNumbers: true,
          }}
        />
      )}

      {/* Social Proof - Banner style */}
      {funnel.socialProofEnabled && (
        <FunnelSocialProof
          purchaseCount={funnel.purchaseCount}
          verifiedBuyers={funnel.verifiedBuyers}
          averageRating={product.averageRating || 4.8}
          totalReviews={product.reviewCount}
          badges={customBadges}
          config={{
            title: 'انضم لآلاف العملاء السعداء',
            showRating: funnel.showStarRating,
            showVerifiedBadge: true,
            showLiveCounter: true,
            style: 'banner',
          }}
        />
      )}

      {/* Testimonials - Image-based (new) or Text-based (legacy) */}
      {funnel.testimonialsEnabled && (
        <>
          {hasTestimonialImages ? (
            <FunnelTestimonialsImages
              images={testimonialImages}
              config={{
                title: funnel.testimonialsHeadline || 'آراء العملاء',
                subtitle: undefined,
                showStats: false,
                backgroundColor: 'bg-gray-50',
              }}
            />
          ) : hasTextTestimonials ? (
            <FunnelTestimonials
              testimonials={testimonials}
              config={{
                title: funnel.testimonialsHeadline || undefined,
                layout: 'carousel',
                autoPlay: true,
                autoPlayInterval: 5000,
              }}
            />
          ) : null}
        </>
      )}

      {/* FAQ */}
      {funnel.faqEnabled && faqItems.length > 0 && (
        <FunnelFAQSection
          faqs={faqItems}
          config={{
            title: funnel.faqHeadline || undefined,
            layout: 'accordion',
            showContact: true,
            contactEmail: 'info@rasheqa.shop',
          }}
        />
      )}

      {/* Checkout Section - Using Main Checkout Component */}
      {funnel.checkoutEnabled && (
        <CheckoutSection
          product={product}
          checkoutRef={checkoutRef}
        />
      )}
    </main>
  );
}
