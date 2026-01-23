'use client';

import { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface PaymentSuccessHandlerProps {
  orderNumber: string;
  customerEmail?: string | null;
  customerPhone?: string | null;
}

export default function PaymentSuccessHandler({ orderNumber, customerEmail, customerPhone }: PaymentSuccessHandlerProps) {
  const searchParams = useSearchParams();
  const paymentStatus = searchParams.get('paymentStatus');
  const statusParam = searchParams.get('status');
  const transactionId = searchParams.get('transactionId');
  const merchantOrderId = searchParams.get('merchantOrderId');
  const amount = searchParams.get('amount');
  const currency = searchParams.get('currency');

  // Kashier or our own redirect might use different param names
  const isPaymentSuccess =
    paymentStatus === 'SUCCESS' ||
    paymentStatus === 'success' ||
    paymentStatus === 'PAID' ||
    statusParam === 'success' ||
    statusParam === 'SUCCESS';

  const [status, setStatus] = useState<'idle' | 'checking' | 'success' | 'error'>(
    isPaymentSuccess ? 'checking' : 'idle'
  );
  const [accessLink, setAccessLink] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const hasVerified = useRef(false);

  useEffect(() => {
    // Only process if we have payment success params and haven't verified yet
    if (isPaymentSuccess && !hasVerified.current) {
      hasVerified.current = true;

      fetch('/api/checkout/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderNumber,
          paymentStatus,
          transactionId,
          merchantOrderId,
          amount,
          currency,
          sessionId: typeof window !== 'undefined' ? sessionStorage.getItem('analytics_session_id') : undefined,
          utmSource: typeof window !== 'undefined' ? sessionStorage.getItem('utm_source') : undefined,
          utmMedium: typeof window !== 'undefined' ? sessionStorage.getItem('utm_medium') : undefined,
          utmCampaign: typeof window !== 'undefined' ? sessionStorage.getItem('utm_campaign') : undefined,
        }),
      })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setStatus('success');
            setAccessLink(data.accessLink);
            // fire client purchase event for external pixels
            import('@/lib/analytics').then((mod) => {
              mod.default.purchase({
                orderId: orderNumber,
                value: data.total ? data.total / 100 : (Number(amount) || 0),
                currency: currency || 'EGP',
                productId: data.productId || '',
                productName: data.productName || '',
                email: customerEmail || undefined,
                phone: customerPhone || undefined
              });
            }).catch(() => { });
          } else {
            setStatus('error');
            setError(data.error || 'فشل التحقق من الدفع');
          }
        })
        .catch(err => {
          console.error('Payment verification error:', err);
          setStatus('error');
          setError('حدث خطأ أثناء التحقق من الدفع');
        });
    }
  }, [isPaymentSuccess, orderNumber, paymentStatus, transactionId, merchantOrderId, amount, currency]);

  if (status === 'idle') {
    return null; // Don't show anything if no payment was made
  }

  return (
    <div className="mb-8">
      {status === 'checking' && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 text-center">
          <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <h2 className="text-xl font-bold text-blue-800 mb-2">جاري التحقق من الدفع...</h2>
          <p className="text-blue-600">يرجى الانتظار قليلاً</p>
        </div>
      )}

      {status === 'success' && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-green-800 mb-2">تم الدفع بنجاح!</h2>
          <p className="text-green-600 mb-4">
            شكراً لك! تم تأكيد الدفع وإرسال رابط الوصول إلى بريدك الإلكتروني.
          </p>
          {customerEmail && (
            <p className="text-gray-600 mb-4">
              تم إرسال رابط الوصول إلى: <strong>{customerEmail}</strong>
            </p>
          )}
          {accessLink && (
            <Link
              href={accessLink}
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-bold transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              الوصول إلى المنتج الآن
            </Link>
          )}
        </div>
      )}

      {status === 'error' && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
          <div className="text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-red-800 mb-2">حدث خطأ</h2>
          <p className="text-red-600 mb-4">{error}</p>
          <p className="text-gray-600 text-sm">
            إذا تم خصم المبلغ من حسابك، يرجى التواصل معنا عبر واتساب
          </p>
        </div>
      )}
    </div>
  );
}
