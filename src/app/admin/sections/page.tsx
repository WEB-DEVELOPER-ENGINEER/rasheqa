'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Plus, 
  Pencil, 
  Trash2, 
  GripVertical, 
  Eye, 
  EyeOff,
  Package,
  ArrowUpDown,
  Home
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { Section } from '@/types';

interface SectionWithCount extends Section {
  _count: { products: number };
}

export default function AdminSectionsPage() {
  const router = useRouter();
  const [sections, setSections] = useState<SectionWithCount[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [reordering, setReordering] = useState(false);

  const fetchSections = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/sections');
      if (!response.ok) {
        if (response.status === 401) {
          router.push('/admin/login');
          return;
        }
        throw new Error('Failed to fetch sections');
      }
      const data = await response.json();
      setSections(data);
    } catch (error) {
      console.error('Error fetching sections:', error);
      toast.error('حدث خطأ أثناء تحميل الأقسام');
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchSections();
  }, [fetchSections]);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`هل أنت متأكد من حذف القسم "${name}"؟`)) {
      return;
    }

    setDeleting(id);
    try {
      const response = await fetch(`/api/admin/sections/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete section');
      }

      toast.success('تم حذف القسم بنجاح');
      setSections(sections.filter((s) => s.id !== id));
    } catch (error) {
      console.error('Error deleting section:', error);
      toast.error('حدث خطأ أثناء حذف القسم');
    } finally {
      setDeleting(null);
    }
  };

  const handleToggleActive = async (section: SectionWithCount) => {
    try {
      const response = await fetch(`/api/admin/sections/${section.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !section.isActive }),
      });

      if (!response.ok) {
        throw new Error('Failed to update section');
      }

      const updated = await response.json();
      setSections(sections.map((s) => (s.id === section.id ? { ...s, ...updated } : s)));
      toast.success(updated.isActive ? 'تم تفعيل القسم' : 'تم تعطيل القسم');
    } catch (error) {
      console.error('Error updating section:', error);
      toast.error('حدث خطأ أثناء تحديث القسم');
    }
  };

  const handleMoveUp = async (index: number) => {
    if (index === 0 || reordering) return;
    await reorderSections(index, index - 1);
  };

  const handleMoveDown = async (index: number) => {
    if (index === sections.length - 1 || reordering) return;
    await reorderSections(index, index + 1);
  };

  const reorderSections = async (fromIndex: number, toIndex: number) => {
    setReordering(true);
    const newSections = [...sections];
    const [movedSection] = newSections.splice(fromIndex, 1);
    newSections.splice(toIndex, 0, movedSection);

    // Update local state immediately
    const updatedSections = newSections.map((s, i) => ({ ...s, displayOrder: i }));
    setSections(updatedSections);

    try {
      const response = await fetch('/api/admin/sections', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sections: updatedSections.map((s) => ({ id: s.id, displayOrder: s.displayOrder })),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to reorder sections');
      }

      toast.success('تم إعادة ترتيب الأقسام');
    } catch (error) {
      console.error('Error reordering sections:', error);
      toast.error('حدث خطأ أثناء إعادة الترتيب');
      fetchSections(); // Revert on error
    } finally {
      setReordering(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center" dir="rtl">
        <div className="text-gray-500">جاري التحميل...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">لوحة التحكم</h1>
          <Link
            href="/api/auth/signout"
            className="text-red-600 hover:underline text-sm"
          >
            تسجيل خروج
          </Link>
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
              href="/admin/sections"
              className="py-4 border-b-2 border-[#286CAF] text-[#286CAF] font-medium"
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
          <div>
            <h2 className="text-xl font-bold text-gray-900">الأقسام ({sections.length})</h2>
            <p className="text-gray-500 text-sm mt-1">إدارة أقسام المنتجات وترتيبها</p>
          </div>
          <Link
            href="/admin/sections/new"
            className="bg-[#7DD6A5] hover:bg-[#5FC994] text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            إضافة قسم
          </Link>
        </div>

        {sections.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد أقسام</h3>
            <p className="text-gray-500 mb-4">ابدأ بإضافة قسم جديد لتنظيم منتجاتك</p>
            <Link
              href="/admin/sections/new"
              className="inline-flex items-center gap-2 bg-[#286CAF] hover:bg-[#1E5694] text-white px-4 py-2 rounded-lg font-medium"
            >
              <Plus className="w-5 h-5" />
              إضافة أول قسم
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">الترتيب</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">القسم</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">المنتجات</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الرئيسية</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">الحالة</th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {sections.map((section, index) => (
                    <tr key={section.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-1">
                          <GripVertical className="w-4 h-4 text-gray-400" />
                          <div className="flex flex-col">
                            <button
                              onClick={() => handleMoveUp(index)}
                              disabled={index === 0 || reordering}
                              className="p-1 hover:bg-gray-100 rounded disabled:opacity-30"
                            >
                              <ArrowUpDown className="w-3 h-3 rotate-180" />
                            </button>
                            <button
                              onClick={() => handleMoveDown(index)}
                              disabled={index === sections.length - 1 || reordering}
                              className="p-1 hover:bg-gray-100 rounded disabled:opacity-30"
                            >
                              <ArrowUpDown className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {section.gradientFrom && section.gradientTo ? (
                            <div
                              className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-xl"
                              style={{
                                background: `linear-gradient(135deg, ${section.gradientFrom}, ${section.gradientTo})`,
                              }}
                            >
                              {section.iconName ? '📁' : '📁'}
                            </div>
                          ) : (
                            <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-xl">
                              📁
                            </div>
                          )}
                          <div>
                            <div className="font-medium text-gray-900">{section.nameAr}</div>
                            <div className="text-sm text-gray-500">/{section.slug}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Link
                          href={`/admin/sections/${section.id}/products`}
                          className="inline-flex items-center gap-1 text-[#286CAF] hover:underline"
                        >
                          <Package className="w-4 h-4" />
                          <span>{section._count.products} منتج</span>
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        {section.showOnHomepage ? (
                          <span className="inline-flex items-center gap-1 text-green-600">
                            <Home className="w-4 h-4" />
                            نعم
                          </span>
                        ) : (
                          <span className="text-gray-400">لا</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleToggleActive(section)}
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                            section.isActive
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {section.isActive ? (
                            <>
                              <Eye className="w-3 h-3" />
                              نشط
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3 h-3" />
                              معطل
                            </>
                          )}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/sections/${section.slug}`}
                            target="_blank"
                            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
                            title="معاينة"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <Link
                            href={`/admin/sections/${section.id}`}
                            className="p-2 text-[#286CAF] hover:bg-blue-50 rounded-lg"
                            title="تعديل"
                          >
                            <Pencil className="w-4 h-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(section.id, section.nameAr)}
                            disabled={deleting === section.id}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg disabled:opacity-50"
                            title="حذف"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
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
