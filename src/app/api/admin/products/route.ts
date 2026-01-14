import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { auth } from '@/lib/auth';
import { productSchema } from '@/lib/validation';

// GET - List all products for admin
export async function GET() {
  try {
    // Check admin authentication
    const session = await auth();
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const products = await prisma.product.findMany({
      orderBy: { displayOrder: 'asc' },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST - Create a new product
export async function POST(request: NextRequest) {
  try {
    // Check admin authentication
    const session = await auth();
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();

    // Validate input
    const validationResult = productSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validationResult.error.issues },
        { status: 400 }
      );
    }

    // Check for slug uniqueness
    const existingProduct = await prisma.product.findUnique({
      where: { slug: body.slug },
    });

    if (existingProduct) {
      return NextResponse.json(
        { error: 'A product with this slug already exists' },
        { status: 400 }
      );
    }

    // Create product
    const product = await prisma.product.create({
      data: {
        slug: body.slug,
        nameAr: body.nameAr,
        nameEn: body.nameEn || null,
        shortDescAr: body.shortDescAr,
        longDescAr: body.longDescAr,
        taglineAr: body.taglineAr || null,
        benefitsListAr: body.benefitsListAr || [],
        whoItsForAr: body.whoItsForAr || null,
        priceAmount: body.priceAmount,
        priceCurrency: body.priceCurrency || 'EGP',
        compareAtPrice: body.compareAtPrice || null,
        pdfFilePath: body.pdfFilePath,
        fileSizeMb: body.fileSizeMb || null,
        pageCount: body.pageCount || null,
        coverImageUrl: body.coverImageUrl || null,
        previewImages: body.previewImages || [],
        averageRating: body.averageRating || null,
        reviewCount: body.reviewCount || 0,
        metaTitleAr: body.metaTitleAr || null,
        metaDescAr: body.metaDescAr || null,
        category: body.category || 'general',
        isActive: body.isActive ?? true,
        displayOrder: body.displayOrder || 0,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
