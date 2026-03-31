import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TrackProductView from '@/components/TrackProductView';
import { prisma } from '@/lib/db';
import { formatPriceNumber, toEgp } from '@/lib/utils';
import { Product } from '@/types';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

async function getProduct(slug: string): Promise<Product | null> {
  try {
    const product = await prisma.product.findUnique({
      where: { slug, isActive: true },
    });
    return product as Product | null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return { title: 'المنتج غير موجود | رشيقة' };
  }

  return {
    title: product.metaTitleAr || `${product.nameAr} | رشيقة`,
    description: product.metaDescAr || product.shortDescAr,
    openGraph: {
      title: product.nameAr,
      description: product.shortDescAr,
      images: product.coverImageUrl ? [product.coverImageUrl] : [],
      type: 'website',
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  const price = toEgp(product.priceAmount);
  const comparePrice = product.compareAtPrice ? toEgp(product.compareAtPrice) : null;
  const hasDiscount = comparePrice && comparePrice > price;
  const discountPercent = hasDiscount ? Math.round((1 - price / comparePrice) * 100) : 0;

  const benefits = product.benefitsListAr || [];

  return (
    <main className="min-h-screen bg-white">
      <Header />
      {/* Client-side tracking for pixel and internal analytics */}
      <TrackProductView id={product.id} name={product.nameAr} price={product.priceAmount} />

      <div className="pt-20">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="text-sm text-gray-500">
            <Link href="/" className="hover:text-[#286CAF]">الرئيسية</Link>
            <span className="mx-2">/</span>
            <Link href="/#products" className="hover:text-[#286CAF]">المنتجات</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{product.nameAr}</span>
          </nav>
        </div>

        {/* Product Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="relative">
              <div className="aspect-[4/3] bg-gradient-to-br from-[#286CAF]/5 to-[#7DD6A5]/5 rounded-2xl overflow-hidden sticky top-24">
                {product.coverImageUrl ? (
                  <Image
                    src={product.coverImageUrl}
                    alt={product.nameAr}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-9xl">📚</div>
                  </div>
                )}

                {/* Discount Badge */}
                {hasDiscount && (
                  <div className="absolute top-4 left-4 bg-[#FB923C] text-white px-4 py-2 rounded-full font-bold">
                    خصم {discountPercent}%
                  </div>
                )}
              </div>

              {/* Preview Images */}
              {product.previewImages && product.previewImages.length > 0 && (
                <div className="mt-4 grid grid-cols-4 gap-2">
                  {product.previewImages.slice(0, 4).map((img, idx) => (
                    <div key={idx} className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                      <Image
                        src={img}
                        alt={`Preview ${idx + 1}`}
                        width={100}
                        height={100}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              {/* Rating */}
              {product.averageRating && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < Math.floor(product.averageRating!) ? 'text-yellow-500' : 'text-gray-300'}>
                        ⭐
                      </span>
                    ))}
                  </div>
                  <span className="text-gray-600">
                    {product.averageRating.toFixed(1)} ({product.reviewCount} تقييم)
                  </span>
                </div>
              )}

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {product.nameAr}
              </h1>

              {/* Tagline */}
              {product.taglineAr && (
                <p className="text-lg text-[#7DD6A5] font-medium mb-4">
                  {product.taglineAr}
                </p>
              )}

              {/* Short Description */}
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {product.shortDescAr}
              </p>

              {/* Price */}
              <div className="flex items-center gap-4 mb-8">
                <span className="text-4xl font-bold text-[#286CAF]">
                  {formatPriceNumber(product.priceAmount)}
                </span>
                <span className="text-2xl text-gray-500">جنيه</span>
                {hasDiscount && (
                  <span className="text-xl text-gray-400 line-through">
                    {formatPriceNumber(product.compareAtPrice!)} جنيه
                  </span>
                )}
              </div>

              {/* CTA Button */}
              <Link
                href={`/checkout?product=${product.id}`}
                className="block w-full text-center bg-[rgb(45,140,95)] hover:bg-[rgb(35,120,80)] active:scale-[0.98] text-white px-8 py-4 rounded-xl font-bold text-xl transition-all duration-200 shadow-lg shadow-[rgb(45,140,95)]/30 hover:shadow-xl hover:shadow-[rgb(45,140,95)]/40 mb-6"
              >
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  اطلب الآن - {formatPriceNumber(product.priceAmount)} جنيه
                </span>
              </Link>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                  <span className="text-2xl">⚡</span>
                  <div>
                    <div className="font-semibold text-gray-900">تسليم فوري</div>
                    <div className="text-sm text-gray-500">تلقائي للدفع بالبطاقة</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                  <span className="text-2xl">🔒</span>
                  <div>
                    <div className="font-semibold text-gray-900">محتوى محمي</div>
                    <div className="text-sm text-gray-500">مخصص لجهازك فقط</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                  <span className="text-2xl">📱</span>
                  <div>
                    <div className="font-semibold text-gray-900">دعم واتساب</div>
                    <div className="text-sm text-gray-500">متاح 24/7</div>
                  </div>
                </div>
              </div>

              {/* Benefits */}
              {benefits.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">ما ستحصل عليه:</h3>
                  <ul className="space-y-3">
                    {benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <svg className="w-6 h-6 text-[#7DD6A5] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Who It's For */}
              {product.whoItsForAr && (
                <div className="bg-[#286CAF]/5 p-6 rounded-xl mb-8">
                  <h3 className="text-lg font-bold text-[#286CAF] mb-2">مناسب لـ:</h3>
                  <p className="text-gray-700">{product.whoItsForAr}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Long Description */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">وصف البرنامج</h2>
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed whitespace-pre-line">
              {product.longDescAr}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">الأسئلة الشائعة</h2>
            <div className="space-y-4">
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">كيف سأستلم المنتج؟</h3>
                <p className="text-gray-600">
                  <strong>الدفع بالبطاقة:</strong> ستستلم رابط الوصول فوراً وتلقائياً على بريدك الإلكتروني.
                  <br />
                  <strong>InstaPay:</strong> أرسل إيصال الدفع على واتساب وستستلم الرابط بعد التأكيد.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">هل يمكنني تحميل الملف؟</h3>
                <p className="text-gray-600">
                  المحتوى محمي ويمكن مشاهدته عبر الرابط فقط. هذا لضمان حماية المحتوى ومنع المشاركة غير المصرح بها.
                </p>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">هل يمكنني الوصول من أجهزة متعددة؟</h3>
                <p className="text-gray-600">
                  رابط الوصول مرتبط بجهاز واحد فقط لحماية المحتوى. يرجى فتح الرابط من الجهاز الذي تريد استخدامه للمشاهدة.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-gradient-to-br from-[#286CAF] to-[#7DD6A5] py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              جاهز تبدأ رحلتك؟
            </h2>
            <Link
              href={`/checkout?product=${product.id}`}
              className="inline-flex items-center gap-2 bg-white text-[#286CAF] px-8 py-4 rounded-xl font-bold text-xl hover:bg-gray-100 active:scale-[0.98] transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              اطلب الآن - {formatPriceNumber(product.priceAmount)} جنيه
            </Link>
          </div>
        </section>

        {/* Medical Disclaimer */}
        <section className="bg-gray-100 py-8">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-gray-500 text-sm text-center leading-relaxed">
              ⚕️ تنويه طبي: المعلومات الواردة في هذا المنتج هي لأغراض معلوماتية فقط ولا تعتبر نصيحة طبية أو بديلاً عن استشارة طبيب مختص.
              يجب استشارة طبيبك قبل البدء بأي نظام غذائي جديد، خاصة إذا كنت حاملاً أو مرضعة، أو تعاني من أمراض مزمنة، أو تتناول أي أدوية.
              النتائج الفردية قد تختلف من شخص لآخر.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
