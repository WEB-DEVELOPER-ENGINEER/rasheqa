'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Save, Loader2, Eye, EyeOff, Home, Palette } from 'lucide-react';
import { toast } from 'react-hot-toast';

const ICON_OPTIONS = [
  { value: 'Scale', label: 'ميزان' },
  { value: 'Heart', label: 'قلب' },
  { value: 'Utensils', label: 'أدوات طعام' },
  { value: 'Zap', label: 'طاقة' },
  { value: 'Leaf', label: 'ورقة' },
  { value: 'BookOpen', label: 'كتاب' },
  { value: 'Apple', label: 'تفاحة' },
  { value: 'Salad', label: 'سلطة' },
  { value: 'Dumbbell', label: 'رياضة' },
  { value: 'Brain', label: 'عقل' },
];

const COLOR_PRESETS = [
  { name: 'أخضر', from: '#7DD6A5', to: '#3DAF77' },
  { name: 'أزرق', from: '#4A98DC', to: '#286CAF' },
  { name: 'بنفسجي', from: '#A78BFA', to: '#7C3AED' },
  { name: 'وردي', from: '#F472B6', to: '#EC4899' },
  { name: 'برتقالي', from: '#FB923C', to: '#EA580C' },
  { name: 'أحمر', from: '#F87171', to: '#DC2626' },
];

export default function NewSectionPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    slug: '',
    nameAr: '',
    nameEn: '',
    descriptionAr: '',
    descriptionEn: '',
    iconName: '',
    iconColor: '#3DAF77',
    gradientFrom: '#7DD6A5',
    gradientTo: '#3DAF77',
    bgColor: '#EEF8F3',
    coverImageUrl: '',
    badgeText: '',
    badgeColor: '#3DAF77',
    metaTitleAr: '',
    metaDescAr: '',
    ogImage: '',
    showOnHomepage: true,
    showProductCount: true,
    featuresListAr: [''],
    isActive: true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...formData.featuresListAr];
    newFeatures[index] = value;
    setFormData((prev) => ({ ...prev, featuresListAr: newFeatures }));
  };

  const addFeature = () => {
    setFormData((prev) => ({
      ...prev,
      featuresListAr: [...prev.featuresListAr, ''],
    }));
  };

  const removeFeature = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      featuresListAr: prev.featuresListAr.filter((_, i) => i !== index),
    }));
  };

  const applyColorPreset = (from: string, to: string) => {
    setFormData((prev) => ({
      ...prev,
      gradientFrom: from,
      gradientTo: to,
      iconColor: to,
      badgeColor: to,
    }));
  };

  const generateSlug = () => {
    const slug = formData.nameEn
      ? formData.nameEn.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
      : formData.nameAr.replace(/\s+/g, '-');
    setFormData((prev) => ({ ...prev, slug }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const features = formData.featuresListAr.filter((f) => f.trim() !== '');
      
      const response = await fetch('/api/admin/sections', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          featuresListAr: features.length > 0 ? features : null,
          coverImageUrl: formData.coverImageUrl || null,
          ogImage: formData.ogImage || null,
          badgeText: formData.badgeText || null,
          metaTitleAr: formData.metaTitleAr || null,
          metaDescAr: formData.metaDescAr || null,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create section');
      }

      toast.success('تم إنشاء القسم بنجاح');
      router.push('/admin/sections');
    } catch (error) {
      console.error('Error creating section:', error);
      toast.error(error instanceof Error ? error.message : 'حدث خطأ أثناء إنشاء القسم');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/admin/sections"
              className="text-gray-500 hover:text-gray-700"
            >
              <ArrowRight className="w-6 h-6" />
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">إضافة قسم جديد</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">المعلومات الأساسية</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الاسم بالعربية *
                </label>
                <input
                  type="text"
                  name="nameAr"
                  value={formData.nameAr}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                  placeholder="مثال: برامج إنقاص الوزن"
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
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                  placeholder="e.g., Weight Loss Programs"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الرابط (Slug) *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    name="slug"
                    value={formData.slug}
                    onChange={handleChange}
                    required
                    pattern="^[a-z0-9-]+$"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                    placeholder="weight-loss-programs"
                  />
                  <button
                    type="button"
                    onClick={generateSlug}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm"
                  >
                    توليد تلقائي
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  سيكون الرابط: /sections/{formData.slug || 'your-slug'}
                </p>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الوصف بالعربية
                </label>
                <textarea
                  name="descriptionAr"
                  value={formData.descriptionAr}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                  placeholder="وصف مختصر للقسم..."
                />
              </div>
            </div>
          </div>

          {/* Visual Identity */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Palette className="w-5 h-5 text-[#286CAF]" />
              الهوية البصرية
            </h2>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                قوالب الألوان الجاهزة
              </label>
              <div className="flex flex-wrap gap-2">
                {COLOR_PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => applyColorPreset(preset.from, preset.to)}
                    className="px-4 py-2 rounded-lg text-white text-sm font-medium transition-transform hover:scale-105"
                    style={{
                      background: `linear-gradient(135deg, ${preset.from}, ${preset.to})`,
                    }}
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  الأيقونة
                </label>
                <select
                  name="iconName"
                  value={formData.iconName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                >
                  <option value="">اختر أيقونة</option>
                  {ICON_OPTIONS.map((icon) => (
                    <option key={icon.value} value={icon.value}>
                      {icon.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  بداية التدرج
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    name="gradientFrom"
                    value={formData.gradientFrom}
                    onChange={handleChange}
                    className="w-12 h-10 rounded border-0 cursor-pointer"
                  />
                  <input
                    type="text"
                    name="gradientFrom"
                    value={formData.gradientFrom}
                    onChange={handleChange}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  نهاية التدرج
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    name="gradientTo"
                    value={formData.gradientTo}
                    onChange={handleChange}
                    className="w-12 h-10 rounded border-0 cursor-pointer"
                  />
                  <input
                    type="text"
                    name="gradientTo"
                    value={formData.gradientTo}
                    onChange={handleChange}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Preview */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                معاينة
              </label>
              <div
                className="w-full h-24 rounded-xl flex items-center justify-center text-white font-bold text-lg"
                style={{
                  background: `linear-gradient(135deg, ${formData.gradientFrom}, ${formData.gradientTo})`,
                }}
              >
                {formData.nameAr || 'اسم القسم'}
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">مميزات القسم</h2>
            
            <div className="space-y-3">
              {formData.featuresListAr.map((feature, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={feature}
                    onChange={(e) => handleFeatureChange(index, e.target.value)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                    placeholder={`الميزة ${index + 1}`}
                  />
                  {formData.featuresListAr.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeFeature(index)}
                      className="px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg"
                    >
                      حذف
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addFeature}
                className="text-[#286CAF] hover:underline text-sm"
              >
                + إضافة ميزة
              </button>
            </div>
          </div>

          {/* Badge */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">الشارة المميزة</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  نص الشارة
                </label>
                <input
                  type="text"
                  name="badgeText"
                  value={formData.badgeText}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                  placeholder="مثال: الأكثر طلباً"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  لون الشارة
                </label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    name="badgeColor"
                    value={formData.badgeColor}
                    onChange={handleChange}
                    className="w-12 h-10 rounded border-0 cursor-pointer"
                  />
                  <input
                    type="text"
                    name="badgeColor"
                    value={formData.badgeColor}
                    onChange={handleChange}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SEO */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">تحسين محركات البحث (SEO)</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  عنوان الصفحة
                </label>
                <input
                  type="text"
                  name="metaTitleAr"
                  value={formData.metaTitleAr}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                  placeholder="يظهر في نتائج البحث"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  وصف الصفحة
                </label>
                <textarea
                  name="metaDescAr"
                  value={formData.metaDescAr}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                  placeholder="وصف مختصر يظهر في نتائج البحث"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  صورة المشاركة (OG Image)
                </label>
                <input
                  type="url"
                  name="ogImage"
                  value={formData.ogImage}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#286CAF] focus:border-transparent"
                  placeholder="https://..."
                />
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">الإعدادات</h2>
            
            <div className="space-y-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                  className="w-5 h-5 text-[#286CAF] rounded focus:ring-[#286CAF]"
                />
                <div className="flex items-center gap-2">
                  {formData.isActive ? <Eye className="w-5 h-5 text-green-600" /> : <EyeOff className="w-5 h-5 text-gray-400" />}
                  <span className="font-medium">القسم نشط ومرئي للزوار</span>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="showOnHomepage"
                  checked={formData.showOnHomepage}
                  onChange={handleChange}
                  className="w-5 h-5 text-[#286CAF] rounded focus:ring-[#286CAF]"
                />
                <div className="flex items-center gap-2">
                  <Home className="w-5 h-5 text-[#286CAF]" />
                  <span className="font-medium">عرض القسم في الصفحة الرئيسية</span>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="showProductCount"
                  checked={formData.showProductCount}
                  onChange={handleChange}
                  className="w-5 h-5 text-[#286CAF] rounded focus:ring-[#286CAF]"
                />
                <span className="font-medium">عرض عدد المنتجات في القسم</span>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-4">
            <Link
              href="/admin/sections"
              className="px-6 py-3 text-gray-600 hover:text-gray-800"
            >
              إلغاء
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-6 py-3 bg-[#286CAF] hover:bg-[#1E5694] text-white rounded-lg font-medium disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  جاري الحفظ...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  حفظ القسم
                </>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
