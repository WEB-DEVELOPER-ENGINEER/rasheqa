import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { auth } from '@/lib/auth';
import { productSchema } from '@/lib/validation';

interface RouteParams {
  params: Promise<{ productId: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { productId } = await params;

    // Try to find by ID first, then by slug
    let product = await prisma.product.findUnique({
      where: { id: productId, isActive: true },
      select: {
        id: true,
        nameAr: true,
        shortDescAr: true,
        priceAmount: true,
        compareAtPrice: true,
        coverImageUrl: true,
        slug: true,
      },
    });

    // If not found by ID, try by slug
    if (!product) {
      product = await prisma.product.findUnique({
        where: { slug: productId, isActive: true },
        select: {
          id: true,
          nameAr: true,
          shortDescAr: true,
          priceAmount: true,
          compareAtPrice: true,
          coverImageUrl: true,
          slug: true,
        },
      });
    }

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT - Update a product (Admin only)
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    // Check admin authentication
    const session = await auth();
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { productId } = await params;
    const body = await request.json();

    // Validate input
    const validationResult = productSchema.partial().safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validationResult.error.issues },
        { status: 400 }
      );
    }

    // Check if product exists
    const existingProduct = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!existingProduct) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    // Check for slug uniqueness if slug is being changed
    if (body.slug && body.slug !== existingProduct.slug) {
      const slugExists = await prisma.product.findUnique({
        where: { slug: body.slug },
      });
      if (slugExists) {
        return NextResponse.json(
          { error: 'Slug already exists' },
          { status: 400 }
        );
      }
    }

    // Update product
    const updatedProduct = await prisma.product.update({
      where: { id: productId },
      data: {
        ...(body.slug !== undefined && { slug: body.slug }),
        ...(body.nameAr !== undefined && { nameAr: body.nameAr }),
        ...(body.nameEn !== undefined && { nameEn: body.nameEn }),
        ...(body.shortDescAr !== undefined && { shortDescAr: body.shortDescAr }),
        ...(body.longDescAr !== undefined && { longDescAr: body.longDescAr }),
        ...(body.taglineAr !== undefined && { taglineAr: body.taglineAr }),
        ...(body.benefitsListAr !== undefined && { benefitsListAr: body.benefitsListAr }),
        ...(body.whoItsForAr !== undefined && { whoItsForAr: body.whoItsForAr }),
        ...(body.priceAmount !== undefined && { priceAmount: body.priceAmount }),
        ...(body.priceCurrency !== undefined && { priceCurrency: body.priceCurrency }),
        ...(body.compareAtPrice !== undefined && { compareAtPrice: body.compareAtPrice }),
        ...(body.pdfFilePath !== undefined && { pdfFilePath: body.pdfFilePath }),
        ...(body.fileSizeMb !== undefined && { fileSizeMb: body.fileSizeMb }),
        ...(body.pageCount !== undefined && { pageCount: body.pageCount }),
        ...(body.coverImageUrl !== undefined && { coverImageUrl: body.coverImageUrl }),
        ...(body.previewImages !== undefined && { previewImages: body.previewImages }),
        ...(body.averageRating !== undefined && { averageRating: body.averageRating }),
        ...(body.reviewCount !== undefined && { reviewCount: body.reviewCount }),
        ...(body.metaTitleAr !== undefined && { metaTitleAr: body.metaTitleAr }),
        ...(body.metaDescAr !== undefined && { metaDescAr: body.metaDescAr }),
        ...(body.category !== undefined && { category: body.category }),
        ...(body.isActive !== undefined && { isActive: body.isActive }),
        ...(body.displayOrder !== undefined && { displayOrder: body.displayOrder }),
      },
    });

    return NextResponse.json(updatedProduct);
  } catch (error) {
    console.error('Error updating product:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE - Delete a product (Admin only)
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    // Check admin authentication
    const session = await auth();
    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { productId } = await params;

    // Check if product exists
    const existingProduct = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!existingProduct) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    // Soft delete - just set isActive to false
    await prisma.product.update({
      where: { id: productId },
      data: { isActive: false },
    });

    return NextResponse.json({ success: true, message: 'Product deactivated' });
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
