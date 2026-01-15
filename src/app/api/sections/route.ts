import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// Define the type for section products with included product
interface SectionProductWithProduct {
  id: string;
  sectionId: string;
  productId: string;
  displayOrder: number;
  createdAt: Date;
  product: {
    id: string;
    slug: string;
    nameAr: string;
    shortDescAr: string;
    priceAmount: number;
    compareAtPrice: number | null;
    coverImageUrl: string | null;
    averageRating: number | null;
    reviewCount: number;
    category: string;
    isActive: boolean;
  };
}

// GET - Get all active sections with products (public)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const homepageOnly = searchParams.get('homepage') === 'true';
    const includeProducts = searchParams.get('products') !== 'false';

    const sections = await prisma.section.findMany({
      where: {
        isActive: true,
        ...(homepageOnly && { showOnHomepage: true }),
      },
      orderBy: { displayOrder: 'asc' },
      include: {
        _count: { select: { products: true } },
        products: includeProducts ? {
          include: {
            product: {
              select: {
                id: true,
                slug: true,
                nameAr: true,
                shortDescAr: true,
                priceAmount: true,
                compareAtPrice: true,
                coverImageUrl: true,
                averageRating: true,
                reviewCount: true,
                category: true,
                isActive: true,
              },
            },
          },
          orderBy: { displayOrder: 'asc' },
        } : false,
      },
    });

    // Filter out inactive products and transform data
    const transformedSections = sections.map((section) => ({
      ...section,
      products: includeProducts && section.products
        ? (section.products as SectionProductWithProduct[])
            .filter((sp) => sp.product.isActive)
            .map((sp) => sp.product)
        : undefined,
      productsCount: section._count.products,
    }));

    return NextResponse.json(transformedSections);
  } catch (error) {
    console.error('Error fetching sections:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
