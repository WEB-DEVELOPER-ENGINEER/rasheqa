import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import Link from 'next/link';

export default async function AdminFunnelsPage() {
  const session = await auth();
  
  if (!session) {
    redirect('/admin/login');
  }

  const funnels = await prisma.productFunnel.findMany({
    include: {
      product: {
        select: {
          id: true,
          nameAr: true,
          slug: true,
          coverImageUrl: true,
        }
      }
    },
    orderBy: {
      createdAt: 'desc'
    }
  });

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">إدارة صفحات الفانل</h1>
              <p className="text-sm text-gray-600 mt-1">إنشاء وتعديل صفحات الهبوط للمنتجات</p>
            </div>
            <div className="flex items-center gap-4">
              <Link 
                href="/admin/funnels/new"
                className="px-4 py-2 bg-[#7DD6A5] text-white rounded-lg font-medium hover:bg-[#6BC294] transition-colors"
              >
                إنشاء فانل جديد
              </Link>
              <Link 
                href="/admin/dashboard"
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                العودة للوحة التحكم
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-600 mb-1">إجمالي الفانلات</p>
            <p className="text-3xl font-bold text-gray-900">{funnels.length}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-600 mb-1">الفانلات النشطة</p>
            <p className="text-3xl font-bold text-green-600">
              {funnels.filter((f: { isActive: boolean }) => f.isActive).length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-600 mb-1">الفانلات المعطلة</p>
            <p className="text-3xl font-bold text-gray-400">
              {funnels.filter((f: { isActive: boolean }) => !f.isActive).length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-sm text-gray-600 mb-1">المنتجات بدون فانل</p>
            <p className="text-3xl font-bold text-amber-600">
              {/* This would need a separate query */}
              —
            </p>
          </div>
        </div>

        {/* Funnels Table */}
        {funnels.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">لا توجد صفحات فانل</h3>
            <p className="text-gray-600 mb-6">ابدأ بإنشاء صفحة فانل جديدة لأحد منتجاتك</p>
            <Link
              href="/admin/funnels/new"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#7DD6A5] text-white rounded-lg font-medium hover:bg-[#6BC294] transition-colors"
            >
              إنشاء فانل جديد
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="text-right px-6 py-4 text-sm font-semibold text-gray-900">المنتج</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-gray-900">الرابط</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-gray-900">الحالة</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-gray-900">تاريخ الإنشاء</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-gray-900">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {funnels.map((funnel) => (
                  <tr key={funnel.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {funnel.product.coverImageUrl && (
                          <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img 
                              src={funnel.product.coverImageUrl} 
                              alt={funnel.product.nameAr}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-gray-900">{funnel.product.nameAr}</p>
                          <p className="text-sm text-gray-500">{funnel.heroHeadline || 'بدون عنوان'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <code className="text-sm bg-gray-100 px-2 py-1 rounded text-gray-700">
                        /funnel/{funnel.slug}
                      </code>
                    </td>
                    <td className="px-6 py-4">
                      {funnel.isActive ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                          نشط
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                          معطل
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(funnel.createdAt).toLocaleDateString('ar-EG', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          href={`/admin/funnels/${funnel.id}`}
                          className="px-3 py-1.5 text-sm bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                        >
                          تعديل
                        </Link>
                        <Link
                          href={`/funnel/${funnel.slug}`}
                          target="_blank"
                          className="px-3 py-1.5 text-sm bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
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
        )}
      </main>
    </div>
  );
}
