'use client';

import { useState, useEffect, useCallback, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ArrowRight, 
  Save, 
  Loader2, 
  Plus, 
  Trash2, 
  GripVertical,
  ArrowUpDown,
  Search,
  X,
  Package,
  BookOpen
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { Product, Section, SectionProduct } from '@/types';
import { formatPriceNumber } from '@/lib/utils';

interface PageProps {
  params: Promise<{ id: string }>;
}

interface SectionWithProducts extends Section {
  products: (SectionProduct & { product: Product })[];
}

export default function SectionProductsPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [section, setSection] = useState<SectionWithProducts | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [reordering, setReordering] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const [sectionRes, productsRes] = await Promise.all([
        fetch(`/api/admin/sections/${id}`),
        fetch('/api/admin/products'),
      ]);

      if (!sectionRes.ok) {
        if (sectionRes.status === 401) {
          router.push('/admin/login');
          return;
        }
        if (sectionRes.status === 404) {
          toast.error('القسم غير موجود');
          router.push('/admin/sections');
          return;
        }
        throw new Error('Failed to fetch section');
      }

      const sectionData = await sectionRes.json();
      const productsData = await productsRes.json();

      setSection(sectionData);
      setAllProducts(productsData);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('حدث خطأ أثناء تحميل البيانات');
    } finally {
      setLoading(false);
    }
  }, [id, router]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleAddProducts = async () => {
    if (selectedProducts.length === 0) return;
    
    setSaving(true);
    try {
      const response = await fetch(`/api/admin/sections/${id}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productIds: selectedProducts }),
      });

      if (!response.ok) {
        throw new Error('Failed to add products');
      }

      toast.success('تم إضافة المنتجات بنجاح');
      setShowAddModal(false);
      setSelectedProducts([]);
      fetchData();
    } catch (error) {
      console.error('Error adding products:', error);
      toast.error('حدث خطأ أثناء إضافة المنتجات');
    } finally {
      setSaving(false);
    }
  };

  const handleRemoveProduct = async (productId: string) => {
    if (!confirm('هل أنت متأكد من إزالة هذا المنتج من القسم؟')) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/sections/${id}/products?productId=${productId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to remove product');
      }

      toast.success('تم إزالة المنتج من القسم');
      setSection((prev) =>
        prev
          ? {
              ...prev,
              products: prev.products.filter((p) => p.productId !== productId),
            }
          : null
      );
    } catch (error) {
      console.error('Error removing product:', error);
      toast.error('حدث خطأ أثناء إزالة المنتج');
    }
  };

  const handleMoveUp = async (index: number) => {
    if (index === 0 || !section || reordering) return;
    await reorderProducts(index, index - 1);
  };

  const handleMoveDown = async (index: number) => {
    if (!section || index === section.products.length - 1 || reordering) return;
    await reorderProducts(index, index + 1);
  };

  const reorderProducts = async (fromIndex: number, toIndex: number) => {
    if (!section) return;
    
    setReordering(true);
    const newProducts = [...section.products];
    const [movedProduct] = newProducts.splice(fromIndex, 1);
    newProducts.splice(toIndex, 0, movedProduct);

    // Update local state immediately
    const updatedProducts = newProducts.map((p, i) => ({ ...p, displayOrder: i }));
    setSection({ ...section, products: updatedProducts });

    try {
      const response = await fetch(`/api/admin/sections/${id}/products`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          products: updatedProducts.map((p) => ({ productId: p.productId, displayOrder: p.displayOrder })),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to reorder products');
      }

      toast.success('تم إعادة ترتيب المنتجات');
    } catch (error) {
      console.error('Error reordering products:', error);
      toast.error('حدث خطأ أثناء إعادة الترتيب');
      fetchData(); // Revert on error
    } finally {
      setReordering(false);
    }
  };

  // Filter products that are not already in the section
  const availableProducts = allProducts.filter(
    (product) => !section?.products.some((sp) => sp.productId === product.id)
  );

  const filteredProducts = availableProducts.filter(
    (product) =>
      product.nameAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.slug.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center" dir="rtl">
        <Loader2 className="w-8 h-8 animate-spin text-[#286CAF]" />
      </div>
    );
  }

  if (!section) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href={`/admin/sections/${id}`}
              className="text-gray-500 hover:text-gray-700"
            >
              <ArrowRight className="w-6 h-6" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">إدارة منتجات القسم</h1>
              <p className="text-gray-500 text-sm">{section.nameAr}</p>
            </div>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-[#7DD6A5] hover:bg-[#5FC994] text-white px-4 py-2 rounded-lg font-medium"
          >
            <Plus className="w-5 h-5" />
            إضافة منتجات
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {section.products.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد منتجات</h3>
            <p className="text-gray-500 mb-4">ابدأ بإضافة منتجات إلى هذا القسم</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-2 bg-[#286CAF] hover:bg-[#1E5694] text-white px-4 py-2 rounded-lg font-medium"
            >
              <Plus className="w-5 h-5" />
              إضافة منتجات
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b bg-gray-50">
              <p className="text-sm text-gray-600">
                {section.products.length} منتج في هذا القسم
              </p>
            </div>
            <div className="divide-y divide-gray-100">
              {section.products.map((sp, index) => (
                <div
                  key={sp.id}
                  className="flex items-center gap-4 p-4 hover:bg-gray-50"
                >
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
                        disabled={index === section.products.length - 1 || reordering}
                        className="p-1 hover:bg-gray-100 rounded disabled:opacity-30"
                      >
                        <ArrowUpDown className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="w-16 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    {sp.product.coverImageUrl ? (
                      <Image
                        src={sp.product.coverImageUrl}
                        alt={sp.product.nameAr}
                        width={64}
                        height={48}
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-gray-300" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900 truncate">
                      {sp.product.nameAr}
                    </h3>
                    <p className="text-sm text-gray-500">/{sp.product.slug}</p>
                  </div>

                  <div className="text-sm font-medium text-gray-900">
                    {formatPriceNumber(sp.product.priceAmount)} ج.م
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/admin/products/${sp.product.id}`}
                      className="text-[#286CAF] hover:underline text-sm"
                    >
                      تعديل
                    </Link>
                    <button
                      onClick={() => handleRemoveProduct(sp.productId)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      title="إزالة من القسم"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Add Products Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[80vh] flex flex-col">
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">إضافة منتجات للقسم</h2>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setSelectedProducts([]);
                  setSearchQuery('');
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث عن منتج..."
                  className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {filteredProducts.length === 0 ? (
                <p className="text-center text-gray-500 py-8">
                  {availableProducts.length === 0
                    ? 'جميع المنتجات موجودة في هذا القسم بالفعل'
                    : 'لا توجد نتائج مطابقة'}
                </p>
              ) : (
                <div className="space-y-2">
                  {filteredProducts.map((product) => (
                    <label
                      key={product.id}
                      className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedProducts.includes(product.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedProducts([...selectedProducts, product.id]);
                          } else {
                            setSelectedProducts(selectedProducts.filter((id) => id !== product.id));
                          }
                        }}
                        className="w-5 h-5 text-[#286CAF] rounded focus:ring-[#286CAF]"
                      />
                      
                      <div className="w-12 h-9 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        {product.coverImageUrl ? (
                          <Image
                            src={product.coverImageUrl}
                            alt={product.nameAr}
                            width={48}
                            height={36}
                            className="object-cover w-full h-full"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <BookOpen className="w-4 h-4 text-gray-300" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 truncate">
                          {product.nameAr}
                        </h4>
                      </div>

                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        product.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {product.isActive ? 'نشط' : 'غير نشط'}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div className="p-4 border-t bg-gray-50 flex items-center justify-between">
              <span className="text-sm text-gray-600">
                {selectedProducts.length} منتج محدد
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setSelectedProducts([]);
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  إلغاء
                </button>
                <button
                  onClick={handleAddProducts}
                  disabled={selectedProducts.length === 0 || saving}
                  className="flex items-center gap-2 px-4 py-2 bg-[#286CAF] hover:bg-[#1E5694] text-white rounded-lg font-medium disabled:opacity-50"
                >
                  {saving ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Save className="w-5 h-5" />
                  )}
                  إضافة المحدد
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
