import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { auth } from '@/lib/auth';
import { z } from 'zod';

// Validation schema for sections
const sectionSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/),
  nameAr: z.string().min(1),
  nameEn: z.string().optional().nullable(),
  descriptionAr: z.string().optional().nullable(),
  descriptionEn: z.string().optional().nullable(),
  iconName: z.string().optional().nullable(),
  iconColor: z.string().optional().nullable(),
  gradientFrom: z.string().optional().nullable(),
  gradientTo: z.string().optional().nullable(),
  bgColor: z.string().optional().nullable(),
  coverImageUrl: z.string().url().optional().nullable(),
  badgeText: z.string().optional().nullable(),
  badgeColor: z.string().optional().nullable(),
  metaTitleAr: z.string().optional().nullable(),
  metaDescAr: z.string().optional().nullable(),
  ogImage: z.string().url().optional().nullable(),
  showOnHomepage: z.boolean().optional(),
  showProductCount: z.boolean().optional(),
  featuresListAr: z.array(z.string()).optional().nullable(),
  isActive: z.boolean().optional(),
  displayOrder: z.number().int().optional(),
});

// GET - List all sections for admin
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const includeProducts = searchParams.get('includeProducts') === 'true';

    const sections = await prisma.section.findMany({
      orderBy: { displayOrder: 'asc' },
      include: {
        _count: { select: { products: true } },
        ...(includeProducts && {
          products: {
            include: { product: true },
            orderBy: { displayOrder: 'asc' },
          },
        }),
      },
    });

    return NextResponse.json(sections);
  } catch (error) {
    console.error('Error fetching sections:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST - Create a new section
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const validationResult = sectionSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validationResult.error.issues },
        { status: 400 }
      );
    }

    // Check for slug uniqueness
    const existingSection = await prisma.section.findUnique({
      where: { slug: body.slug },
    });

    if (existingSection) {
      return NextResponse.json(
        { error: 'A section with this slug already exists' },
        { status: 400 }
      );
    }

    // Get the max display order
    const maxOrder = await prisma.section.aggregate({
      _max: { displayOrder: true },
    });

    const section = await prisma.section.create({
      data: {
        slug: body.slug,
        nameAr: body.nameAr,
        nameEn: body.nameEn || null,
        descriptionAr: body.descriptionAr || null,
        descriptionEn: body.descriptionEn || null,
        iconName: body.iconName || null,
        iconColor: body.iconColor || null,
        gradientFrom: body.gradientFrom || null,
        gradientTo: body.gradientTo || null,
        bgColor: body.bgColor || null,
        coverImageUrl: body.coverImageUrl || null,
        badgeText: body.badgeText || null,
        badgeColor: body.badgeColor || null,
        metaTitleAr: body.metaTitleAr || null,
        metaDescAr: body.metaDescAr || null,
        ogImage: body.ogImage || null,
        showOnHomepage: body.showOnHomepage ?? true,
        showProductCount: body.showProductCount ?? true,
        featuresListAr: body.featuresListAr || null,
        isActive: body.isActive ?? true,
        displayOrder: body.displayOrder ?? (maxOrder._max.displayOrder ?? 0) + 1,
      },
      include: {
        _count: { select: { products: true } },
      },
    });

    return NextResponse.json(section, { status: 201 });
  } catch (error) {
    console.error('Error creating section:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PATCH - Reorder sections
export async function PATCH(request: NextRequest) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { sections: sectionOrders } = body as { sections: { id: string; displayOrder: number }[] };

    if (!Array.isArray(sectionOrders)) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    // Update all sections in a transaction
    await prisma.$transaction(
      sectionOrders.map(({ id, displayOrder }) =>
        prisma.section.update({
          where: { id },
          data: { displayOrder },
        })
      )
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error reordering sections:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
