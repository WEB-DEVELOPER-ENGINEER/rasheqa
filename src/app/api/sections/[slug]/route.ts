import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

interface RouteParams {
  params: Promise<{ slug: string }>;
}

// GET - Get a single section by slug with its products (public)
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { slug } = await params;
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '12', 10);
    const skip = (page - 1) * limit;

    const section = await prisma.section.findUnique({
      where: { slug, isActive: true },
      include: {
        _count: { select: { products: true } },
        products: {
          include: {
            product: {
              select: {
                id: true,
                slug: true,
                nameAr: true,
                nameEn: true,
                shortDescAr: true,
                longDescAr: true,
                taglineAr: true,
                benefitsListAr: true,
                whoItsForAr: true,
                priceAmount: true,
                priceCurrency: true,
                compareAtPrice: true,
                coverImageUrl: true,
                previewImages: true,
                averageRating: true,
                reviewCount: true,
                category: true,
                pageCount: true,
                fileSizeMb: true,
                isActive: true,
              },
            },
          },
          orderBy: { displayOrder: 'asc' },
          skip,
          take: limit,
        },
      },
    });

    if (!section) {
      return NextResponse.json({ error: 'Section not found' }, { status: 404 });
    }

    // Get total count for pagination
    const totalProducts = await prisma.sectionProduct.count({
      where: {
        sectionId: section.id,
        product: { isActive: true },
      },
    });

    // Filter out inactive products and transform data
    const products = section.products
      .filter((sp) => sp.product.isActive)
      .map((sp) => sp.product);

    return NextResponse.json({
      section: {
        id: section.id,
        slug: section.slug,
        nameAr: section.nameAr,
        nameEn: section.nameEn,
        descriptionAr: section.descriptionAr,
        descriptionEn: section.descriptionEn,
        iconName: section.iconName,
        iconColor: section.iconColor,
        gradientFrom: section.gradientFrom,
        gradientTo: section.gradientTo,
        bgColor: section.bgColor,
        coverImageUrl: section.coverImageUrl,
        badgeText: section.badgeText,
        badgeColor: section.badgeColor,
        metaTitleAr: section.metaTitleAr,
        metaDescAr: section.metaDescAr,
        ogImage: section.ogImage,
        featuresListAr: section.featuresListAr,
        showProductCount: section.showProductCount,
      },
      products,
      pagination: {
        page,
        limit,
        total: totalProducts,
        totalPages: Math.ceil(totalProducts / limit),
        hasMore: skip + products.length < totalProducts,
      },
    });
  } catch (error) {
    console.error('Error fetching section:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
