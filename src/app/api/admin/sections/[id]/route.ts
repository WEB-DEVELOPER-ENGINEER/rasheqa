import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { auth } from '@/lib/auth';
import { z } from 'zod';

interface RouteParams {
  params: Promise<{ id: string }>;
}

// Validation schema for section updates
const updateSectionSchema = z.object({
  slug: z.string().min(1).regex(/^[a-z0-9-]+$/).optional(),
  nameAr: z.string().min(1).optional(),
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

// GET - Get a single section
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
        _count: { select: { products: true } },
        products: {
          include: { product: true },
          orderBy: { displayOrder: 'asc' },
        },
      },
    });

    if (!section) {
      return NextResponse.json({ error: 'Section not found' }, { status: 404 });
    }

    return NextResponse.json(section);
  } catch (error) {
    console.error('Error fetching section:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PUT - Update a section
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();

    const validationResult = updateSectionSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: validationResult.error.issues },
        { status: 400 }
      );
    }

    // Check if section exists
    const existingSection = await prisma.section.findUnique({
      where: { id },
    });

    if (!existingSection) {
      return NextResponse.json({ error: 'Section not found' }, { status: 404 });
    }

    // Check slug uniqueness if slug is being changed
    if (body.slug && body.slug !== existingSection.slug) {
      const slugExists = await prisma.section.findUnique({
        where: { slug: body.slug },
      });
      if (slugExists) {
        return NextResponse.json(
          { error: 'A section with this slug already exists' },
          { status: 400 }
        );
      }
    }

    const section = await prisma.section.update({
      where: { id },
      data: {
        ...(body.slug && { slug: body.slug }),
        ...(body.nameAr && { nameAr: body.nameAr }),
        ...(body.nameEn !== undefined && { nameEn: body.nameEn }),
        ...(body.descriptionAr !== undefined && { descriptionAr: body.descriptionAr }),
        ...(body.descriptionEn !== undefined && { descriptionEn: body.descriptionEn }),
        ...(body.iconName !== undefined && { iconName: body.iconName }),
        ...(body.iconColor !== undefined && { iconColor: body.iconColor }),
        ...(body.gradientFrom !== undefined && { gradientFrom: body.gradientFrom }),
        ...(body.gradientTo !== undefined && { gradientTo: body.gradientTo }),
        ...(body.bgColor !== undefined && { bgColor: body.bgColor }),
        ...(body.coverImageUrl !== undefined && { coverImageUrl: body.coverImageUrl }),
        ...(body.badgeText !== undefined && { badgeText: body.badgeText }),
        ...(body.badgeColor !== undefined && { badgeColor: body.badgeColor }),
        ...(body.metaTitleAr !== undefined && { metaTitleAr: body.metaTitleAr }),
        ...(body.metaDescAr !== undefined && { metaDescAr: body.metaDescAr }),
        ...(body.ogImage !== undefined && { ogImage: body.ogImage }),
        ...(body.showOnHomepage !== undefined && { showOnHomepage: body.showOnHomepage }),
        ...(body.showProductCount !== undefined && { showProductCount: body.showProductCount }),
        ...(body.featuresListAr !== undefined && { featuresListAr: body.featuresListAr }),
        ...(body.isActive !== undefined && { isActive: body.isActive }),
        ...(body.displayOrder !== undefined && { displayOrder: body.displayOrder }),
      },
      include: {
        _count: { select: { products: true } },
      },
    });

    return NextResponse.json(section);
  } catch (error) {
    console.error('Error updating section:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE - Delete a section
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    // Check if section exists
    const existingSection = await prisma.section.findUnique({
      where: { id },
    });

    if (!existingSection) {
      return NextResponse.json({ error: 'Section not found' }, { status: 404 });
    }

    // Delete section (cascade will handle SectionProduct relations)
    await prisma.section.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting section:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
