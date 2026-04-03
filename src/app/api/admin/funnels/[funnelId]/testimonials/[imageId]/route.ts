import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { deleteTestimonialImage } from '@/lib/upload-utils';
import type { TestimonialImage } from '@/types/funnel';

interface RouteParams {
  params: Promise<{
    funnelId: string;
    imageId: string;
  }>;
}

// DELETE - Delete testimonial image
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    // Check authentication
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { funnelId, imageId } = await params;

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

    // Find the image to delete
    const imageToDelete = existingImages.find((img) => img.id === imageId);

    if (!imageToDelete) {
      return NextResponse.json(
        { error: 'الصورة غير موجودة' },
        { status: 404 }
      );
    }

    // Remove image from array
    const updatedImages = existingImages.filter((img) => img.id !== imageId);

    // Update database
    try {
      await prisma.productFunnel.update({
        where: { id: funnelId },
        data: {
          testimonialImages: updatedImages,
        } as any,
      });
    } catch (error) {
      console.error('Error updating database:', error);
      return NextResponse.json(
        { error: 'حدث خطأ في حذف الصورة من قاعدة البيانات' },
        { status: 500 }
      );
    }

    // Extract filename from URL
    // URL format: /images/funnels/testimonials/[funnelId]/[filename]
    const urlParts = imageToDelete.url.split('/');
    const filename = urlParts[urlParts.length - 1];

    // Delete physical file from storage
    // This is done after database update to ensure database is source of truth
    // Errors are logged but don't fail the request
    await deleteTestimonialImage(funnelId, filename);

    return NextResponse.json({
      success: true,
      message: 'تم حذف الصورة بنجاح',
    });
  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء حذف الصورة' },
      { status: 500 }
    );
  }
}
