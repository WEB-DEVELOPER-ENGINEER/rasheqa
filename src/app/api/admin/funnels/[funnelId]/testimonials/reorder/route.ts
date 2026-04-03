import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import type { TestimonialImage } from '@/types/funnel';

interface RouteParams {
  params: Promise<{
    funnelId: string;
  }>;
}

interface ReorderRequest {
  imageIds: string[];
}

// PATCH - Reorder testimonial images
export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    // Check authentication
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { funnelId } = await params;

    // Parse request body
    let body: ReorderRequest;
    try {
      body = await request.json();
    } catch (error) {
      return NextResponse.json(
        { error: 'بيانات غير صالحة' },
        { status: 400 }
      );
    }

    const { imageIds } = body;

    // Validate imageIds array
    if (!Array.isArray(imageIds)) {
      return NextResponse.json(
        { error: 'يجب أن يكون imageIds مصفوفة' },
        { status: 400 }
      );
    }

    if (imageIds.length === 0) {
      return NextResponse.json(
        { error: 'مصفوفة imageIds فارغة' },
        { status: 400 }
      );
    }

    // Verify funnel exists
    const funnel = await prisma.productFunnel.findUnique({
      where: { id: funnelId },
    });

    if (!funnel) {
      return NextResponse.json(
        { error: 'الصفحة المخصصة غير موجودة' },
        { status: 404 }
      );
    }

    // Get existing testimonial images
    const existingImages = ((funnel as any).testimonialImages as TestimonialImage[]) || [];

    if (existingImages.length === 0) {
      return NextResponse.json(
        { error: 'لا توجد صور شهادات لإعادة ترتيبها' },
        { status: 400 }
      );
    }

    // Validate that all imageIds exist in the current images
    const existingImageIds = new Set(existingImages.map((img) => img.id));
    const invalidIds = imageIds.filter((id) => !existingImageIds.has(id));

    if (invalidIds.length > 0) {
      return NextResponse.json(
        { error: `معرفات الصور غير موجودة: ${invalidIds.join(', ')}` },
        { status: 400 }
      );
    }

    // Validate that all existing images are included in the new order
    if (imageIds.length !== existingImages.length) {
      return NextResponse.json(
        { error: 'يجب تضمين جميع الصور في الترتيب الجديد' },
        { status: 400 }
      );
    }

    // Create a map of existing images for quick lookup
    const imageMap = new Map<string, TestimonialImage>();
    existingImages.forEach((img) => {
      imageMap.set(img.id, img);
    });

    // Create reordered images array with updated order field
    const reorderedImages: TestimonialImage[] = imageIds.map((id, index) => {
      const image = imageMap.get(id)!;
      return {
        ...image,
        order: index,
      };
    });

    // Update database
    try {
      await prisma.productFunnel.update({
        where: { id: funnelId },
        data: {
          testimonialImages: reorderedImages,
        } as any,
      });
    } catch (error) {
      console.error('Error updating database:', error);
      return NextResponse.json(
        { error: 'حدث خطأ في حفظ الترتيب الجديد' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'تم تحديث ترتيب الصور بنجاح',
      images: reorderedImages,
    });
  } catch (error) {
    console.error('Reorder error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء إعادة ترتيب الصور' },
      { status: 500 }
    );
  }
}
