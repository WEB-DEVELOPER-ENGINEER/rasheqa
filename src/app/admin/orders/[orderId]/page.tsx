'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import toast, { Toaster } from 'react-hot-toast';
import { getSiteUrl } from '@/lib/utils';
import analytics from '@/lib/analytics';

interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string | null;
  paymentStatus: string;
  total: number;
  createdAt: string;
  paidAt: string | null;
  downloaded: boolean;
  downloadCount: number;
  product: {
    id: string;
    nameAr: string;
  };
  downloadLinks: {
    id: string;
    secureToken: string;
    viewCount: number;
    expiresAt: string;
    isActive: boolean;
    deviceBoundAt: string | null;
  }[];
}

export default function AdminOrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.orderId as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    fetchOrder();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const response = await fetch(`/api/admin/orders/${orderId}`);
      if (response.ok) {
        const data = await response.json();
        setOrder(data);
      } else {
        toast.error('الطلب غير موجود');
        router.push('/admin/orders');
      }
    } catch {
      toast.error('حدث خطأ في تحميل الطلب');
    } finally {
      setLoading(false);
    }
  };

  const handleApprovePayment = async () => {
    if (!order) return;
    setActionLoading('approve');

    try {
      const response = await fetch(`/api/admin/orders/${orderId}/approve`, {
        method: 'POST',
      });

      if (response.ok) {
        toast.success('تم تأكيد الدفع بنجاح');

        // Fire Purchase event for analytics
        await analytics.purchase({
          orderId: order.orderNumber,
          value: order.total / 100,
          productId: order.product.id,
          productName: order.product.nameAr,
          currency: 'EGP',
          email: order.customerEmail || undefined,
          phone: order.customerPhone
        });

        fetchOrder();
      } else {
        const data = await response.json();
        toast.error(data.error || 'حدث خطأ');
      }
    } catch {
      toast.error('حدث خطأ في تأكيد الدفع');
    } finally {
      setActionLoading(null);
    }
  };

  const handleGenerateAccessLink = async () => {
    if (!order) return;
    setActionLoading('generate');

    try {
      const response = await fetch(`/api/admin/orders/${orderId}/generate-link`, {
        method: 'POST',
      });

      if (response.ok) {
        toast.success('تم إنشاء رابط الوصول بنجاح');
        fetchOrder();
      } else {
        const data = await response.json();
        toast.error(data.error || 'حدث خطأ');
      }
    } catch {
      toast.error('حدث خطأ في إنشاء الرابط');
    } finally {
      setActionLoading(null);
    }
  };

  const handleRevokeLink = async (linkId: string) => {
    setActionLoading(`revoke-${linkId}`);

    try {
      const response = await fetch(`/api/admin/download-links/${linkId}/revoke`, {
        method: 'POST',
      });

      if (response.ok) {
        toast.success('تم إلغاء الرابط');
        fetchOrder();
      } else {
        const data = await response.json();
        toast.error(data.error || 'حدث خطأ');
      }
    } catch {
      toast.error('حدث خطأ في إلغاء الرابط');
    } finally {
      setActionLoading(null);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('تم النسخ!');
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatPrice = (amount: number) => {
    return (amount / 100).toLocaleString('ar-EG');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#286CAF] border-t-transparent"></div>
      </div>
    );
  }

  if (!order) {
    return null;
  }

  // Use getSiteUrl for consistent links
  const siteUrl = getSiteUrl();

  return (
    <div className="min-h-screen bg-gray-100" dir="rtl">
      <Toaster position="top-center" />

      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/orders" className="text-gray-600 hover:text-gray-900">
              ← العودة للطلبات
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">تفاصيل الطلب</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Details */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-gray-900 text-xl">معلومات الطلب</h2>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${order.paymentStatus === 'PAID' ? 'bg-green-100 text-green-800' :
                  order.paymentStatus === 'PENDING_PAYMENT' ? 'bg-yellow-100 text-yellow-800' :
                    order.paymentStatus === 'REFUNDED' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                  }`}>
                  {order.paymentStatus === 'PAID' ? 'مدفوع' :
                    order.paymentStatus === 'PENDING_PAYMENT' ? 'معلق' :
                      order.paymentStatus === 'REFUNDED' ? 'مسترجع' :
                        order.paymentStatus}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-500 text-sm">رقم الطلب</p>
                  <p className="font-medium text-gray-900">{order.orderNumber}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">تاريخ الطلب</p>
                  <p className="font-medium text-gray-900">{formatDate(order.createdAt)}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">المنتج</p>
                  <p className="font-medium text-gray-900">{order.product.nameAr}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">المبلغ</p>
                  <p className="font-medium text-gray-900">{formatPrice(order.total)} ج.م</p>
                </div>
                {order.paidAt && (
                  <div>
                    <p className="text-gray-500 text-sm">تاريخ الدفع</p>
                    <p className="font-medium text-gray-900">{formatDate(order.paidAt)}</p>
                  </div>
                )}
                <div>
                  <p className="text-gray-500 text-sm">التحميل</p>
                  <p className="font-medium text-gray-900">
                    {order.downloaded ? `نعم (${order.downloadCount} مرة)` : 'لا'}
                  </p>
                </div>
              </div>
            </div>

            {/* Customer Info */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="font-bold text-gray-900 text-xl mb-6">معلومات العميل</h2>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-500 text-sm">الاسم</p>
                  <p className="font-medium text-gray-900">{order.customerName}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">رقم الهاتف</p>
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-gray-900" dir="ltr">{order.customerPhone}</p>
                    <a
                      href={`https://wa.me/${order.customerPhone.replace('+', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#25D366] hover:underline text-sm"
                    >
                      واتساب
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Download Links */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-gray-900 text-xl">روابط الوصول</h2>
                {order.paymentStatus === 'PAID' && (
                  <button
                    onClick={handleGenerateAccessLink}
                    disabled={actionLoading === 'generate'}
                    className="bg-[#7DD6A5] hover:bg-[#5FC994] text-white px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50"
                  >
                    {actionLoading === 'generate' ? 'جاري الإنشاء...' : 'إنشاء رابط جديد'}
                  </button>
                )}
              </div>

              {order.downloadLinks.length === 0 ? (
                <p className="text-gray-500 text-center py-8">لا توجد روابط وصول حتى الآن</p>
              ) : (
                <div className="space-y-4">
                  {order.downloadLinks.map((link) => (
                    <div key={link.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${link.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}>
                          {link.isActive ? 'نشط' : 'ملغي'}
                        </span>
                        <span className="text-gray-500 text-sm">
                          المشاهدات: {link.viewCount}
                        </span>
                      </div>

                      <div className="bg-gray-100 rounded p-3 mb-3">
                        <div className="flex items-center justify-between gap-2">
                          <code className="text-sm text-gray-800 break-all" dir="ltr">
                            {getSiteUrl(`/view/${link.secureToken}`)}
                          </code>
                          <button
                            onClick={() => copyToClipboard(getSiteUrl(`/view/${link.secureToken}`))}
                            className="text-[#286CAF] hover:underline text-sm flex-shrink-0"
                          >
                            نسخ
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                        <div>
                          <span className="text-gray-500">ينتهي: </span>
                          {formatDate(link.expiresAt)}
                        </div>
                        <div>
                          <span className="text-gray-500">مرتبط بجهاز: </span>
                          {link.deviceBoundAt ? 'نعم' : 'لا'}
                        </div>
                      </div>

                      {link.isActive && (
                        <button
                          onClick={() => handleRevokeLink(link.id)}
                          disabled={actionLoading === `revoke-${link.id}`}
                          className="text-red-600 hover:underline text-sm"
                        >
                          {actionLoading === `revoke-${link.id}` ? 'جاري الإلغاء...' : 'إلغاء الرابط'}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Actions Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-4">الإجراءات</h2>

              <div className="space-y-3">
                {order.paymentStatus === 'PENDING_PAYMENT' && (
                  <button
                    onClick={handleApprovePayment}
                    disabled={actionLoading === 'approve'}
                    className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-xl font-medium disabled:opacity-50"
                  >
                    {actionLoading === 'approve' ? 'جاري التأكيد...' : '✓ تأكيد الدفع'}
                  </button>
                )}

                <a
                  href={`https://wa.me/${order.customerPhone.replace('+', '')}?text=${encodeURIComponent(
                    order.paymentStatus === 'PENDING_PAYMENT'
                      ? `مرحباً ${order.customerName}!\n\nشكراً لطلبك رقم ${order.orderNumber}.\n\nهل تم التحويل؟ يرجى إرسال إيصال الدفع.`
                      : `مرحباً ${order.customerName}!\n\nتم تأكيد طلبك رقم ${order.orderNumber}.\n\nإليك رابط الوصول للمحتوى:\n${getSiteUrl(`/view/${order.downloadLinks[0]?.secureToken || '[سيتم إنشاؤه]'}`)}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center bg-[#25D366] hover:bg-[#1fb855] text-white px-4 py-3 rounded-xl font-medium"
                >
                  📱 مراسلة واتساب
                </a>

                {order.paymentStatus === 'PAID' && (
                  <Link
                    href={`/admin/refunds/new?orderId=${order.id}`}
                    className="block w-full text-center bg-red-100 text-red-700 px-4 py-3 rounded-xl font-medium hover:bg-red-200"
                  >
                    طلب استرجاع
                  </Link>
                )}
              </div>
            </div>

            {/* WhatsApp Templates */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-4">قوالب الرسائل</h2>

              <div className="space-y-3">
                <button
                  onClick={() => copyToClipboard(`مرحباً ${order.customerName}!\n\nتم استلام طلبك رقم ${order.orderNumber} وجاري مراجعته.\n\nيرجى إرسال إيصال الدفع.\n\nشكراً لك! 🙏`)}
                  className="w-full text-right bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-lg text-sm"
                >
                  📋 تأكيد استلام الطلب
                </button>
                <button
                  onClick={() => copyToClipboard(`مرحباً ${order.customerName}!\n\nتم تأكيد الدفع بنجاح ✅\n\nإليك رابط الوصول للمحتوى:\n${getSiteUrl(`/view/${order.downloadLinks[0]?.secureToken || '[رابط]'}`)}\n\n⚠️ ملاحظة: الرابط مخصص لجهازك فقط ولا يمكن مشاركته.\n\nبالتوفيق! 💪`)}
                  className="w-full text-right bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-lg text-sm"
                >
                  📋 إرسال رابط الوصول
                </button>
                <button
                  onClick={() => copyToClipboard(`مرحباً ${order.customerName}!\n\nلم نستلم إيصال الدفع بعد للطلب رقم ${order.orderNumber}.\n\nهل تحتاج أي مساعدة؟`)}
                  className="w-full text-right bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-lg text-sm"
                >
                  📋 متابعة الدفع
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
