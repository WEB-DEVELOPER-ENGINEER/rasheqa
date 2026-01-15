import { redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { prisma } from '@/lib/db';
import { formatPriceNumber } from '@/lib/utils';
import { auth } from '@/lib/auth';

async function getProducts() {
  return prisma.product.findMany({
    orderBy: { displayOrder: 'asc' },
  });
}

export default async function AdminProductsPage() {
  const session = await auth();

  if (!session) {
    redirect('/admin/login');
  }

  const products = await getProducts();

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
              className="py-4 border-b-2 border-[#286CAF] text-[#286CAF] font-medium"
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
              صفحات الهبوط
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
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">المنتجات ({products.length})</h2>
          <Link
            href="/admin/products/new"
            className="bg-[#7DD6A5] hover:bg-[#5FC994] text-white px-4 py-2 rounded-lg font-medium"
          >
            + إضافة منتج
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الصورة</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الاسم</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">السعر</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">التقييم</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الترتيب</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الحالة</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">إجراء</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="w-16 h-12 bg-gray-100 rounded-lg overflow-hidden">
                        {product.coverImageUrl ? (
                          <Image
                            src={product.coverImageUrl}
                            alt={product.nameAr}
                            width={64}
                            height={48}
                            className="object-cover w-full h-full"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-2xl">📚</div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{product.nameAr}</div>
                      <div className="text-sm text-gray-500">{product.slug}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-medium text-gray-900">{formatPriceNumber(product.priceAmount)} ج.م</div>
                      {product.compareAtPrice && (
                        <div className="text-sm text-gray-400 line-through">
                          {formatPriceNumber(product.compareAtPrice)} ج.م
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {product.averageRating ? (
                        <span>⭐ {product.averageRating.toFixed(1)} ({product.reviewCount})</span>
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {product.displayOrder}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        product.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {product.isActive ? 'نشط' : 'غير نشط'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-2">
                        <Link
                          href={`/admin/products/${product.id}`}
                          className="text-[#286CAF] hover:underline"
                        >
                          تعديل
                        </Link>
                        <Link
                          href={`/products/${product.slug}`}
                          target="_blank"
                          className="text-gray-500 hover:underline"
                        >
                          معاينة
                        </Link>
                      </div>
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
