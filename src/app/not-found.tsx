import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TrackPageView from '@/components/TrackPageView';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <TrackPageView pageName="404 - الصفحة غير موجودة" pageType="error" />
      
      <div className="pt-20 min-h-[60vh] flex items-center justify-center">
        <div className="text-center px-4">
          <div className="text-8xl mb-6">🔍</div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            الصفحة غير موجودة
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="bg-[#7DD6A5] hover:bg-[#5FC994] text-white px-8 py-3 rounded-xl font-bold transition-colors"
            >
              العودة للرئيسية
            </Link>
            <Link
              href="/#products"
              className="bg-white border-2 border-[#286CAF] text-[#286CAF] px-8 py-3 rounded-xl font-bold hover:bg-[#286CAF] hover:text-white transition-colors"
            >
              تصفح المنتجات
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
