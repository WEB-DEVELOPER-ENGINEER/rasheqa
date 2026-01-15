import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { auth } from '@/lib/auth';
import { z } from 'zod';

interface RouteParams {
  params: Promise<{ id: string }>;
}

// Validation schema for adding products
const addProductsSchema = z.object({
  productIds: z.array(z.string().uuid()),
});

// Validation schema for reordering products
const reorderProductsSchema = z.object({
  products: z.array(
    z.object({
      productId: z.string().uuid(),
      displayOrder: z.number().int(),
    })
  ),
});

// GET - Get all products in a section
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const section = await prisma.section.findUnique({
      where: { id },
      include: {
        products: {
          include: { product: true },
          orderBy: { displayOrder: 'asc' },
        },
      },
    });

    if (!section) {
      return NextResponse.json({ error: 'Section not found' }, { status: 404 });
    }

    return NextResponse.json(section.products);
  } catch (error) {
    console.error('Error fetching section products:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST - Add products to a section
export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();

    const validationResult = addProductsSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validationResult.error.issues },
        { status: 400 }
      );
    }

    // Check if section exists
    const section = await prisma.section.findUnique({
      where: { id },
    });

    if (!section) {
      return NextResponse.json({ error: 'Section not found' }, { status: 404 });
    }

    // Get current max display order
    const maxOrder = await prisma.sectionProduct.aggregate({
      where: { sectionId: id },
      _max: { displayOrder: true },
    });

    let currentOrder = (maxOrder._max.displayOrder ?? -1) + 1;

    // Add products (skip if already exists)
    const results = await prisma.$transaction(
      body.productIds.map((productId: string) => {
        const order = currentOrder++;
        return prisma.sectionProduct.upsert({
          where: {
            sectionId_productId: {
              sectionId: id,
              productId,
            },
          },
          create: {
            sectionId: id,
            productId,
            displayOrder: order,
          },
          update: {},
        });
      })
    );

    return NextResponse.json(results, { status: 201 });
  } catch (error) {
    console.error('Error adding products to section:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PUT - Reorder products in a section
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();

    const validationResult = reorderProductsSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validationResult.error.issues },
        { status: 400 }
      );
    }

    // Update all product orders in a transaction
    await prisma.$transaction(
      body.products.map(({ productId, displayOrder }: { productId: string; displayOrder: number }) =>
        prisma.sectionProduct.updateMany({
          where: {
            sectionId: id,
            productId,
          },
          data: { displayOrder },
        })
      )
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error reordering section products:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE - Remove a product from a section
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');

    if (!productId) {
      return NextResponse.json({ error: 'productId is required' }, { status: 400 });
    }

    await prisma.sectionProduct.delete({
      where: {
        sectionId_productId: {
          sectionId: id,
          productId,
        },
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error removing product from section:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
