'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import toast, { Toaster } from 'react-hot-toast';
import {
  ArrowRight,
  Save,
  Trash2,
  Plus,
  X,
  Eye,
  Loader2,
  ImageIcon,
  FileText,
  DollarSign,
  List,
  Settings,
  Star,
  Upload
} from 'lucide-react';
import ProductFileUpload, { UploadedFile } from '@/components/admin/ProductFileUpload';

interface Product {
  id: string;
  slug: string;
  isActive: boolean;
  displayOrder: number;
  nameAr: string;
  nameEn: string | null;
  shortDescAr: string;
  longDescAr: string;
  taglineAr: string | null;
  benefitsListAr: string[] | null;
  whoItsForAr: string | null;
  priceAmount: number;
  priceCurrency: string;
  compareAtPrice: number | null;
  pdfFilePath: string;
  pdfFiles: UploadedFile[] | null;
  fileSizeMb: number | null;
  pageCount: number | null;
  coverImageUrl: string | null;
  previewImages: string[] | null;
  averageRating: number | null;
  reviewCount: number;
  metaTitleAr: string | null;
  metaDescAr: string | null;
  category: string;
}

interface Section {
  id: string;
  slug: string;
  nameAr: string;
}

// Fallback categories in case no sections exist in the database
const fallbackCategories = [
  { value: 'general', label: 'عام' },
];

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.productId as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [product, setProduct] = useState<Product | null>(null);
  const [sections, setSections] = useState<Section[]>([]);

  // Form states
  const [formData, setFormData] = useState({
    slug: '',
    nameAr: '',
    nameEn: '',
    shortDescAr: '',
    longDescAr: '',
    taglineAr: '',
    whoItsForAr: '',
    priceAmount: 0,
    compareAtPrice: '',
    pageCount: '',
    coverImageUrl: '',
    metaTitleAr: '',
    metaDescAr: '',
    category: 'general',
    isActive: true,
    displayOrder: 0,
    averageRating: '',
    reviewCount: 0,
  });

  const [benefitsList, setBenefitsList] = useState<string[]>([]);
  const [newBenefit, setNewBenefit] = useState('');
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const [newPreviewImage, setNewPreviewImage] = useState('');
  const [pdfFiles, setPdfFiles] = useState<UploadedFile[]>([]);
  const [activeTab, setActiveTab] = useState<'basic' | 'content' | 'pricing' | 'files' | 'media' | 'seo'>('basic');

  const fetchProduct = useCallback(async () => {
    try {
      const response = await fetch(`/api/admin/products/${productId}`);
      if (!response.ok) {
        throw new Error('Product not found');
      }
      const data = await response.json();
      setProduct(data);

      // Populate form
      setFormData({
        slug: data.slug || '',
        nameAr: data.nameAr || '',
        nameEn: data.nameEn || '',
        shortDescAr: data.shortDescAr || '',
        longDescAr: data.longDescAr || '',
        taglineAr: data.taglineAr || '',
        whoItsForAr: data.whoItsForAr || '',
        priceAmount: data.priceAmount ? data.priceAmount / 100 : 0, // Convert piastres to EGP for display
        compareAtPrice: data.compareAtPrice ? (data.compareAtPrice / 100).toString() : '', // Convert piastres to EGP for display
        pageCount: data.pageCount?.toString() || '',
        coverImageUrl: data.coverImageUrl || '',
        metaTitleAr: data.metaTitleAr || '',
        metaDescAr: data.metaDescAr || '',
        category: data.category || 'general',
        isActive: data.isActive ?? true,
        displayOrder: data.displayOrder || 0,
        averageRating: data.averageRating?.toString() || '',
        reviewCount: data.reviewCount || 0,
      });

      setBenefitsList(data.benefitsListAr || []);
      setPreviewImages(data.previewImages || []);
      setPdfFiles(data.pdfFiles || []);
    } catch {
      toast.error('حدث خطأ في تحميل المنتج');
      router.push('/admin/products');
    } finally {
      setLoading(false);
    }
  }, [productId, router]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  // Fetch sections from database
  useEffect(() => {
    const fetchSections = async () => {
      try {
        const response = await fetch('/api/sections?products=false');
        if (response.ok) {
          const data = await response.json();
          setSections(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error('Failed to fetch sections:', error);
      }
    };
    fetchSections();
  }, []);

  // Get categories list - use sections from DB or fallback
  const categories = sections.length > 0
    ? sections.map(s => ({ value: s.slug, label: s.nameAr }))
    : fallbackCategories;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setFormData(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const addBenefit = () => {
    if (newBenefit.trim()) {
      setBenefitsList(prev => [...prev, newBenefit.trim()]);
      setNewBenefit('');
    }
  };

  const removeBenefit = (index: number) => {
    setBenefitsList(prev => prev.filter((_, i) => i !== index));
  };

  const addPreviewImage = () => {
    if (newPreviewImage.trim()) {
      setPreviewImages(prev => [...prev, newPreviewImage.trim()]);
      setNewPreviewImage('');
    }
  };

  const removePreviewImage = (index: number) => {
    setPreviewImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const payload = {
        ...formData,
        priceAmount: Math.round(formData.priceAmount * 100), // Convert EGP to piastres
        compareAtPrice: formData.compareAtPrice ? Math.round(parseFloat(formData.compareAtPrice) * 100) : null, // Convert EGP to piastres
        pageCount: formData.pageCount ? parseInt(formData.pageCount) : null,
        averageRating: formData.averageRating ? parseFloat(formData.averageRating) : null,
        benefitsListAr: benefitsList,
        previewImages: previewImages,
        // pdfFiles are managed separately via the file upload API
      };

      const response = await fetch(`/api/products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update product');
      }

      toast.success('تم حفظ التغييرات بنجاح');
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'حدث خطأ في حفظ التغييرات');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('هل أنت متأكد من حذف هذا المنتج؟ هذا الإجراء لا يمكن التراجع عنه.')) {
      return;
    }

    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete product');
      }

      toast.success('تم حذف المنتج');
      router.push('/admin/products');
    } catch {
      toast.error('حدث خطأ في حذف المنتج');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center" dir="rtl">
        <div className="flex items-center gap-3 text-gray-600">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span>جاري التحميل...</span>
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  const tabs = [
    { id: 'basic', label: 'معلومات أساسية', icon: FileText },
    { id: 'content', label: 'المحتوى', icon: List },
    { id: 'pricing', label: 'التسعير', icon: DollarSign },
    { id: 'files', label: 'ملفات PDF', icon: Upload },
    { id: 'media', label: 'الوسائط', icon: ImageIcon },
    { id: 'seo', label: 'SEO والإعدادات', icon: Settings },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-100" dir="rtl">
      <Toaster position="top-center" />

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/admin/products"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="text-xl font-bold text-gray-900">تعديل المنتج</h1>
                <p className="text-sm text-gray-500">{product.nameAr}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={`/products/${product.slug}`}
                target="_blank"
                className="inline-flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Eye className="w-4 h-4" />
                <span className="hidden sm:inline">معاينة</span>
              </Link>

              <button
                onClick={handleDelete}
                className="inline-flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span className="hidden sm:inline">حذف</span>
              </button>

              <button
                onClick={handleSubmit}
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-2 bg-[#7DD6A5] hover:bg-[#5FC994] disabled:bg-gray-300 text-white rounded-lg font-medium transition-colors"
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                <span>حفظ التغييرات</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm mb-6 overflow-hidden">
          <div className="flex border-b overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab === tab.id
                  ? 'border-[#286CAF] text-[#286CAF] bg-blue-50/50'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Basic Info Tab */}
          {activeTab === 'basic' && (
            <div className="bg-white rounded-xl shadow-sm p-6 space-y-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">معلومات أساسية</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الاسم بالعربية *
                  </label>
                  <input
                    type="text"
                    name="nameAr"
                    value={formData.nameAr}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الاسم بالإنجليزية
                  </label>
                  <input
                    type="text"
                    name="nameEn"
                    value={formData.nameEn}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Slug (الرابط) *
                </label>
                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent font-mono"
                  dir="ltr"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  سيظهر في الرابط: /products/{formData.slug || 'your-slug'}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الشعار / Tagline
                </label>
                <input
                  type="text"
                  name="taglineAr"
                  value={formData.taglineAr}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                  placeholder="مثال: غير جسمك… وغير حياتك 💪"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    التصنيف
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                  >
                    {categories.map(cat => (
                      <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ترتيب العرض
                  </label>
                  <input
                    type="number"
                    name="displayOrder"
                    value={formData.displayOrder}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                    min="0"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="isActive"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={handleInputChange}
                  className="w-5 h-5 text-[#7DD6A5] rounded focus:ring-[#7DD6A5]"
                />
                <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
                  المنتج نشط ومتاح للبيع
                </label>
              </div>
            </div>
          )}

          {/* Content Tab */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">الوصف</h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الوصف المختصر *
                    </label>
                    <textarea
                      name="shortDescAr"
                      value={formData.shortDescAr}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent resize-none"
                      placeholder="وصف مختصر يظهر في قائمة المنتجات"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {formData.shortDescAr.length}/500 حرف
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الوصف الكامل *
                    </label>
                    <textarea
                      name="longDescAr"
                      value={formData.longDescAr}
                      onChange={handleInputChange}
                      rows={8}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent resize-none"
                      placeholder="الوصف الكامل للمنتج..."
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      لمن هذا المنتج؟
                    </label>
                    <textarea
                      name="whoItsForAr"
                      value={formData.whoItsForAr}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent resize-none"
                      placeholder="وصف الفئة المستهدفة..."
                    />
                  </div>
                </div>
              </div>

              {/* Benefits List - "ماذا ستحصل عليه؟" */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5 text-[#7DD6A5]" />
                  ماذا ستحصل عليه؟ (المميزات)
                </h2>
                <p className="text-sm text-gray-500 mb-4">
                  قائمة المميزات والفوائد التي سيحصل عليها المشتري
                </p>

                {/* Benefits List */}
                <div className="space-y-3 mb-4">
                  {benefitsList.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <span className="w-6 h-6 flex items-center justify-center bg-[#7DD6A5] text-white text-xs font-bold rounded-full">
                        {index + 1}
                      </span>
                      <span className="flex-1 text-gray-800">{benefit}</span>
                      <button
                        type="button"
                        onClick={() => removeBenefit(index)}
                        className="p-1 text-red-500 hover:bg-red-50 rounded"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add new benefit */}
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={newBenefit}
                    onChange={(e) => setNewBenefit(e.target.value)}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                    placeholder="أضف ميزة جديدة..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addBenefit();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={addBenefit}
                    className="px-4 py-3 bg-[#7DD6A5] hover:bg-[#5FC994] text-white rounded-xl font-medium transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    إضافة
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Pricing Tab */}
          {activeTab === 'pricing' && (
            <div className="bg-white rounded-xl shadow-sm p-6 space-y-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">التسعير</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    السعر (بالجنيه المصري) *
                  </label>
                  <input
                    type="number"
                    name="priceAmount"
                    value={formData.priceAmount}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                    min="0"
                    step="0.01"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    أدخل السعر بالجنيه المصري (مثال: 100 أو 99.99)
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    السعر قبل الخصم (بالجنيه المصري)
                  </label>
                  <input
                    type="number"
                    name="compareAtPrice"
                    value={formData.compareAtPrice}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                    min="0"
                    step="0.01"
                    placeholder="اتركه فارغاً إذا لم يوجد خصم"
                  />
                  {formData.compareAtPrice && (
                    <p className="text-xs text-gray-500 mt-1">
                      اختياري - السعر الأصلي قبل الخصم (مثال: 150)
                    </p>
                  )}
                </div>
              </div>

              <hr className="my-6" />

              <h3 className="font-medium text-gray-900">التقييم والمراجعات</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    متوسط التقييم
                  </label>
                  <input
                    type="number"
                    name="averageRating"
                    value={formData.averageRating}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                    min="0"
                    max="5"
                    step="0.1"
                    placeholder="4.8"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    عدد المراجعات
                  </label>
                  <input
                    type="number"
                    name="reviewCount"
                    value={formData.reviewCount}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                    min="0"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Files Tab */}
          {activeTab === 'files' && (
            <div className="bg-white rounded-xl shadow-sm p-6 space-y-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-2">ملفات PDF للمنتج</h2>
                <p className="text-sm text-gray-500 mb-6">
                  ارفع ملفات PDF التي سيحصل عليها العميل بعد الشراء. يمكنك رفع ملف واحد أو أكثر.
                </p>

                <ProductFileUpload
                  productId={productId}
                  files={pdfFiles}
                  onFilesChange={setPdfFiles}
                />
              </div>

              <hr className="my-6" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    عدد الصفحات (اختياري)
                  </label>
                  <input
                    type="number"
                    name="pageCount"
                    value={formData.pageCount}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                    min="0"
                    placeholder="إجمالي عدد الصفحات"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    الحجم الإجمالي
                  </label>
                  <div className="px-4 py-3 bg-gray-50 rounded-xl text-gray-600">
                    {pdfFiles.length > 0
                      ? `${pdfFiles.reduce((sum, f) => sum + f.sizeMb, 0).toFixed(2)} MB`
                      : 'لم يتم رفع ملفات'
                    }
                  </div>
                </div>
              </div>

              {/* Info Box */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <h4 className="font-medium text-blue-800 mb-2">📋 معلومات مهمة</h4>
                <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
                  <li>الملفات محمية ولا يمكن تحميلها - فقط عرضها في المتصفح</li>
                  <li>يتم إرسال روابط الوصول تلقائياً للعميل بعد الدفع</li>
                  <li>الروابط مرتبطة بجهاز العميل لمنع المشاركة</li>
                  <li>الحد الأقصى لحجم الملف: 50 ميجابايت</li>
                </ul>
              </div>
            </div>
          )}

          {/* Media Tab */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">صورة الغلاف</h2>

                <div className="flex gap-6 items-start">
                  {formData.coverImageUrl && (
                    <div className="w-32 h-40 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                      <Image
                        src={formData.coverImageUrl}
                        alt="Cover"
                        width={128}
                        height={160}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  )}

                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      رابط صورة الغلاف
                    </label>
                    <input
                      type="text"
                      name="coverImageUrl"
                      value={formData.coverImageUrl}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent font-mono text-sm"
                      dir="ltr"
                      placeholder="/images/products/cover.jpg"
                    />
                  </div>
                </div>
              </div>

              {/* Preview Images */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">صور المعاينة</h2>
                <p className="text-sm text-gray-500 mb-4">
                  صور إضافية للمنتج تظهر في صفحة المنتج
                </p>

                {previewImages.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    {previewImages.map((img, index) => (
                      <div key={index} className="relative group">
                        <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
                          <Image
                            src={img}
                            alt={`Preview ${index + 1}`}
                            width={200}
                            height={200}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removePreviewImage(index)}
                          className="absolute top-2 left-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-3">
                  <input
                    type="text"
                    value={newPreviewImage}
                    onChange={(e) => setNewPreviewImage(e.target.value)}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent font-mono text-sm"
                    dir="ltr"
                    placeholder="/images/products/preview-1.jpg"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addPreviewImage();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={addPreviewImage}
                    className="px-4 py-3 bg-[#7DD6A5] hover:bg-[#5FC994] text-white rounded-xl font-medium transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    إضافة
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SEO Tab */}
          {activeTab === 'seo' && (
            <div className="bg-white rounded-xl shadow-sm p-6 space-y-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">SEO والعنوانين البحثية</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  عنوان الصفحة (Meta Title)
                </label>
                <input
                  type="text"
                  name="metaTitleAr"
                  value={formData.metaTitleAr}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                  maxLength={60}
                  placeholder="عنوان يظهر في نتائج البحث..."
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.metaTitleAr?.length || 0}/60 حرف
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  وصف الصفحة (Meta Description)
                </label>
                <textarea
                  name="metaDescAr"
                  value={formData.metaDescAr}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#286CAF] focus:border-transparent resize-none"
                  maxLength={160}
                  placeholder="وصف يظهر في نتائج البحث..."
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.metaDescAr?.length || 0}/160 حرف
                </p>
              </div>

              {/* Preview */}
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-sm text-gray-500 mb-3">معاينة نتيجة البحث:</p>
                <div className="space-y-1">
                  <p className="text-[#1a0dab] text-lg">
                    {formData.metaTitleAr || formData.nameAr || 'عنوان المنتج'}
                  </p>
                  <p className="text-green-700 text-sm">
                    rasheqa.shop/products/{formData.slug || 'slug'}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {formData.metaDescAr || formData.shortDescAr || 'وصف المنتج...'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </form>
      </main>
    </div>
  );
}
