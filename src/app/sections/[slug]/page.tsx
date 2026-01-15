import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyActionBar from '@/components/StickyActionBar';
import SectionHeaderTheme from '@/components/SectionHeaderTheme';
import TrackPageView from '@/components/TrackPageView';
import { prisma } from '@/lib/db';
import { formatPriceNumber, toEgp } from '@/lib/utils';
import { Product, Section } from '@/types';
import { 
  ArrowLeft, 
  Star, 
  FileText, 
  Download, 
  ShieldCheck,
  ChevronLeft,
  CheckCircle,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface SectionPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

async function getSectionWithProducts(slug: string, page: number = 1, limit: number = 12) {
  try {
    const section = await prisma.section.findUnique({
      where: { slug, isActive: true },
      include: {
        products: {
          include: {
            product: true,
          },
          orderBy: { displayOrder: 'asc' },
          skip: (page - 1) * limit,
          take: limit,
        },
        _count: { select: { products: true } },
      },
    });

    if (!section) return null;

    // Get total count for pagination
    const totalProducts = await prisma.sectionProduct.count({
      where: {
        sectionId: section.id,
        product: { isActive: true },
      },
    });

    // Filter out inactive products
    const products = section.products
      .filter((sp) => sp.product.isActive)
      .map((sp) => sp.product);

    return {
      section: section as Section,
      products: products as Product[],
      pagination: {
        page,
        limit,
        total: totalProducts,
        totalPages: Math.ceil(totalProducts / limit),
        hasMore: page * limit < totalProducts,
      },
    };
  } catch (error) {
    console.error('Error fetching section:', error);
    return null;
  }
}

export async function generateMetadata({ params }: SectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getSectionWithProducts(slug);

  if (!data) {
    return { title: 'القسم غير موجود | رشيقة' };
  }

  const { section } = data;

  return {
    title: section.metaTitleAr || `${section.nameAr} | رشيقة`,
    description: section.metaDescAr || section.descriptionAr || `اكتشف ${section.nameAr} من رشيقة`,
    openGraph: {
      title: section.metaTitleAr || section.nameAr,
      description: section.metaDescAr || section.descriptionAr || undefined,
      images: section.ogImage ? [section.ogImage] : section.coverImageUrl ? [section.coverImageUrl] : [],
      type: 'website',
    },
  };
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.priceAmount;
  const discountPercent = hasDiscount
    ? Math.round((1 - product.priceAmount / product.compareAtPrice!) * 100)
    : 0;

  return (
    <Card className="h-full overflow-hidden group relative bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-gray-100 hover:border-primary-200">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-secondary-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Image */}
      <div className="relative aspect-[4/3] bg-gradient-to-br from-primary-50 to-secondary-50 overflow-hidden">
        {product.coverImageUrl ? (
          <Image
            src={product.coverImageUrl}
            alt={product.nameAr}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <BookOpen className="w-16 h-16 text-gray-300" />
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          {hasDiscount && (
            <Badge variant="warning" className="shadow-lg backdrop-blur-sm">
              خصم {discountPercent}%
            </Badge>
          )}
          {index === 0 && (
            <Badge variant="success" className="shadow-lg backdrop-blur-sm">
              <Sparkles className="w-3 h-3 ml-1" />
              الأكثر طلباً
            </Badge>
          )}
        </div>

        {/* Rating */}
        {product.averageRating && (
          <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl px-3 py-1.5 flex items-center gap-1.5 shadow-lg">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="font-bold text-gray-900">{product.averageRating.toFixed(1)}</span>
          </div>
        )}
      </div>

      <CardContent className="p-6 relative">
        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-2">
          {product.nameAr}
        </h3>

        {/* Short Description */}
        <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
          {product.shortDescAr}
        </p>

        {/* Quick features */}
        <div className="flex flex-wrap gap-3 mb-4">
          <div className="flex items-center gap-1.5 text-sm text-gray-500">
            <FileText className="w-4 h-4 text-primary-500" />
            <span>PDF</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-gray-500">
            <Download className="w-4 h-4 text-primary-500" />
            <span>تحميل فوري</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-gray-500">
            <ShieldCheck className="w-4 h-4 text-primary-500" />
            <span>ضمان 30 يوم</span>
          </div>
        </div>

        {/* Benefits preview */}
        {product.benefitsListAr && product.benefitsListAr.length > 0 && (
          <div className="space-y-2">
            {product.benefitsListAr.slice(0, 3).map((benefit, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" />
                <span className="line-clamp-1">{benefit}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="p-6 pt-0 flex flex-col gap-4">
        {/* Price section */}
        <div className="w-full flex items-center justify-between py-3 border-t border-gray-100">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-secondary-600">
              {formatPriceNumber(product.priceAmount)}
            </span>
            <span className="text-gray-500">جنيه</span>
            {hasDiscount && (
              <span className="text-gray-400 line-through text-sm">
                {formatPriceNumber(product.compareAtPrice!)}
              </span>
            )}
          </div>
        </div>

        {/* CTA */}
        <Button size="lg" className="w-full group/cta" asChild>
          <Link href={`/products/${product.slug}`}>
            <span>اكتشف البرنامج</span>
            <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover/cta:-translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default async function SectionPage({ params, searchParams }: SectionPageProps) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;
  const page = parseInt(pageParam || '1', 10);

  const data = await getSectionWithProducts(slug, page);

  if (!data) {
    notFound();
  }

  const { section, products, pagination } = data;
  const featuresListAr = section.featuresListAr as string[] | null;

  return (
    <>
      <SectionHeaderTheme 
        gradientFrom={section.gradientFrom} 
        gradientTo={section.gradientTo} 
      />
      <TrackPageView 
        pageName={section.nameAr} 
        pageType="section" 
        additionalData={{ section_id: section.id, section_slug: section.slug }}
      />
      <Header />
      <main className="min-h-screen bg-white pt-20">
        {/* Hero Section */}
        <section
          className="relative py-20 lg:py-28 overflow-hidden"
          style={{
            background: section.gradientFrom && section.gradientTo
              ? `linear-gradient(135deg, ${section.gradientFrom}, ${section.gradientTo})`
              : 'linear-gradient(135deg, var(--primary-400), var(--primary-600))',
          }}
        >
          {/* Decorative elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-white/80 text-sm mb-8">
              <Link href="/" className="hover:text-white transition-colors">
                الرئيسية
              </Link>
              <ChevronLeft className="w-4 h-4" />
              <Link href="/#programs" className="hover:text-white transition-colors">
                البرامج
              </Link>
              <ChevronLeft className="w-4 h-4" />
              <span className="text-white font-medium">{section.nameAr}</span>
            </nav>

            <div className="max-w-3xl">
              {section.badgeText && (
                <span
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-medium mb-6"
                  style={{ backgroundColor: section.badgeColor || 'rgba(255,255,255,0.2)' }}
                >
                  <Sparkles className="w-4 h-4" />
                  {section.badgeText}
                </span>
              )}

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                {section.nameAr}
              </h1>

              {section.descriptionAr && (
                <p className="text-xl text-white/90 leading-relaxed mb-8">
                  {section.descriptionAr}
                </p>
              )}

              {/* Features */}
              {featuresListAr && featuresListAr.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {featuresListAr.map((feature, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl text-white text-sm"
                    >
                      <CheckCircle className="w-4 h-4" />
                      {feature}
                    </span>
                  ))}
                </div>
              )}

              {section.showProductCount && (
                <div className="mt-8 flex items-center gap-3 text-white/80">
                  <BookOpen className="w-5 h-5" />
                  <span>{pagination.total} برنامج متاح</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            {products.length === 0 ? (
              <div className="text-center py-16">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  لا توجد منتجات في هذا القسم حالياً
                </h2>
                <p className="text-gray-500 mb-6">
                  سيتم إضافة منتجات جديدة قريباً
                </p>
                <Button asChild>
                  <Link href="/#programs">
                    تصفح جميع البرامج
                    <ArrowLeft className="w-5 h-5 mr-2" />
                  </Link>
                </Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-12">
                    {page > 1 && (
                      <Link
                        href={`/sections/${slug}?page=${page - 1}`}
                        className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        السابق
                      </Link>
                    )}

                    <div className="flex items-center gap-1">
                      {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
                        <Link
                          key={p}
                          href={`/sections/${slug}?page=${p}`}
                          className={`w-10 h-10 flex items-center justify-center rounded-lg transition-colors ${
                            p === page
                              ? 'bg-primary-500 text-white'
                              : 'text-gray-600 hover:bg-gray-100'
                          }`}
                        >
                          {p}
                        </Link>
                      ))}
                    </div>

                    {pagination.hasMore && (
                      <Link
                        href={`/sections/${slug}?page=${page + 1}`}
                        className="px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        التالي
                      </Link>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              لم تجد ما تبحث عنه؟
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              تصفح جميع البرامج الغذائية المتاحة أو تواصل معنا لمساعدتك في اختيار البرنامج المناسب
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/#programs">
                  تصفح جميع البرامج
                  <ArrowLeft className="w-5 h-5 mr-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/#faq">
                  الأسئلة الشائعة
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <StickyActionBar />
    </>
  );
}
