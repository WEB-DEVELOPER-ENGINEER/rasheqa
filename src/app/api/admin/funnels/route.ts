import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { auth } from '@/lib/auth';

// GET - List all funnels
export async function GET() {
  const session = await auth();
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const funnels = await prisma.productFunnel.findMany({
      include: {
        product: {
          select: {
            id: true,
            nameAr: true,
            slug: true,
            coverImageUrl: true,
            priceInCents: true,
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json(funnels);
  } catch (error) {
    console.error('Error fetching funnels:', error);
    return NextResponse.json({ error: 'Failed to fetch funnels' }, { status: 500 });
  }
}

// POST - Create a new funnel
export async function POST(request: NextRequest) {
  const session = await auth();
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const data = await request.json();
    
    // Validate required fields
    if (!data.productId) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }

    // Check if product exists
    const product = await prisma.product.findUnique({
      where: { id: data.productId }
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    // Check if funnel already exists for this product
    const existingFunnel = await prisma.productFunnel.findUnique({
      where: { productId: data.productId }
    });

    if (existingFunnel) {
      return NextResponse.json({ error: 'Funnel already exists for this product' }, { status: 400 });
    }

    // Generate slug from product slug
    const slug = data.slug || `${product.slug}-funnel`;

    // Create funnel with defaults
    const funnel = await prisma.productFunnel.create({
      data: {
        productId: data.productId,
        slug,
        isActive: data.isActive ?? true,
        
        // Hero Section
        heroEnabled: data.heroEnabled ?? true,
        heroHeadline: data.heroHeadline || product.nameAr,
        heroSubheadline: data.heroSubheadline || product.shortDescAr,
        heroCtaText: data.heroCtaText || 'اطلب الآن',
        heroImages: data.heroImages || null,
        heroBgType: data.heroBgType || 'gradient',
        heroBgValue: data.heroBgValue || null,
        
        // Checkout Section
        checkoutEnabled: data.checkoutEnabled ?? true,
        checkoutHeadline: data.checkoutHeadline || 'أكمل طلبك الآن',
        checkoutSubheadline: data.checkoutSubheadline || 'ادفع بأمان واحصل على المنتج فوراً',
        promoCodesEnabled: data.promoCodesEnabled ?? true,
        
        // Details Section
        detailsEnabled: data.detailsEnabled ?? true,
        detailsHeadline: data.detailsHeadline || `ماذا يتضمن ${product.nameAr}؟`,
        detailsContent: data.detailsContent || product.longDescAr,
        specifications: data.specifications || null,
        
        // Visuals Section
        visualsEnabled: data.visualsEnabled ?? false,
        visualsHeadline: data.visualsHeadline || 'شاهد ما بداخل الكتاب',
        visualItems: data.visualItems || null,
        
        // Benefits Section
        benefitsEnabled: data.benefitsEnabled ?? true,
        benefitsHeadline: data.benefitsHeadline || 'لماذا ستحب هذا المنتج؟',
        benefitsList: data.benefitsList || null,
        
        // Social Proof
        socialProofEnabled: data.socialProofEnabled ?? true,
        purchaseCount: data.purchaseCount ?? 0,
        verifiedBuyers: data.verifiedBuyers ?? 0,
        showStarRating: data.showStarRating ?? true,
        customBadges: data.customBadges || null,
        
        // Testimonials
        testimonialsEnabled: data.testimonialsEnabled ?? true,
        testimonialsHeadline: data.testimonialsHeadline || 'ماذا قال عملاؤنا؟',
        testimonials: data.testimonials || null,
        
        // FAQ
        faqEnabled: data.faqEnabled ?? true,
        faqHeadline: data.faqHeadline || 'الأسئلة الشائعة',
        faqItems: data.faqItems || null,
        
        // Final CTA
        finalCtaEnabled: data.finalCtaEnabled ?? true,
        finalCtaHeadline: data.finalCtaHeadline || 'جاهز للبدء؟',
        finalCtaSubheadline: data.finalCtaSubheadline || 'احصل على منتجك الآن',
        finalCtaButtonText: data.finalCtaButtonText || 'اطلب الآن',
        
        // Styling
        primaryColor: data.primaryColor || '#7DD6A5',
        secondaryColor: data.secondaryColor || '#286CAF',
        fontFamily: data.fontFamily || 'Cairo',
        
        // SEO
        metaTitle: data.metaTitle || product.nameAr,
        metaDescription: data.metaDescription || product.shortDescAr,
        ogImage: data.ogImage || product.coverImageUrl,
      },
      include: {
        product: true
      }
    });

    return NextResponse.json(funnel, { status: 201 });
  } catch (error) {
    console.error('Error creating funnel:', error);
    return NextResponse.json({ error: 'Failed to create funnel' }, { status: 500 });
  }
}
