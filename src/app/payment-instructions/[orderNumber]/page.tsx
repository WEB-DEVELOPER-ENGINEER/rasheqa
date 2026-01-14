import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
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
  const instapayNumber = process.env.INSTAPAY_PHONE || '01000000000';
  const instapayName = process.env.INSTAPAY_NAME || 'رشيقة';
  const whatsappNumber = process.env.WHATSAPP_NUMBER || '+201000000000';

  // WhatsApp message for payment confirmation
  const whatsappMessage = `السلام عليكم 👋
أنا أكملت الدفع للطلب رقم: ${order.orderNumber}
المنتج: ${order.product.nameAr}
المبلغ: ${formatPriceNumber(order.total)} جنيه

أرجو تأكيد الطلب وإرسال رابط الوصول 🙏`;

  const whatsappLink = getWhatsAppLink(whatsappNumber, whatsappMessage);

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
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

          {/* Payment Steps */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">خطوات الدفع</h2>
            
            <div className="space-y-6">
              {/* Step 1 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#286CAF] rounded-full flex items-center justify-center text-white font-bold">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-2">افتح تطبيق المحفظة الإلكترونية</h3>
                  <p className="text-gray-600">
                    فودافون كاش، اتصالات كاش، أورانج كاش، أو أي محفظة تدعم Instapay
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#286CAF] rounded-full flex items-center justify-center text-white font-bold">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-2">اختر تحويل Instapay</h3>
                  <p className="text-gray-600">
                    من قائمة الخدمات، اختر &quot;تحويل&quot; ثم &quot;Instapay&quot;
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#286CAF] rounded-full flex items-center justify-center text-white font-bold">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-2">أدخل بيانات التحويل</h3>
                  <div className="bg-gray-50 rounded-xl p-4 mt-2">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">رقم المحفظة</span>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-lg text-gray-900 font-mono" dir="ltr">
                            {instapayNumber}
                          </span>
                          <button 
                            className="text-[#286CAF] hover:text-[#1e5289] text-sm"
                            onClick={() => navigator.clipboard.writeText(instapayNumber)}
                          >
                            نسخ
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">اسم المستلم</span>
                        <span className="font-bold text-gray-900">{instapayName}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">المبلغ</span>
                        <span className="font-bold text-xl text-[#7DD6A5]">
                          {formatPriceNumber(order.total)} جنيه
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#7DD6A5] rounded-full flex items-center justify-center text-white font-bold">
                  4
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-2">أرسل إيصال الدفع على واتساب</h3>
                  <p className="text-gray-600 mb-4">
                    بعد إتمام التحويل، أرسل لنا صورة من إيصال التحويل (سكرين شوت) على واتساب
                  </p>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#22c55e] text-white px-6 py-3 rounded-xl font-bold transition-colors"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    أرسل إيصال الدفع على واتساب
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Important Notes */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 mb-8">
            <h3 className="font-bold text-yellow-800 mb-3">ملاحظات هامة</h3>
            <ul className="space-y-2 text-yellow-800">
              <li className="flex items-start gap-2">
                <span className="text-yellow-600">•</span>
                <span>سيتم إرسال رابط الوصول خلال <strong>6 ساعات كحد أقصى</strong> بعد التأكد من الدفع</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-600">•</span>
                <span>يرجى إرسال <strong>رقم الطلب</strong> مع إيصال الدفع</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-600">•</span>
                <span>رابط الوصول سيعمل على <strong>جهاز واحد فقط</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-600">•</span>
                <span>لديك <strong>ضمان استرجاع المال لمدة 14 يوم</strong></span>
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
