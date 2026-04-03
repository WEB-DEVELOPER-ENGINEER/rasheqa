import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { writeFile } from 'fs/promises';
import {
  validateImage,
  generateUniqueFilename,
  ensureTestimonialImagesDirectory,
  getTestimonialImagePath,
  getTestimonialImageUrl,
} from '@/lib/upload-utils';
import { randomUUID } from 'crypto';
import type { TestimonialImage } from '@/types/funnel';

interface RouteParams {
  params: Promise<{
    funnelId: string;
  }>;
}

// POST - Upload testimonial image
export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    // Check authentication
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { funnelId } = await params;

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

    // Get file from form data
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const alt = (formData.get('alt') as string) || '';

    if (!file) {
      return NextResponse.json(
        { error: 'لم يتم تحديد ملف' },
        { status: 400 }
      );
    }

    // Validate image format and size
    const validation = validateImage(file);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Generate unique filename
    const filename = generateUniqueFilename(file.name, file.type);

    // Ensure directory exists
    await ensureTestimonialImagesDirectory(funnelId);

    // Save file to disk
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const filepath = getTestimonialImagePath(funnelId, filename);

    try {
      await writeFile(filepath, buffer);
    } catch (error) {
      console.error('Error writing file:', error);
      return NextResponse.json(
        { error: 'حدث خطأ في حفظ الصورة، يرجى المحاولة مرة أخرى' },
        { status: 500 }
      );
    }

    // Get public URL
    const url = getTestimonialImageUrl(funnelId, filename);

    // Create testimonial image object
    const imageId = randomUUID();
    const newImage: TestimonialImage = {
      id: imageId,
      url,
      alt,
      order: 0, // Will be updated based on existing images
      uploadedAt: new Date().toISOString(),
    };

    // Get existing testimonial images
    const existingImages = ((funnel as any).testimonialImages as TestimonialImage[]) || [];

    // Set order to be last
    newImage.order = existingImages.length;

    // Add new image to array
    const updatedImages = [...existingImages, newImage];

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
        { error: 'حدث خطأ في حفظ البيانات' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      imageUrl: url,
      imageId,
      image: newImage,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ أثناء رفع الصورة' },
      { status: 500 }
    );
  }
}
