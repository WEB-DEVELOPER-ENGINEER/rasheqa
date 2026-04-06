import { notFound } from 'next/navigation';
import { prisma } from '@/lib/db';
import FunnelPageClient from './FunnelPageClient';

interface FunnelPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: FunnelPageProps) {
  const { slug } = await params;
  
  const funnel = await prisma.productFunnel.findUnique({
    where: { slug },
    include: {
      product: true
    }
  });

  if (!funnel || !funnel.isActive) {
    return {
      title: 'الصفحة غير موجودة',
    };
  }

  return {
    title: funnel.heroHeadline || funnel.product.nameAr,
    description: funnel.heroSubheadline || funnel.product.shortDescAr,
    openGraph: {
      title: funnel.heroHeadline || funnel.product.nameAr,
      description: funnel.heroSubheadline || funnel.product.shortDescAr,
      images: funnel.product.coverImageUrl ? [funnel.product.coverImageUrl] : [],
    },
  };
}

export default async function FunnelPage({ params }: FunnelPageProps) {
  const { slug } = await params;
  
  const funnel = await prisma.productFunnel.findUnique({
    where: { slug },
    include: {
      product: true
    }
  });

  if (!funnel || !funnel.isActive) {
    notFound();
  }

  // Transform to match FunnelProduct type
  const product = funnel.product;
  const transformedFunnel = {
    ...funnel,
    heroBgType: funnel.heroBgType as 'gradient' | 'image' | 'video',
    heroImages: funnel.heroImages as Array<{ url: string; alt: string; priority?: boolean }> | null,
    benefitsList: funnel.benefitsList as Array<{ icon: string; title: string; description: string }> | null,
    testimonials: funnel.testimonials as Array<{ name: string; avatar?: string; quote: string; rating?: number; location?: string; verified?: boolean }> | null,
    testimonialImages: funnel.testimonialImages as Array<{ id: string; url: string; alt: string; order: number; uploadedAt?: string }> | null,
    faqItems: funnel.faqItems as Array<{ question: string; answer: string }> | null,
    customBadges: funnel.customBadges as Array<{ text: string; icon?: string; variant?: 'success' | 'warning' | 'info' | 'default' }> | null,
    visualItems: funnel.visualItems as Array<{ id: string; imageUrl: string; title: string; caption: string; order: number; aspectRatio?: string }> | null,
    specifications: funnel.specifications as Array<{ label: string; value: string; icon?: string }> | null,
    sectionOrder: funnel.sectionOrder as string[] | null,
  };

  const transformedProduct = {
    id: product.id,
    slug: product.slug,
    nameAr: product.nameAr,
    nameEn: product.nameEn,
    shortDescAr: product.shortDescAr,
    longDescAr: product.longDescAr || product.shortDescAr,
    taglineAr: product.taglineAr,
    benefitsListAr: product.benefitsListAr as string[] | null,
    whoItsForAr: product.whoItsForAr,
    priceAmount: product.priceAmount,
    priceCurrency: product.priceCurrency || 'EGP',
    compareAtPrice: product.compareAtPrice,
    coverImageUrl: product.coverImageUrl,
    previewImages: product.previewImages as string[] | null,
    averageRating: product.averageRating,
    reviewCount: product.reviewCount,
  };

  return (
    <FunnelPageClient 
      funnel={transformedFunnel} 
      product={transformedProduct}
    />
  );
}
