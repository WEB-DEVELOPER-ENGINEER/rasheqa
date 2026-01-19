import dynamic from 'next/dynamic';
import Header from '@/components/Header';
const Footer = dynamic(() => import('@/components/Footer'));
import HeroSection from '@/components/sections/HeroSection';
import TrackPageView from '@/components/TrackPageView';
import { prisma } from '@/lib/db';
import { Product, Section } from '@/types';

// Dynamic imports for below-fold sections - reduces initial bundle size
// These components are loaded when they come into view or after initial render
const FeaturesSection = dynamic(() => import('@/components/sections/FeaturesSection'));
const ProgramsSection = dynamic(() => import('@/components/sections/ProgramsSection'));
const HowItWorksSection = dynamic(() => import('@/components/sections/HowItWorksSection'));
const TestimonialsSection = dynamic(() => import('@/components/sections/TestimonialsSection'));
const CategoriesSection = dynamic(() => import('@/components/sections/CategoriesSection'));
const DynamicCategoriesSection = dynamic(() => import('@/components/sections/DynamicCategoriesSection'));
const FAQSection = dynamic(() => import('@/components/sections/FAQSection'));
const CTASection = dynamic(() => import('@/components/sections/CTASection'));
const StickyActionBar = dynamic(() => import('@/components/StickyActionBar'));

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

  // Use dynamic sections if available, otherwise fall back to static
  const hasDynamicSections = sections.length > 0;

  return (
    <>
      <Header />
      {/* Track homepage view */}
      <TrackPageView pageName="الرئيسية - رشيقة" pageType="homepage" />
      <main id="main-content" role="main" aria-label="المحتوى الرئيسي" className="min-h-screen">
        {/* Critical above-fold content - loaded immediately */}
        <HeroSection />

        {/* Below-fold content - dynamically imported */}
        <FeaturesSection />
        <ProgramsSection products={products} />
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
      <StickyActionBar />
    </>
  );
}
