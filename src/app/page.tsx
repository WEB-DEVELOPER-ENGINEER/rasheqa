import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// Dynamic import for StickyActionBar since it's not needed immediately
const StickyActionBar = dynamic(() => import('@/components/StickyActionBar'));
import HeroSection from '@/components/sections/HeroSection';
import CategoriesSection from '@/components/sections/CategoriesSection';
import DynamicCategoriesSection from '@/components/sections/DynamicCategoriesSection';
import ProgramsSection from '@/components/sections/ProgramsSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import HowItWorksSection from '@/components/sections/HowItWorksSection';
import FAQSection from '@/components/sections/FAQSection';
import CTASection from '@/components/sections/CTASection';
import TrackPageView from '@/components/TrackPageView';
import { prisma } from '@/lib/db';
import { Product, Section } from '@/types';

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
        <HeroSection />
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
