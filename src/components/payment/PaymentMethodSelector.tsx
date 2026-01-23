'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import SecureInstapayQR from '@/components/payment/SecureInstapayQR';
import { formatPriceNumber, getWhatsAppLink } from '@/lib/utils';
import analytics from '@/lib/analytics';

interface PaymentMethodSelectorProps {
  order: {
    orderNumber: string;
    total: number;
    customerName: string;
    productName: string;
    productId: string;
    customerEmail?: string | null;
    customerPhone?: string | null;
  };
  initialPaymentMethod?: 'card' | 'instapay' | null;
  instapayNumber: string;
  instapayName: string;
  whatsappNumber: string;
}

type PaymentMethod = 'none' | 'instapay' | 'kashier';

export default function PaymentMethodSelector({
  order,
  initialPaymentMethod,
  instapayNumber,
  instapayName,
  whatsappNumber,
}: PaymentMethodSelectorProps) {
  // Map initial payment method: 'card' -> 'kashier', 'instapay' -> 'instapay', else 'none'
  const getInitialMethod = (): PaymentMethod => {
    if (initialPaymentMethod === 'card') return 'kashier';
    if (initialPaymentMethod === 'instapay') return 'instapay';
    return 'none';
  };

  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(getInitialMethod);
  const [showChangeOption, setShowChangeOption] = useState(!!initialPaymentMethod);

  // Track payment method selection
  useEffect(() => {
    if (selectedMethod === 'none') return;

    analytics.addPaymentInfo(selectedMethod === 'kashier' ? 'card' : 'instapay', {
      id: order.productId,
      name: order.productName,
      price: order.total / 100
    });
  }, [selectedMethod, order.productId, order.productName, order.total]);

  // WhatsApp message for payment confirmation
  const whatsappMessage = `السلام عليكم 👋
أنا أكملت الدفع للطلب رقم: ${order.orderNumber}
المنتج: ${order.productName}
المبلغ: ${formatPriceNumber(order.total)} جنيه

أرجو تأكيد الطلب وإرسال رابط الوصول 🙏`;

  const whatsappLink = getWhatsAppLink(whatsappNumber, whatsappMessage);

  // If we have an initial method, show instructions directly without selection UI
  const hasPreselectedMethod = showChangeOption && selectedMethod !== 'none';

  const handleKashierRedirect = async () => {
    // Fire analytics
    await analytics.addPaymentInfo('card', {
      id: order.productId,
      name: order.productName,
      price: order.total / 100
    }, {
      email: order.customerEmail || undefined,
      phone: order.customerPhone || undefined
    });

    analytics.track('click_pay_now', {
      order_number: order.orderNumber,
      product_id: order.productId,
      value: order.total / 100
    });

    // Small delay to ensure analytics are sent before leaving the page
    await new Promise(resolve => setTimeout(resolve, 500));

    // Redirect to Kashier creation endpoint
    window.location.href = `/api/checkout/create-payment?orderNumber=${order.orderNumber}`;
  };

  return (
    <div className="space-y-6">
      {/* Payment Method Header - show "change" option if preselected */}
      {hasPreselectedMethod ? (
        <div className="bg-white border border-gray-200 rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${selectedMethod === 'kashier' ? 'bg-[#7DD6A5]' : 'bg-[#286CAF]'
                }`}>
                {selectedMethod === 'kashier' ? (
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                )}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {selectedMethod === 'kashier' ? 'الدفع ببطاقة ائتمان' : 'الدفع عبر InstaPay'}
                </h2>
                <p className="text-sm text-gray-500">
                  {selectedMethod === 'kashier' ? 'Visa / Mastercard' : 'محفظة إلكترونية'}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setShowChangeOption(false);
                setSelectedMethod('none');
              }}
              className="text-[#286CAF] hover:text-[#1e5a9a] text-sm font-medium flex items-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              تغيير طريقة الدفع
            </button>
          </div>
        </div>
      ) : (
        /* Payment Method Selection - full selection UI */
        <div className="bg-white border border-gray-200 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">اختر طريقة الدفع</h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {/* InstaPay Option */}
            <button
              onClick={() => setSelectedMethod(selectedMethod === 'instapay' ? 'none' : 'instapay')}
              className={`p-4 rounded-xl border-2 transition-all text-right ${selectedMethod === 'instapay'
                ? 'border-[#286CAF] bg-[#286CAF]/5'
                : 'border-gray-200 hover:border-gray-300'
                }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${selectedMethod === 'instapay' ? 'bg-[#286CAF]' : 'bg-gray-100'
                  }`}>
                  <svg
                    className={`w-6 h-6 ${selectedMethod === 'instapay' ? 'text-white' : 'text-gray-500'}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">InstaPay</h3>
                  <p className="text-sm text-gray-500">محفظة إلكترونية</p>
                </div>
              </div>
              {selectedMethod === 'instapay' && (
                <div className="mt-3 flex items-center gap-2 text-[#286CAF] text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>تم الاختيار</span>
                </div>
              )}
            </button>

            {/* Kashier/Card Option - Coming Soon or Active */}
            <button
              onClick={() => setSelectedMethod(selectedMethod === 'kashier' ? 'none' : 'kashier')}
              className={`p-4 rounded-xl border-2 transition-all text-right ${selectedMethod === 'kashier'
                ? 'border-[#7DD6A5] bg-[#7DD6A5]/5'
                : 'border-gray-200 hover:border-gray-300'
                }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${selectedMethod === 'kashier' ? 'bg-[#7DD6A5]' : 'bg-gray-100'
                  }`}>
                  <svg
                    className={`w-6 h-6 ${selectedMethod === 'kashier' ? 'text-white' : 'text-gray-500'}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">بطاقة ائتمان</h3>
                  <p className="text-sm text-gray-500">Visa / Mastercard</p>
                </div>
              </div>
              {selectedMethod === 'kashier' && (
                <div className="mt-3 flex items-center gap-2 text-[#7DD6A5] text-sm">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>تم الاختيار</span>
                </div>
              )}
            </button>
          </div>
        </div>
      )}

      {/* InstaPay Payment Details - Only shown when selected */}
      {selectedMethod === 'instapay' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
          {/* Secure QR Component */}
          <SecureInstapayQR orderNumber={order.orderNumber} />

          {/* Manual Steps (fallback) */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h3 className="font-bold text-gray-900 mb-4">أو أدخل البيانات يدوياً</h3>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-[#286CAF] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  1
                </div>
                <div className="flex-1">
                  <p className="text-gray-600">
                    افتح تطبيق المحفظة واختر &quot;تحويل Instapay&quot;
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-[#286CAF] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  2
                </div>
                <div className="flex-1">
                  <p className="text-gray-600 mb-2">
                    أدخل بيانات المستلم:
                  </p>
                  <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-sm">رقم المحفظة</span>
                      <span className="font-bold font-mono" dir="ltr">{instapayNumber}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-sm">الاسم</span>
                      <span className="font-bold">{instapayName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-sm">المبلغ</span>
                      <span className="font-bold text-[#7DD6A5]">{formatPriceNumber(order.total)} جنيه</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 bg-[#7DD6A5] rounded-full flex items-center justify-center text-white font-bold text-sm">
                  3
                </div>
                <div className="flex-1">
                  <p className="text-gray-600 mb-3">
                    بعد إتمام التحويل، أرسل صورة الإيصال على واتساب:
                  </p>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#22c55e] text-white px-6 py-3 rounded-xl font-bold transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    أرسل إيصال الدفع
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Kashier/Card Payment - Redirect to Kashier */}
      {selectedMethod === 'kashier' && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="text-center">
            <div className="w-16 h-16 bg-[#7DD6A5]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[#7DD6A5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-bold text-gray-900 mb-2">الدفع ببطاقة الائتمان</h3>
            <p className="text-gray-500 mb-2">
              ستنتقل إلى صفحة الدفع الآمنة لإتمام العملية
            </p>
            <p className="text-[#7DD6A5] text-sm font-medium mb-6 flex items-center justify-center gap-1">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              تسليم فوري تلقائي على البريد الإلكتروني
            </p>
            <button
              onClick={handleKashierRedirect}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#7DD6A5] to-[#5bc48a] hover:from-[#6bc996] hover:to-[#4ab37a] active:scale-[0.98] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-[#7DD6A5]/25 hover:shadow-xl hover:shadow-[#7DD6A5]/40 transition-all duration-200"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              ادفع الآن - {formatPriceNumber(order.total)} جنيه
            </button>
            <p className="text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              مشفر وآمن 100%
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
