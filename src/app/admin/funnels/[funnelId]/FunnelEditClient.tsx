'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Save, 
  ArrowRight, 
  Eye, 
  Settings, 
  Layout, 
  MessageSquare, 
  HelpCircle,
  Star,
  ShoppingCart,
  Image as ImageIcon,
  Palette,
  Search,
  Plus,
  Trash2,
  GripVertical,
  Upload,
  X,
  Loader2
} from 'lucide-react';
import TestimonialsImageManager from '@/components/admin/TestimonialsImageManager';
import type { TestimonialImage } from '@/types/funnel';

interface FunnelData {
  id: string;
  slug: string;
  isActive: boolean;
  productId: string;
  product: {
    id: string;
    nameAr: string;
    coverImageUrl: string | null;
  };
  // Hero
  heroEnabled: boolean;
  heroHeadline: string | null;
  heroSubheadline: string | null;
  heroCtaText: string | null;
  heroImages: Array<{ url: string; alt: string }> | null;
  heroBgType: string;
  heroBgValue: string | null;
  // Checkout
  checkoutEnabled: boolean;
  checkoutHeadline: string | null;
  checkoutSubheadline: string | null;
  promoCodesEnabled: boolean;
  // Details
  detailsEnabled: boolean;
  detailsHeadline: string | null;
  detailsContent: string | null;
  // Visuals (رحلة التحول)
  visualsEnabled: boolean;
  visualsHeadline: string | null;
  visualsSubtitle: string | null;
  visualItems: Array<{ id: string; imageUrl: string; title: string; caption: string; order: number; aspectRatio?: string }> | null;
  visualsCtaText: string | null;
  visualsLayout: string;
  visualsBgColor: string | null;
  // Benefits
  benefitsEnabled: boolean;
  benefitsHeadline: string | null;
  benefitsList: Array<{ icon: string; title: string; description: string }> | null;
  // Social Proof
  socialProofEnabled: boolean;
  purchaseCount: number;
  verifiedBuyers: number;
  showStarRating: boolean;
  // Testimonials
  testimonialsEnabled: boolean;
  testimonialsHeadline: string | null;
  testimonials: Array<{ name: string; quote: string; rating?: number; location?: string }> | null;
  testimonialImages: TestimonialImage[] | null;
  // FAQ
  faqEnabled: boolean;
  faqHeadline: string | null;
  faqItems: Array<{ question: string; answer: string }> | null;
  // Styling
  primaryColor: string | null;
  secondaryColor: string | null;
  // SEO
  metaTitle: string | null;
  metaDescription: string | null;
}

const TABS = [
  { id: 'general', label: 'الإعدادات العامة', icon: Settings },
  { id: 'hero', label: 'قسم الهيرو', icon: Layout },
  { id: 'checkout', label: 'قسم الشراء', icon: ShoppingCart },
  { id: 'benefits', label: 'المميزات', icon: Star },
  { id: 'testimonials', label: 'آراء العملاء', icon: MessageSquare },
  { id: 'faq', label: 'الأسئلة الشائعة', icon: HelpCircle },
  { id: 'visuals', label: 'الصور', icon: ImageIcon },
  { id: 'styling', label: 'التصميم', icon: Palette },
  { id: 'seo', label: 'SEO', icon: Search },
];

const BENEFIT_ICONS = [
  'check', 'star', 'shield', 'zap', 'heart', 'clock', 'download', 'book', 'award', 'target'
];

export default function FunnelEditClient({ funnelId }: { funnelId: string }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('general');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [funnel, setFunnel] = useState<FunnelData | null>(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [uploading, setUploading] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const fetchFunnel = async () => {
      try {
        const res = await fetch(`/api/admin/funnels/${funnelId}`);
        if (!res.ok) throw new Error('Failed to fetch funnel');
        const data = await res.json();
        setFunnel(data);
      } catch (err) {
        setError('فشل في تحميل بيانات الفانل');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchFunnel();
  }, [funnelId]);

  const handleSave = async () => {
    if (!funnel) return;
    
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const res = await fetch(`/api/admin/funnels/${funnelId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(funnel),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to save');
      }

      setHasUnsavedChanges(false);
      setSuccess('تم حفظ التغييرات بنجاح');
      setTimeout(() => setSuccess(''), 3000);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'فشل في حفظ التغييرات');
    } finally {
      setSaving(false);
    }
  };

  const updateFunnel = (updates: Partial<FunnelData>) => {
    if (!funnel) return;
    setFunnel({ ...funnel, ...updates });
    setHasUnsavedChanges(true);
  };

  // Benefit management
  const addBenefit = () => {
    const benefits = funnel?.benefitsList || [];
    updateFunnel({
      benefitsList: [...benefits, { icon: 'check', title: '', description: '' }]
    });
  };

  const updateBenefit = (index: number, field: string, value: string) => {
    const benefits = [...(funnel?.benefitsList || [])];
    benefits[index] = { ...benefits[index], [field]: value };
    updateFunnel({ benefitsList: benefits });
  };

  const removeBenefit = (index: number) => {
    const benefits = [...(funnel?.benefitsList || [])];
    benefits.splice(index, 1);
    updateFunnel({ benefitsList: benefits });
  };

  // FAQ management
  const addFAQ = () => {
    const faqItems = funnel?.faqItems || [];
    updateFunnel({
      faqItems: [...faqItems, { question: '', answer: '' }]
    });
  };

  const updateFAQ = (index: number, field: string, value: string) => {
    const faqItems = [...(funnel?.faqItems || [])];
    faqItems[index] = { ...faqItems[index], [field]: value };
    updateFunnel({ faqItems });
  };

  const removeFAQ = (index: number) => {
    const faqItems = [...(funnel?.faqItems || [])];
    faqItems.splice(index, 1);
    updateFunnel({ faqItems });
  };

  // Image management
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError('');

    try {
      const uploadedImages: Array<{ url: string; alt: string }> = [];

      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('folder', 'funnels');

        const res = await fetch('/api/admin/upload', {
          method: 'POST',
          body: formData,
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || 'فشل رفع الصورة');
        }

        const data = await res.json();
        uploadedImages.push({
          url: data.url,
          alt: file.name.replace(/\.[^/.]+$/, ''), // Remove extension for alt text
        });
      }

      // Add to existing hero images
      const existingImages = funnel?.heroImages || [];
      updateFunnel({
        heroImages: [...existingImages, ...uploadedImages],
      });
      
      setSuccess(`تم رفع ${uploadedImages.length} صورة بنجاح. اضغط "حفظ التغييرات" لحفظها.`);
      setTimeout(() => setSuccess(''), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'فشل في رفع الصور');
    } finally {
      setUploading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const removeImage = (index: number) => {
    const images = [...(funnel?.heroImages || [])];
    images.splice(index, 1);
    updateFunnel({ heroImages: images });
  };

  const updateImageAlt = (index: number, alt: string) => {
    const images = [...(funnel?.heroImages || [])];
    images[index] = { ...images[index], alt };
    updateFunnel({ heroImages: images });
  };

  // Visual item image upload
  const handleVisualItemImageUpload = async (
    itemIndex: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', 'funnels/visuals');

      const res = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'فشل رفع الصورة');
      }

      const data = await res.json();

      // Update the visual item with the uploaded image URL
      const items = [...(funnel?.visualItems || [])];
      items[itemIndex] = { ...items[itemIndex], imageUrl: data.url };
      updateFunnel({ visualItems: items });

      setSuccess('تم رفع الصورة بنجاح. اضغط "حفظ التغييرات" لحفظها.');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'فشل في رفع الصورة');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#7DD6A5] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  if (!funnel) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error || 'الفانل غير موجود'}</p>
          <Link href="/admin/funnels" className="text-[#286CAF] hover:underline">
            العودة لقائمة الفانلات
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link 
                href="/admin/funnels"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowRight className="w-5 h-5 text-gray-600" />
              </Link>
              <div>
                <h1 className="text-xl font-bold text-gray-900">تعديل الفانل</h1>
                <p className="text-sm text-gray-500">{funnel.product.nameAr}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href={`/funnel/${funnel.slug}`}
                target="_blank"
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Eye className="w-4 h-4" />
                معاينة
              </Link>
              <button
                onClick={handleSave}
                disabled={saving}
                className={`flex items-center gap-2 px-6 py-2 text-white rounded-lg font-medium transition-colors disabled:opacity-50 ${
                  hasUnsavedChanges 
                    ? 'bg-orange-500 hover:bg-orange-600 animate-pulse' 
                    : 'bg-[#7DD6A5] hover:bg-[#6BC294]'
                }`}
              >
                <Save className="w-4 h-4" />
                {saving ? 'جاري الحفظ...' : hasUnsavedChanges ? 'حفظ التغييرات *' : 'حفظ التغييرات'}
              </button>
            </div>
          </div>
        </div>
      </header>

      {error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        </div>
      )}

      {success && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
            {success}
          </div>
        </div>
      )}

      {hasUnsavedChanges && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <div className="bg-amber-50 border border-amber-200 text-amber-700 px-4 py-3 rounded-lg flex items-center gap-2">
            <span>⚠️</span>
            <span>لديك تغييرات غير محفوظة. اضغط على &quot;حفظ التغييرات&quot; لحفظها.</span>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar Tabs */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-right transition-colors ${
                      activeTab === tab.id
                        ? 'bg-[#7DD6A5]/10 text-[#7DD6A5] border-r-4 border-[#7DD6A5]'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              
              {/* General Settings Tab */}
              {activeTab === 'general' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-gray-900 border-b pb-4">الإعدادات العامة</h2>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        الرابط (Slug)
                      </label>
                      <input
                        type="text"
                        value={funnel.slug}
                        onChange={(e) => updateFunnel({ slug: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                        dir="ltr"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        الرابط: /funnel/{funnel.slug}
                      </p>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        الحالة
                      </label>
                      <select
                        value={funnel.isActive ? 'active' : 'inactive'}
                        onChange={(e) => updateFunnel({ isActive: e.target.value === 'active' })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                      >
                        <option value="active">نشط</option>
                        <option value="inactive">معطل</option>
                      </select>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="font-semibold text-gray-900 mb-4">تفعيل الأقسام</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { key: 'heroEnabled', label: 'قسم الهيرو' },
                        { key: 'checkoutEnabled', label: 'قسم الشراء' },
                        { key: 'detailsEnabled', label: 'تفاصيل المنتج' },
                        { key: 'benefitsEnabled', label: 'المميزات' },
                        { key: 'socialProofEnabled', label: 'الإثبات الاجتماعي' },
                        { key: 'testimonialsEnabled', label: 'آراء العملاء' },
                        { key: 'faqEnabled', label: 'الأسئلة الشائعة' },
                      ].map((section) => (
                        <label key={section.key} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                          <input
                            type="checkbox"
                            checked={funnel[section.key as keyof FunnelData] as boolean}
                            onChange={(e) => updateFunnel({ [section.key]: e.target.checked })}
                            className="w-5 h-5 text-[#7DD6A5] rounded focus:ring-[#7DD6A5]"
                          />
                          <span className="text-gray-700">{section.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Hero Tab */}
              {activeTab === 'hero' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-gray-900 border-b pb-4">قسم الهيرو</h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      العنوان الرئيسي
                    </label>
                    <input
                      type="text"
                      value={funnel.heroHeadline || ''}
                      onChange={(e) => updateFunnel({ heroHeadline: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                      placeholder="مثال: احصل على جسم مثالي في 30 يوم"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      العنوان الفرعي
                    </label>
                    <textarea
                      value={funnel.heroSubheadline || ''}
                      onChange={(e) => updateFunnel({ heroSubheadline: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                      placeholder="وصف مختصر يشرح قيمة المنتج"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      نص زر الشراء
                    </label>
                    <input
                      type="text"
                      value={funnel.heroCtaText || ''}
                      onChange={(e) => updateFunnel({ heroCtaText: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                      placeholder="اطلب الآن"
                    />
                  </div>
                </div>
              )}

              {/* Checkout Tab */}
              {activeTab === 'checkout' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-gray-900 border-b pb-4">قسم الشراء</h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      عنوان قسم الشراء
                    </label>
                    <input
                      type="text"
                      value={funnel.checkoutHeadline || ''}
                      onChange={(e) => updateFunnel({ checkoutHeadline: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                      placeholder="أكمل طلبك الآن"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      العنوان الفرعي
                    </label>
                    <input
                      type="text"
                      value={funnel.checkoutSubheadline || ''}
                      onChange={(e) => updateFunnel({ checkoutSubheadline: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                      placeholder="ادفع بأمان واحصل على المنتج فوراً"
                    />
                  </div>

                  <label className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg cursor-pointer">
                    <input
                      type="checkbox"
                      checked={funnel.promoCodesEnabled}
                      onChange={(e) => updateFunnel({ promoCodesEnabled: e.target.checked })}
                      className="w-5 h-5 text-[#7DD6A5] rounded focus:ring-[#7DD6A5]"
                    />
                    <div>
                      <span className="font-medium text-gray-700">تفعيل أكواد الخصم</span>
                      <p className="text-sm text-gray-500">السماح للعملاء بإدخال كود خصم</p>
                    </div>
                  </label>
                </div>
              )}

              {/* Benefits Tab */}
              {activeTab === 'benefits' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b pb-4">
                    <h2 className="text-lg font-bold text-gray-900">المميزات والفوائد</h2>
                    <button
                      onClick={addBenefit}
                      className="flex items-center gap-2 px-4 py-2 bg-[#7DD6A5] text-white rounded-lg hover:bg-[#6BC294] transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      إضافة ميزة
                    </button>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      عنوان القسم
                    </label>
                    <input
                      type="text"
                      value={funnel.benefitsHeadline || ''}
                      onChange={(e) => updateFunnel({ benefitsHeadline: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                      placeholder="لماذا ستحب هذا المنتج؟"
                    />
                  </div>

                  <div className="space-y-4">
                    {(funnel.benefitsList || []).map((benefit, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-start gap-4">
                          <GripVertical className="w-5 h-5 text-gray-400 mt-2 cursor-move" />
                          
                          <div className="flex-1 grid grid-cols-12 gap-4">
                            <div className="col-span-2">
                              <label className="block text-xs text-gray-500 mb-1">الأيقونة</label>
                              <select
                                value={benefit.icon}
                                onChange={(e) => updateBenefit(index, 'icon', e.target.value)}
                                className="w-full px-2 py-2 border border-gray-300 rounded-lg text-sm"
                              >
                                {BENEFIT_ICONS.map((icon) => (
                                  <option key={icon} value={icon}>{icon}</option>
                                ))}
                              </select>
                            </div>
                            
                            <div className="col-span-4">
                              <label className="block text-xs text-gray-500 mb-1">العنوان</label>
                              <input
                                type="text"
                                value={benefit.title}
                                onChange={(e) => updateBenefit(index, 'title', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                                placeholder="عنوان الميزة"
                              />
                            </div>
                            
                            <div className="col-span-5">
                              <label className="block text-xs text-gray-500 mb-1">الوصف</label>
                              <input
                                type="text"
                                value={benefit.description}
                                onChange={(e) => updateBenefit(index, 'description', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                                placeholder="وصف مختصر"
                              />
                            </div>
                          </div>
                          
                          <button
                            onClick={() => removeBenefit(index)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}

                    {(!funnel.benefitsList || funnel.benefitsList.length === 0) && (
                      <div className="text-center py-8 text-gray-500">
                        <Star className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                        <p>لا توجد مميزات. أضف ميزة جديدة.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Testimonials Tab */}
              {activeTab === 'testimonials' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b pb-4">
                    <h2 className="text-lg font-bold text-gray-900">آراء العملاء</h2>
                  </div>

                  {/* Enable/Disable Toggle */}
                  <label className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg cursor-pointer">
                    <input
                      type="checkbox"
                      checked={funnel.testimonialsEnabled}
                      onChange={(e) => updateFunnel({ testimonialsEnabled: e.target.checked })}
                      className="w-5 h-5 text-[#7DD6A5] rounded focus:ring-[#7DD6A5]"
                    />
                    <div>
                      <span className="font-medium text-gray-700">تفعيل قسم آراء العملاء</span>
                      <p className="text-sm text-gray-500">إظهار قسم الشهادات في صفحة الفانل</p>
                    </div>
                  </label>

                  {/* Headline Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      عنوان القسم
                    </label>
                    <input
                      type="text"
                      value={funnel.testimonialsHeadline || ''}
                      onChange={(e) => updateFunnel({ testimonialsHeadline: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                      placeholder="ماذا قال عملاؤنا؟"
                    />
                  </div>

                  {/* Testimonial Images Manager */}
                  <div className="border-t pt-6">
                    <h3 className="text-sm font-semibold text-gray-900 mb-4">صور الشهادات</h3>
                    <TestimonialsImageManager
                      funnelId={funnelId}
                      images={funnel.testimonialImages || []}
                      onImagesChange={(images) => updateFunnel({ testimonialImages: images })}
                    />
                  </div>
                </div>
              )}

              {/* FAQ Tab */}
              {activeTab === 'faq' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b pb-4">
                    <h2 className="text-lg font-bold text-gray-900">الأسئلة الشائعة</h2>
                    <button
                      onClick={addFAQ}
                      className="flex items-center gap-2 px-4 py-2 bg-[#7DD6A5] text-white rounded-lg hover:bg-[#6BC294] transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      إضافة سؤال
                    </button>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      عنوان القسم
                    </label>
                    <input
                      type="text"
                      value={funnel.faqHeadline || ''}
                      onChange={(e) => updateFunnel({ faqHeadline: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                      placeholder="الأسئلة الشائعة"
                    />
                  </div>

                  <div className="space-y-4">
                    {(funnel.faqItems || []).map((faq, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-start gap-4">
                          <GripVertical className="w-5 h-5 text-gray-400 mt-2 cursor-move" />
                          
                          <div className="flex-1 space-y-3">
                            <div>
                              <label className="block text-xs text-gray-500 mb-1">السؤال</label>
                              <input
                                type="text"
                                value={faq.question}
                                onChange={(e) => updateFAQ(index, 'question', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                                placeholder="ما هو...؟"
                              />
                            </div>
                            <div>
                              <label className="block text-xs text-gray-500 mb-1">الإجابة</label>
                              <textarea
                                value={faq.answer}
                                onChange={(e) => updateFAQ(index, 'answer', e.target.value)}
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                                placeholder="الإجابة..."
                              />
                            </div>
                          </div>
                          
                          <button
                            onClick={() => removeFAQ(index)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}

                    {(!funnel.faqItems || funnel.faqItems.length === 0) && (
                      <div className="text-center py-8 text-gray-500">
                        <HelpCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                        <p>لا توجد أسئلة. أضف سؤال جديد.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Visuals Tab */}
              {activeTab === 'visuals' && (
                <div className="space-y-8">
                  {/* Hero Images Section */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b pb-4">
                      <h2 className="text-lg font-bold text-gray-900">صور المنتج (Hero Images)</h2>
                      <label className="flex items-center gap-2 px-4 py-2 bg-[#7DD6A5] text-white rounded-lg hover:bg-[#6BC294] transition-colors cursor-pointer">
                        {uploading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            جاري الرفع...
                          </>
                        ) : (
                          <>
                            <Upload className="w-4 h-4" />
                            رفع صور
                          </>
                        )}
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          multiple
                          onChange={handleImageUpload}
                          className="hidden"
                          disabled={uploading}
                        />
                      </label>
                    </div>

                    <p className="text-sm text-gray-500">
                      هذه الصور ستظهر في قسم Hero كعرض شرائح. الحد الأقصى لحجم الصورة 5 ميجابايت.
                    </p>

                    {/* Image Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {(funnel.heroImages || []).map((image, index) => (
                        <div key={index} className="relative group">
                          <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                            <Image
                              src={image.url}
                              alt={image.alt || 'صورة المنتج'}
                              width={300}
                              height={300}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                            <button
                              onClick={() => removeImage(index)}
                              className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                              title="حذف الصورة"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>

                          <div className="mt-2">
                            <input
                              type="text"
                              value={image.alt || ''}
                              onChange={(e) => updateImageAlt(index, e.target.value)}
                              placeholder="وصف الصورة (Alt)"
                              className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                            />
                          </div>
                        </div>
                      ))}

                      {(!funnel.heroImages || funnel.heroImages.length === 0) && !uploading && (
                        <label className="aspect-square rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:border-[#7DD6A5] hover:bg-[#7DD6A5]/5 transition-colors">
                          <Upload className="w-10 h-10 text-gray-400 mb-2" />
                          <span className="text-sm text-gray-500">اضغط لرفع صورة</span>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/gif"
                            multiple
                            onChange={handleImageUpload}
                            className="hidden"
                            disabled={uploading}
                          />
                        </label>
                      )}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t-4 border-gray-200"></div>

                  {/* Transformation Journey Section (رحلة التحول) */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b pb-4">
                      <div>
                        <h2 className="text-lg font-bold text-gray-900">قسم رحلة التحول</h2>
                        <p className="text-sm text-gray-500 mt-1">صور توضح محتوى المنتج والنتائج المتوقعة</p>
                      </div>
                      <label className="flex items-center gap-2">
                        <span className="text-sm text-gray-700">تفعيل القسم</span>
                        <input
                          type="checkbox"
                          checked={funnel.visualsEnabled}
                          onChange={(e) => updateFunnel({ visualsEnabled: e.target.checked })}
                          className="w-5 h-5 text-[#7DD6A5] rounded focus:ring-[#7DD6A5]"
                        />
                      </label>
                    </div>

                    {funnel.visualsEnabled && (
                      <>
                        {/* Section Settings */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              عنوان القسم
                            </label>
                            <input
                              type="text"
                              value={funnel.visualsHeadline || ''}
                              onChange={(e) => updateFunnel({ visualsHeadline: e.target.value })}
                              placeholder="رحلة التحول"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              نص زر الإجراء (CTA)
                            </label>
                            <input
                              type="text"
                              value={funnel.visualsCtaText || ''}
                              onChange={(e) => updateFunnel({ visualsCtaText: e.target.value })}
                              placeholder="احصل عليه الآن"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            وصف القسم (اختياري)
                          </label>
                          <textarea
                            value={funnel.visualsSubtitle || ''}
                            onChange={(e) => updateFunnel({ visualsSubtitle: e.target.value })}
                            placeholder="وصف قصير يظهر تحت العنوان"
                            rows={2}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              نمط العرض
                            </label>
                            <select
                              value={funnel.visualsLayout || 'masonry'}
                              onChange={(e) => updateFunnel({ visualsLayout: e.target.value })}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                            >
                              <option value="masonry">Masonry (متدرج)</option>
                              <option value="grid">Grid (شبكة منتظمة)</option>
                              <option value="carousel">Carousel (عرض شرائح)</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              لون الخلفية
                            </label>
                            <input
                              type="text"
                              value={funnel.visualsBgColor || ''}
                              onChange={(e) => updateFunnel({ visualsBgColor: e.target.value })}
                              placeholder="bg-white أو bg-gray-50"
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                            />
                          </div>
                        </div>

                        {/* Visual Items Management */}
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-gray-900">صور رحلة التحول</h3>
                            <button
                              onClick={() => {
                                const newItem = {
                                  id: Date.now().toString(),
                                  imageUrl: '',
                                  title: '',
                                  caption: '',
                                  order: (funnel.visualItems || []).length + 1,
                                  aspectRatio: '4/3'
                                };
                                updateFunnel({ visualItems: [...(funnel.visualItems || []), newItem] });
                              }}
                              className="flex items-center gap-2 px-4 py-2 bg-[#7DD6A5] text-white rounded-lg hover:bg-[#6BC294] transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                              إضافة صورة
                            </button>
                          </div>

                          {/* Visual Items List */}
                          <div className="space-y-4">
                            {(funnel.visualItems || []).map((item, index) => (
                              <div key={item.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                                <div className="flex items-start gap-4">
                                  <div className="flex-shrink-0">
                                    <GripVertical className="w-5 h-5 text-gray-400" />
                                  </div>

                                  <div className="flex-1 space-y-3">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                      <div>
                                        <label className="block text-xs font-medium text-gray-700 mb-1">
                                          رابط الصورة
                                        </label>
                                        <div className="flex gap-2">
                                          <input
                                            type="text"
                                            value={item.imageUrl}
                                            onChange={(e) => {
                                              const items = [...(funnel.visualItems || [])];
                                              items[index] = { ...items[index], imageUrl: e.target.value };
                                              updateFunnel({ visualItems: items });
                                            }}
                                            placeholder="https://..."
                                            className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                                            dir="ltr"
                                          />
                                          <label className="flex-shrink-0 px-3 py-2 bg-[#286CAF] text-white rounded-lg hover:bg-[#1f5a94] transition-colors cursor-pointer flex items-center gap-2 text-sm">
                                            <Upload className="w-4 h-4" />
                                            رفع
                                            <input
                                              type="file"
                                              accept="image/jpeg,image/png,image/webp,image/gif"
                                              onChange={(e) => handleVisualItemImageUpload(index, e)}
                                              className="hidden"
                                              disabled={uploading}
                                            />
                                          </label>
                                        </div>
                                      </div>

                                      <div>
                                        <label className="block text-xs font-medium text-gray-700 mb-1">
                                          العنوان
                                        </label>
                                        <input
                                          type="text"
                                          value={item.title}
                                          onChange={(e) => {
                                            const items = [...(funnel.visualItems || [])];
                                            items[index] = { ...items[index], title: e.target.value };
                                            updateFunnel({ visualItems: items });
                                          }}
                                          placeholder="عنوان الصورة"
                                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                                        />
                                      </div>
                                    </div>

                                    <div>
                                      <label className="block text-xs font-medium text-gray-700 mb-1">
                                        الوصف
                                      </label>
                                      <textarea
                                        value={item.caption}
                                        onChange={(e) => {
                                          const items = [...(funnel.visualItems || [])];
                                          items[index] = { ...items[index], caption: e.target.value };
                                          updateFunnel({ visualItems: items });
                                        }}
                                        placeholder="وصف الصورة"
                                        rows={2}
                                        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                                      />
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                      <div>
                                        <label className="block text-xs font-medium text-gray-700 mb-1">
                                          الترتيب
                                        </label>
                                        <input
                                          type="number"
                                          value={item.order}
                                          onChange={(e) => {
                                            const items = [...(funnel.visualItems || [])];
                                            items[index] = { ...items[index], order: parseInt(e.target.value) || 1 };
                                            updateFunnel({ visualItems: items });
                                          }}
                                          min="1"
                                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                                        />
                                      </div>

                                      <div>
                                        <label className="block text-xs font-medium text-gray-700 mb-1">
                                          نسبة العرض
                                        </label>
                                        <select
                                          value={item.aspectRatio || '4/3'}
                                          onChange={(e) => {
                                            const items = [...(funnel.visualItems || [])];
                                            items[index] = { ...items[index], aspectRatio: e.target.value };
                                            updateFunnel({ visualItems: items });
                                          }}
                                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                                        >
                                          <option value="1/1">مربع (1:1)</option>
                                          <option value="4/3">أفقي (4:3)</option>
                                          <option value="16/9">عريض (16:9)</option>
                                          <option value="3/4">عمودي (3:4)</option>
                                        </select>
                                      </div>
                                    </div>

                                    {/* Image Preview */}
                                    {item.imageUrl && (
                                      <div className="mt-2">
                                        <Image
                                          src={item.imageUrl}
                                          alt={item.title || 'معاينة'}
                                          width={200}
                                          height={150}
                                          className="rounded-lg border border-gray-200 object-cover"
                                        />
                                      </div>
                                    )}
                                  </div>

                                  <button
                                    onClick={() => {
                                      const items = [...(funnel.visualItems || [])];
                                      items.splice(index, 1);
                                      updateFunnel({ visualItems: items });
                                    }}
                                    className="flex-shrink-0 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                    title="حذف"
                                  >
                                    <Trash2 className="w-5 h-5" />
                                  </button>
                                </div>
                              </div>
                            ))}

                            {(!funnel.visualItems || funnel.visualItems.length === 0) && (
                              <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                                <ImageIcon className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                <p className="text-gray-500">لا توجد صور. اضغط "إضافة صورة" للبدء.</p>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Tips */}
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <h4 className="font-semibold text-blue-800 mb-2">نصائح لقسم رحلة التحول:</h4>
                          <ul className="text-sm text-blue-700 space-y-1 list-disc list-inside">
                            <li>استخدم صور توضح محتوى المنتج أو نتائج استخدامه</li>
                            <li>رتب الصور بشكل منطقي يحكي قصة التحول</li>
                            <li>أضف عناوين ووصف واضح لكل صورة</li>
                            <li>اضغط على زر "رفع" لرفع الصور مباشرة من جهازك</li>
                            <li>الحد الأقصى لحجم الصورة: 5 ميجابايت</li>
                          </ul>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Styling Tab */}
              {activeTab === 'styling' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-gray-900 border-b pb-4">التصميم والألوان</h2>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        اللون الأساسي
                      </label>
                      <div className="flex gap-3">
                        <input
                          type="color"
                          value={funnel.primaryColor || '#7DD6A5'}
                          onChange={(e) => updateFunnel({ primaryColor: e.target.value })}
                          className="w-12 h-10 rounded border border-gray-300 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={funnel.primaryColor || '#7DD6A5'}
                          onChange={(e) => updateFunnel({ primaryColor: e.target.value })}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                          dir="ltr"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        اللون الثانوي
                      </label>
                      <div className="flex gap-3">
                        <input
                          type="color"
                          value={funnel.secondaryColor || '#286CAF'}
                          onChange={(e) => updateFunnel({ secondaryColor: e.target.value })}
                          className="w-12 h-10 rounded border border-gray-300 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={funnel.secondaryColor || '#286CAF'}
                          onChange={(e) => updateFunnel({ secondaryColor: e.target.value })}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                          dir="ltr"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="font-semibold text-gray-900 mb-4">الإثبات الاجتماعي</h3>
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          عدد المشتريات
                        </label>
                        <input
                          type="number"
                          value={funnel.purchaseCount}
                          onChange={(e) => updateFunnel({ purchaseCount: parseInt(e.target.value) || 0 })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                          min="0"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          عدد المشترين الموثقين
                        </label>
                        <input
                          type="number"
                          value={funnel.verifiedBuyers}
                          onChange={(e) => updateFunnel({ verifiedBuyers: parseInt(e.target.value) || 0 })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                          min="0"
                        />
                      </div>
                    </div>
                    
                    <label className="flex items-center gap-3 mt-4 p-3 bg-gray-50 rounded-lg cursor-pointer">
                      <input
                        type="checkbox"
                        checked={funnel.showStarRating}
                        onChange={(e) => updateFunnel({ showStarRating: e.target.checked })}
                        className="w-5 h-5 text-[#7DD6A5] rounded focus:ring-[#7DD6A5]"
                      />
                      <span className="text-gray-700">عرض تقييم النجوم</span>
                    </label>
                  </div>
                </div>
              )}

              {/* SEO Tab */}
              {activeTab === 'seo' && (
                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-gray-900 border-b pb-4">إعدادات SEO</h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      عنوان الصفحة (Meta Title)
                    </label>
                    <input
                      type="text"
                      value={funnel.metaTitle || ''}
                      onChange={(e) => updateFunnel({ metaTitle: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                      placeholder="عنوان يظهر في نتائج البحث"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {(funnel.metaTitle || '').length}/60 حرف
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      وصف الصفحة (Meta Description)
                    </label>
                    <textarea
                      value={funnel.metaDescription || ''}
                      onChange={(e) => updateFunnel({ metaDescription: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#7DD6A5] focus:border-transparent"
                      placeholder="وصف يظهر في نتائج البحث"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      {(funnel.metaDescription || '').length}/160 حرف
                    </p>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
