import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyActionBar from '@/components/StickyActionBar';
import HeroSection from '@/components/sections/HeroSection';
import CategoriesSection from '@/components/sections/CategoriesSection';
import ProgramsSection from '@/components/sections/ProgramsSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import HowItWorksSection from '@/components/sections/HowItWorksSection';
import FAQSection from '@/components/sections/FAQSection';
import CTASection from '@/components/sections/CTASection';
import { prisma } from '@/lib/db';
import { Product } from '@/types';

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

export default async function HomePage() {
  const products = await getProducts();

  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen">
        <HeroSection />
        <FeaturesSection />
        <ProgramsSection products={products} />
        <HowItWorksSection />
        <TestimonialsSection />
        <CategoriesSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
      <StickyActionBar />
    </>
  );
}
