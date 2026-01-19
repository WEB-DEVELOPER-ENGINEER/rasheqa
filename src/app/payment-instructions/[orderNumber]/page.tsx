import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PaymentMethodSelector from '@/components/payment/PaymentMethodSelector';
import PaymentSuccessHandler from '@/components/payment/PaymentSuccessHandler';
import TrackPageView from '@/components/TrackPageView';
import { prisma } from '@/lib/db';
import { formatPriceNumber, getWhatsAppLink } from '@/lib/utils';

interface PaymentInstructionsPageProps {
  params: Promise<{ orderNumber: string }>;
}

export const metadata: Metadata = {
  title: 'تعليمات الدفع | رشيقة',
  description: 'أكمل عملية الدفع لاستلام منتجك',
};

async function getOrder(orderNumber: string) {
  try {
    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: {
        product: true,
      },
    });
    return order;
  } catch (error) {
    console.error('Error fetching order:', error);
    return null;
  }
}

export default async function PaymentInstructionsPage({ params }: PaymentInstructionsPageProps) {
  const { orderNumber } = await params;
  const order = await getOrder(orderNumber);

  if (!order) {
    notFound();
  }

  // Instapay wallet number - this should be configured in environment
  const instapayNumber = process.env.INSTAPAY_PHONE || '01029307157';
  const instapayName = process.env.INSTAPAY_NAME || 'رشيقة';
  const whatsappNumber = process.env.WHATSAPP_NUMBER || '+201029307157';

  return (
    <main className="min-h-screen bg-white">
      <Header />
      <TrackPageView
        pageName="تعليمات الدفع"
        pageType="checkout"
        additionalData={{
          order_number: order.orderNumber,
          product_id: order.product.id,
          product_name: order.product.nameAr,
          value: order.total / 100
        }}
      />

      <div className="pt-20">
        {/* Breadcrumb */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="text-sm text-gray-500">
            <Link href="/" className="hover:text-[#286CAF]">الرئيسية</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">تعليمات الدفع</span>
          </nav>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Payment Success Handler - processes Kashier callback */}
          <Suspense fallback={null}>
            <PaymentSuccessHandler
              orderNumber={order.orderNumber}
              customerEmail={order.customerEmail}
              customerPhone={order.customerPhone}
            />
          </Suspense>

          {/* Success Message */}
          <div className="bg-[#7DD6A5]/10 border border-[#7DD6A5] rounded-2xl p-6 mb-8 text-center">
            <div className="text-5xl mb-4">✅</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              تم إنشاء طلبك بنجاح!
            </h1>
            <p className="text-gray-600">
              رقم الطلب: <span className="font-bold text-[#286CAF]">{order.orderNumber}</span>
            </p>
          </div>

          {/* Order Summary */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-8">
            <h2 className="font-bold text-gray-900 mb-4">ملخص الطلب</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">المنتج</span>
                <span className="font-medium text-gray-900">{order.product.nameAr}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">الاسم</span>
                <span className="font-medium text-gray-900">{order.customerName}</span>
              </div>
              <div className="flex justify-between border-t border-gray-200 pt-3 mt-3">
                <span className="text-lg font-bold text-gray-900">المبلغ المطلوب</span>
                <span className="text-lg font-bold text-[#286CAF]">
                  {formatPriceNumber(order.total)} جنيه
                </span>
              </div>
            </div>
          </div>

          {/* Payment Method Selector */}
          <PaymentMethodSelector
            order={{
              orderNumber: order.orderNumber,
              total: order.total,
              customerName: order.customerName,
              productName: order.product.nameAr,
              productId: order.product.id,
              customerEmail: order.customerEmail,
              customerPhone: order.customerPhone,
            }}
            initialPaymentMethod={order.paymentMethod as 'card' | 'instapay' | null}
            instapayNumber={instapayNumber}
            instapayName={instapayName}
            whatsappNumber={whatsappNumber}
          />

          {/* Important Notes */}
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mt-8 mb-8">
            <h3 className="font-bold text-blue-800 mb-3">ملاحظات هامة</h3>
            <ul className="space-y-2 text-blue-800">
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span><strong>الدفع بالبطاقة:</strong> تسليم فوري تلقائي على البريد الإلكتروني</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span><strong>InstaPay:</strong> أرسل إيصال الدفع مع رقم الطلب على واتساب</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                <span>رابط الوصول سيعمل على <strong>جهاز واحد فقط</strong></span>
              </li>
            </ul>
          </div>

          {/* Need Help */}
          <div className="text-center">
            <p className="text-gray-600 mb-4">
              تحتاج مساعدة؟ تواصل معنا على واتساب
            </p>
            <a
              href={getWhatsAppLink(whatsappNumber, 'السلام عليكم، أحتاج مساعدة بخصوص الطلب رقم: ' + order.orderNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#286CAF] hover:underline font-medium"
            >
              تواصل مع الدعم الفني
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
