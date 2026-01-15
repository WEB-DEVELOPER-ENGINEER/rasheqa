import { redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/db';
import { formatPriceNumber, formatDateAr } from '@/lib/utils';
import { auth } from '@/lib/auth';

async function getStats() {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const [
    totalOrders,
    pendingOrders,
    paidOrders,
    todayOrders,
    monthlyRevenue,
    totalProducts,
    recentOrders,
  ] = await Promise.all([
    prisma.order.count(),
    prisma.order.count({ where: { paymentStatus: 'PENDING_PAYMENT' } }),
    prisma.order.count({ where: { paymentStatus: 'PAID' } }),
    prisma.order.count({ where: { createdAt: { gte: startOfToday } } }),
    prisma.order.aggregate({
      where: { paymentStatus: 'PAID', createdAt: { gte: startOfMonth } },
      _sum: { total: true },
    }),
    prisma.product.count({ where: { isActive: true } }),
    prisma.order.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: { product: true },
    }),
  ]);

  return {
    totalOrders,
    pendingOrders,
    paidOrders,
    todayOrders,
    monthlyRevenue: monthlyRevenue._sum.total || 0,
    totalProducts,
    recentOrders,
  };
}

export default async function AdminDashboardPage() {
  const session = await auth();

  if (!session) {
    redirect('/admin/login');
  }

  const stats = await getStats();

  return (
    <div className="min-h-screen bg-gray-100" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center shadow-sm border border-primary-100 overflow-hidden">
                <Image
                  src="/logo.webp"
                  alt="رشيقة"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">لوحة التحكم</h1>
            </Link>
          </div>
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
              className="py-4 border-b-2 border-[#286CAF] text-[#286CAF] font-medium"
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
              href="/admin/sections"
              className="py-4 border-b-2 border-transparent hover:border-gray-300 text-gray-600"
            >
              الأقسام
            </Link>
            <Link
              href="/admin/funnels"
              className="py-4 border-b-2 border-transparent hover:border-gray-300 text-gray-600"
            >
              صفحات الفانل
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
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">إجمالي الطلبات</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalOrders}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <span className="text-2xl">📦</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">طلبات معلقة</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.pendingOrders}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-full">
                <span className="text-2xl">⏳</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">طلبات اليوم</p>
                <p className="text-3xl font-bold text-green-600">{stats.todayOrders}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <span className="text-2xl">📅</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">إيرادات الشهر</p>
                <p className="text-3xl font-bold text-[#286CAF]">
                  {formatPriceNumber(stats.monthlyRevenue)}
                </p>
                <p className="text-sm text-gray-500">جنيه</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <span className="text-2xl">💰</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
          <h2 className="font-bold text-gray-900 mb-4">إجراءات سريعة</h2>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/admin/orders?status=PENDING_PAYMENT"
              className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg hover:bg-yellow-200 transition-colors"
            >
              الطلبات المعلقة ({stats.pendingOrders})
            </Link>
            <Link
              href="/admin/products/new"
              className="bg-[#7DD6A5] text-white px-4 py-2 rounded-lg hover:bg-[#5FC994] transition-colors"
            >
              إضافة منتج جديد
            </Link>
            <Link
              href="/admin/orders"
              className="bg-[#286CAF] text-white px-4 py-2 rounded-lg hover:bg-[#1e5289] transition-colors"
            >
              عرض كل الطلبات
            </Link>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="font-bold text-gray-900">أحدث الطلبات</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">رقم الطلب</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">العميل</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المنتج</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المبلغ</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الحالة</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">التاريخ</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">إجراء</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {stats.recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {order.orderNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      <div>{order.customerName}</div>
                      <div className="text-xs text-gray-400" dir="ltr">{order.customerPhone}</div>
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
        </div>
      </main>
    </div>
  );
}
