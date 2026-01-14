import { redirect } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/db';
import { formatPriceNumber, formatDateAr } from '@/lib/utils';
import { auth } from '@/lib/auth';

async function getRefunds() {
  return prisma.refund.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      order: {
        include: {
          product: true,
        },
      },
    },
  });
}

export default async function AdminRefundsPage() {
  const session = await auth();

  if (!session) {
    redirect('/admin/login');
  }

  const refunds = await getRefunds();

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
              className="py-4 border-b-2 border-transparent hover:border-gray-300 text-gray-600"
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
              className="py-4 border-b-2 border-[#286CAF] text-[#286CAF] font-medium"
            >
              المسترجعات
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">طلبات الاسترجاع ({refunds.length})</h2>

        {refunds.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-500">
            لا توجد طلبات استرجاع حتى الآن
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الطلب</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المنتج</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المبلغ</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">السبب</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الحالة</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">التاريخ</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">إجراء</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {refunds.map((refund) => (
                    <tr key={refund.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Link
                          href={`/admin/orders/${refund.orderId}`}
                          className="text-[#286CAF] hover:underline"
                        >
                          {refund.order.orderNumber}
                        </Link>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {refund.order.product.nameAr}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                        {formatPriceNumber(refund.amount)} ج.م
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                        {refund.reason || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          refund.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                          refund.status === 'REQUESTED' ? 'bg-yellow-100 text-yellow-800' :
                          refund.status === 'APPROVED' ? 'bg-blue-100 text-blue-800' :
                          refund.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {refund.status === 'COMPLETED' ? 'مكتمل' :
                           refund.status === 'REQUESTED' ? 'معلق' :
                           refund.status === 'APPROVED' ? 'موافق عليه' :
                           refund.status === 'REJECTED' ? 'مرفوض' :
                           refund.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {formatDateAr(refund.createdAt)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <Link
                          href={`/admin/refunds/${refund.id}`}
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
          </div>
        )}
      </main>
    </div>
  );
}
