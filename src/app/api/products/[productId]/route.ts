import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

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
