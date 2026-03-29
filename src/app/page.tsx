import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import HeroSection from '@/components/sections/HeroSection';
import TrackPageView from '@/components/TrackPageView';
import { prisma } from '@/lib/db';
import { Product, Section } from '@/types';

// Dynamic imports for below-fold sections
// Using loading: () => null or skeleton to prevent layout shift during load
const Footer = dynamic(() => import('@/components/Footer'), {
  loading: () => null,
});
const FeaturesSection = dynamic(() => import('@/components/sections/FeaturesSection'), {
  loading: () => <SectionSkeleton />,
});
const ProblemAgitationSection = dynamic(() => import('@/components/sections/ProblemAgitationSection'), {
  loading: () => <SectionSkeleton />,
});
const ProgramsSection = dynamic(() => import('@/components/sections/ProgramsSection'), {
  loading: () => <SectionSkeleton />,
});
const HowItWorksSection = dynamic(() => import('@/components/sections/HowItWorksSection'), {
  loading: () => <SectionSkeleton />,
});
const GuaranteeSection = dynamic(() => import('@/components/sections/GuaranteeSection'), {
  loading: () => <SectionSkeleton />,
});
const TestimonialsSection = dynamic(() => import('@/components/sections/TestimonialsSection'), {
  loading: () => <SectionSkeleton />,
});
const CategoriesSection = dynamic(() => import('@/components/sections/CategoriesSection'), {
  loading: () => <SectionSkeleton />,
});
const DynamicCategoriesSection = dynamic(() => import('@/components/sections/DynamicCategoriesSection'), {
  loading: () => <SectionSkeleton />,
});
const FAQSection = dynamic(() => import('@/components/sections/FAQSection'), {
  loading: () => <SectionSkeleton />,
});
const CTASection = dynamic(() => import('@/components/sections/CTASection'), {
  loading: () => <SectionSkeleton />,
});
// StickyActionBar is a client component imported via wrapper
const StickyActionBarWrapper = dynamic(() => import('@/components/StickyActionBarWrapper'), {
  loading: () => null,
});

/**
 * Lightweight skeleton for below-fold sections
 * Prevents CLS while sections load
 */
function SectionSkeleton() {
  return (
    <div className="py-24 lg:py-32">
      <div className="container-clinical">
        <div className="animate-pulse">
          {/* Header skeleton */}
          <div className="text-center mb-16">
            <div className="h-10 w-48 bg-gray-200 rounded-full mx-auto mb-6" />
            <div className="h-12 w-80 bg-gray-200 rounded-lg mx-auto mb-4" />
            <div className="h-6 w-64 bg-gray-200 rounded-lg mx-auto" />
          </div>
          {/* Content skeleton */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 bg-gray-100 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

async function getProducts(): Promise<Product[]> {
  try {
    const products = await prisma.product.findMany({
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    });
    return products as Product[];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

async function getSections(): Promise<Section[]> {
  try {
    const sections = await prisma.section.findMany({
      where: {
        isActive: true,
        showOnHomepage: true,
      },
      orderBy: { displayOrder: 'asc' },
      include: {
        _count: { select: { products: true } },
      },
    });
    return sections as Section[];
  } catch (error) {
    console.error('Error fetching sections:', error);
    return [];
  }
}

export default async function HomePage() {
  const [products, sections] = await Promise.all([
    getProducts(),
    getSections(),
  ]);

  const hasDynamicSections = sections.length > 0;

  return (
    <>
      <Header />
      <TrackPageView pageName="الرئيسية - رشيقة" pageType="homepage" />
      <main id="main-content" role="main" aria-label="المحتوى الرئيسي" className="min-h-screen">
        {/* Critical above-fold content - loaded immediately, no dynamic import */}
        <HeroSection />

        {/* Below-fold content - dynamically imported for code splitting */}
        <FeaturesSection />
        <ProblemAgitationSection />
        <ProgramsSection products={products} />
        <GuaranteeSection />
        <HowItWorksSection />
        <TestimonialsSection />
        {hasDynamicSections ? (
          <DynamicCategoriesSection sections={sections} />
        ) : (
          <CategoriesSection />
        )}
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
      <StickyActionBarWrapper />
    </>
  );
}
