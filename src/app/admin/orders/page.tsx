import { redirect } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { formatPriceNumber, formatDateAr } from '@/lib/utils';
import { auth } from '@/lib/auth';
import { Suspense } from 'react';

interface OrdersPageProps {
  searchParams: Promise<{
    status?: string;
    page?: string;
  }>;
}

async function getOrders(status?: string, page: number = 1) {
  const pageSize = 20;
  const skip = (page - 1) * pageSize;

  const where = status ? { paymentStatus: status as 'PENDING_PAYMENT' | 'PAID' | 'REFUNDED' } : {};

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      skip,
      take: pageSize,
      orderBy: { createdAt: 'desc' },
      include: { product: true },
    }),
    prisma.order.count({ where }),
  ]);

  return {
    orders,
    total,
    totalPages: Math.ceil(total / pageSize),
    currentPage: page,
  };
}

async function OrdersTable({ status, page }: { status?: string; page: number }) {
  const { orders, total, totalPages, currentPage } = await getOrders(status, page);

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b flex items-center justify-between">
          <h2 className="font-bold text-gray-900">
            الطلبات ({total})
          </h2>
          <div className="flex gap-2">
            <Link
              href="/admin/orders"
              className={`px-3 py-1 rounded-lg text-sm ${!status ? 'bg-[#286CAF] text-white' : 'bg-gray-100 text-gray-700'}`}
            >
              الكل
            </Link>
            <Link
              href="/admin/orders?status=PENDING_PAYMENT"
              className={`px-3 py-1 rounded-lg text-sm ${status === 'PENDING_PAYMENT' ? 'bg-yellow-500 text-white' : 'bg-gray-100 text-gray-700'}`}
            >
              معلق
            </Link>
            <Link
              href="/admin/orders?status=PAID"
              className={`px-3 py-1 rounded-lg text-sm ${status === 'PAID' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-700'}`}
            >
              مدفوع
            </Link>
            <Link
              href="/admin/orders?status=REFUNDED"
              className={`px-3 py-1 rounded-lg text-sm ${status === 'REFUNDED' ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-700'}`}
            >
              مسترجع
            </Link>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">رقم الطلب</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">العميل</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الهاتف</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المنتج</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المبلغ</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الحالة</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">التاريخ</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">إجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {order.orderNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {order.customerName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600" dir="ltr">
                    <a 
                      href={`https://wa.me/${order.customerPhone.replace('+', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#25D366] hover:underline"
                    >
                      {order.customerPhone}
                    </a>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {order.product.nameAr}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                    {formatPriceNumber(order.total)} ج.م
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      order.paymentStatus === 'PAID' ? 'bg-green-100 text-green-800' :
                      order.paymentStatus === 'PENDING_PAYMENT' ? 'bg-yellow-100 text-yellow-800' :
                      order.paymentStatus === 'REFUNDED' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {order.paymentStatus === 'PAID' ? 'مدفوع' :
                       order.paymentStatus === 'PENDING_PAYMENT' ? 'معلق' :
                       order.paymentStatus === 'REFUNDED' ? 'مسترجع' :
                       order.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {formatDateAr(order.createdAt)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="text-[#286CAF] hover:underline"
                    >
                      عرض
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-4 border-t flex items-center justify-center gap-2">
            {currentPage > 1 && (
              <Link
                href={`/admin/orders?${status ? `status=${status}&` : ''}page=${currentPage - 1}`}
                className="px-3 py-1 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                السابق
              </Link>
            )}
            <span className="text-gray-600">
              صفحة {currentPage} من {totalPages}
            </span>
            {currentPage < totalPages && (
              <Link
                href={`/admin/orders?${status ? `status=${status}&` : ''}page=${currentPage + 1}`}
                className="px-3 py-1 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                التالي
              </Link>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default async function AdminOrdersPage({ searchParams }: OrdersPageProps) {
  const session = await auth();

  if (!session) {
    redirect('/admin/login');
  }

  const params = await searchParams;
  const status = params.status;
  const page = parseInt(params.page || '1', 10);

  return (
    <div className="min-h-screen bg-gray-100" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">لوحة التحكم</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">مرحباً، {session.user?.name}</span>
            <Link
              href="/api/auth/signout"
              className="text-red-600 hover:underline text-sm"
            >
              تسجيل خروج
            </Link>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6 overflow-x-auto">
            <Link
              href="/admin/dashboard"
              className="py-4 border-b-2 border-transparent hover:border-gray-300 text-gray-600"
            >
              الرئيسية
            </Link>
            <Link
              href="/admin/orders"
              className="py-4 border-b-2 border-[#286CAF] text-[#286CAF] font-medium"
            >
              الطلبات
            </Link>
            <Link
              href="/admin/products"
              className="py-4 border-b-2 border-transparent hover:border-gray-300 text-gray-600"
            >
              المنتجات
            </Link>
            <Link
              href="/admin/refunds"
              className="py-4 border-b-2 border-transparent hover:border-gray-300 text-gray-600"
            >
              المسترجعات
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense fallback={<div className="text-center py-8">جاري التحميل...</div>}>
          <OrdersTable status={status} page={page} />
        </Suspense>
      </main>
    </div>
  );
}
