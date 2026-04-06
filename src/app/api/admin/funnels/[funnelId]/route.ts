import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { auth } from '@/lib/auth';

interface RouteParams {
  params: Promise<{
    funnelId: string;
  }>;
}

// GET - Get single funnel
export async function GET(request: NextRequest, { params }: RouteParams) {
  const session = await auth();
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { funnelId } = await params;

  try {
    const funnel = await prisma.productFunnel.findUnique({
      where: { id: funnelId },
      include: {
        product: true
      }
    });

    if (!funnel) {
      return NextResponse.json({ error: 'Funnel not found' }, { status: 404 });
    }

    return NextResponse.json(funnel);
  } catch (error) {
    console.error('Error fetching funnel:', error);
    return NextResponse.json({ error: 'Failed to fetch funnel' }, { status: 500 });
  }
}

// PUT - Update funnel
export async function PUT(request: NextRequest, { params }: RouteParams) {
  const session = await auth();
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { funnelId } = await params;

  try {
    const data = await request.json();

    // Check if funnel exists
    const existingFunnel = await prisma.productFunnel.findUnique({
      where: { id: funnelId }
    });

    if (!existingFunnel) {
      return NextResponse.json({ error: 'Funnel not found' }, { status: 404 });
    }

    // Check if slug is being changed and if new slug already exists
    if (data.slug && data.slug !== existingFunnel.slug) {
      const slugExists = await prisma.productFunnel.findUnique({
        where: { slug: data.slug }
      });
      if (slugExists) {
        return NextResponse.json({ error: 'Slug already exists' }, { status: 400 });
      }
    }

    // Update funnel
    const funnel = await prisma.productFunnel.update({
      where: { id: funnelId },
      data: {
        // Basic
        slug: data.slug,
        isActive: data.isActive,
        
        // Hero Section
        heroEnabled: data.heroEnabled,
        heroHeadline: data.heroHeadline,
        heroSubheadline: data.heroSubheadline,
        heroCtaText: data.heroCtaText,
        heroImages: data.heroImages,
        heroBgType: data.heroBgType,
        heroBgValue: data.heroBgValue,
        
        // Checkout Section
        checkoutEnabled: data.checkoutEnabled,
        checkoutHeadline: data.checkoutHeadline,
        checkoutSubheadline: data.checkoutSubheadline,
        promoCodesEnabled: data.promoCodesEnabled,
        
        // Details Section
        detailsEnabled: data.detailsEnabled,
        detailsHeadline: data.detailsHeadline,
        detailsContent: data.detailsContent,
        specifications: data.specifications,
        
        // Visuals Section
        visualsEnabled: data.visualsEnabled,
        visualsHeadline: data.visualsHeadline,
        visualsSubtitle: data.visualsSubtitle,
        visualItems: data.visualItems,
        visualsCtaText: data.visualsCtaText,
        visualsLayout: data.visualsLayout,
        visualsBgColor: data.visualsBgColor,
        
        // Benefits Section
        benefitsEnabled: data.benefitsEnabled,
        benefitsHeadline: data.benefitsHeadline,
        benefitsList: data.benefitsList,
        
        // Social Proof
        socialProofEnabled: data.socialProofEnabled,
        purchaseCount: data.purchaseCount,
        verifiedBuyers: data.verifiedBuyers,
        showStarRating: data.showStarRating,
        customBadges: data.customBadges,
        
        // Testimonials
        testimonialsEnabled: data.testimonialsEnabled,
        testimonialsHeadline: data.testimonialsHeadline,
        testimonials: data.testimonials,
        testimonialImages: data.testimonialImages,
        
        // FAQ
        faqEnabled: data.faqEnabled,
        faqHeadline: data.faqHeadline,
        faqItems: data.faqItems,
        
        // Final CTA
        finalCtaEnabled: data.finalCtaEnabled,
        finalCtaHeadline: data.finalCtaHeadline,
        finalCtaSubheadline: data.finalCtaSubheadline,
        finalCtaButtonText: data.finalCtaButtonText,
        
        // Section Order
        sectionOrder: data.sectionOrder,
        
        // Styling
        primaryColor: data.primaryColor,
        secondaryColor: data.secondaryColor,
        fontFamily: data.fontFamily,
        
        // SEO
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        ogImage: data.ogImage,
      },
      include: {
        product: true
      }
    });

    return NextResponse.json(funnel);
  } catch (error) {
    console.error('Error updating funnel:', error);
    return NextResponse.json({ error: 'Failed to update funnel' }, { status: 500 });
  }
}

// DELETE - Delete funnel
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const session = await auth();
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { funnelId } = await params;

  try {
    // Check if funnel exists
    const existingFunnel = await prisma.productFunnel.findUnique({
      where: { id: funnelId }
    });

    if (!existingFunnel) {
      return NextResponse.json({ error: 'Funnel not found' }, { status: 404 });
    }

    // Delete funnel
    await prisma.productFunnel.delete({
      where: { id: funnelId }
    });

    return NextResponse.json({ success: true, message: 'Funnel deleted successfully' });
  } catch (error) {
    console.error('Error deleting funnel:', error);
    return NextResponse.json({ error: 'Failed to delete funnel' }, { status: 500 });
  }
}
