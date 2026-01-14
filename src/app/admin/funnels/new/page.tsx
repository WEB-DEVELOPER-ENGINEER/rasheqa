'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Product {
  id: string;
  nameAr: string;
  slug: string;
}

export default function NewFunnelPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    productId: '',
    slug: '',
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Failed to fetch products');
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
        setError('فشل في تحميل المنتجات');
      } finally {
        setLoading(false);
      }
    };
    
    fetchProducts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.productId) {
      setError('يرجى اختيار منتج');
      return;
    }
    
    if (!formData.slug.trim()) {
      setError('يرجى إدخال معرف الرابط');
      return;
    }
    
    setSaving(true);
    setError('');
    
    try {
      const res = await fetch('/api/admin/funnels', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name || `فانل ${new Date().toLocaleDateString('ar-EG')}`,
          productId: formData.productId,
          slug: formData.slug,
          isActive: false,
          config: {
            sections: ['hero', 'checkout', 'details', 'benefits', 'testimonials', 'faq'],
            hero: {
              layout: 'centered',
              showTrustBadges: true,
              trustBadges: [
                { icon: 'shield', text: 'ضمان استرداد المال' },
                { icon: 'check', text: 'محتوى موثق علمياً' },
                { icon: 'star', text: 'تقييم 5 نجوم' },
              ],
            },
            checkout: {
              layout: 'single',
              showGuarantee: true,
              showSecurityBadges: true,
              showTestimonial: false,
              urgencyType: 'none',
              enableCoupon: false,
            },
            details: {
              layout: 'sidebar',
              showSpecs: true,
              showBenefits: true,
            },
            visuals: {
              layout: 'grid',
              showCaptions: true,
            },
            benefits: {
              layout: 'grid',
              columns: 3,
              showIcons: true,
            },
            socialProof: {
              layout: 'counters',
              showRating: true,
              showBadges: true,
              showStats: true,
            },
            testimonials: {
              layout: 'carousel',
              showRating: true,
              showDate: false,
              autoPlay: true,
            },
            faq: {
              layout: 'accordion',
              showSearch: false,
              showCategories: false,
            },
          },
        }),
      });
      
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to create funnel');
      }
      
      const newFunnel = await res.json();
      router.push(`/admin/funnels/${newFunnel.id}`);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'فشل في إنشاء الفانل');
    } finally {
      setSaving(false);
    }
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w\u0600-\u06FF-]/g, '')
      .replace(/-+/g, '-');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center" dir="rtl">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#7DD6A5] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100" dir="rtl">
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link
              href="/admin/funnels"
              className="text-slate-500 hover:text-slate-700 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <h1 className="text-2xl font-bold text-slate-800">إنشاء صفحة مبيعات جديدة</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg border border-red-200">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                اسم الفانل (اختياري)
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="مثال: فانل رمضان 2024"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#7DD6A5] focus:ring-2 focus:ring-[#7DD6A5]/20 transition-all"
              />
              <p className="text-sm text-slate-500 mt-1">اسم داخلي لتمييز الفانل</p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                المنتج <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.productId}
                onChange={(e) => {
                  const product = products.find(p => p.id === e.target.value);
                  setFormData({ 
                    ...formData, 
                    productId: e.target.value,
                    slug: product ? generateSlug(product.slug) + '-offer' : formData.slug,
                  });
                }}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#7DD6A5] focus:ring-2 focus:ring-[#7DD6A5]/20 transition-all"
              >
                <option value="">اختر المنتج</option>
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.nameAr}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                معرف الرابط (Slug) <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-2">
                <span className="text-slate-500 text-sm">/funnel/</span>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: generateSlug(e.target.value) })}
                  placeholder="my-offer"
                  className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:border-[#7DD6A5] focus:ring-2 focus:ring-[#7DD6A5]/20 transition-all font-mono text-left"
                  dir="ltr"
                />
              </div>
              <p className="text-sm text-slate-500 mt-1">
                رابط الفانل سيكون: /funnel/{formData.slug || 'xxx'}
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h3 className="font-semibold text-slate-800 mb-3">ما الذي سيحدث؟</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-[#7DD6A5] rounded-full flex items-center justify-center text-white text-xs">1</span>
                  سيتم إنشاء صفحة مبيعات بإعدادات افتراضية
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-[#7DD6A5] rounded-full flex items-center justify-center text-white text-xs">2</span>
                  ستنتقل لصفحة التحرير لتخصيص كل الأقسام
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 bg-[#7DD6A5] rounded-full flex items-center justify-center text-white text-xs">3</span>
                  يمكنك تفعيل الصفحة عند الانتهاء من التصميم
                </li>
              </ul>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-gradient-to-r from-[#7DD6A5] to-[#5BC4A0] text-white py-3 px-6 rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {saving ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    جاري الإنشاء...
                  </span>
                ) : (
                  'إنشاء وبدء التصميم'
                )}
              </button>
              <Link
                href="/admin/funnels"
                className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors font-semibold"
              >
                إلغاء
              </Link>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
