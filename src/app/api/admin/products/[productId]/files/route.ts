import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { Prisma } from '@prisma/client';
import { auth } from '@/lib/auth';
import { uploadPdfLocal, deletePdfLocal, UploadedPdfFile } from '@/lib/local-storage';

interface RouteParams {
  params: Promise<{ productId: string }>;
}

// POST - Upload PDF file(s) to a product
export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { productId } = await params;

    // Check if product exists
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return NextResponse.json({ error: 'المنتج غير موجود' }, { status: 404 });
    }

    const formData = await request.formData();
    const files = formData.getAll('files') as File[];

    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'لم يتم تحديد ملفات' }, { status: 400 });
    }

    // Validate files
    const maxSize = 50 * 1024 * 1024; // 50MB per file
    const uploadedFiles: UploadedPdfFile[] = [];
    const errors: string[] = [];

    for (const file of files) {
      // Validate file type
      if (file.type !== 'application/pdf') {
        errors.push(`${file.name}: نوع الملف غير مدعوم. يجب أن يكون PDF`);
        continue;
      }

      // Validate file size
      if (file.size > maxSize) {
        errors.push(`${file.name}: حجم الملف كبير جداً. الحد الأقصى 50 ميجابايت`);
        continue;
      }

      try {
        const buffer = Buffer.from(await file.arrayBuffer());
        const uploadedFile = await uploadPdfLocal(buffer, file.name);
        uploadedFiles.push(uploadedFile);
      } catch (err) {
        console.error(`Error uploading ${file.name}:`, err);
        errors.push(`${file.name}: فشل في رفع الملف`);
      }
    }

    if (uploadedFiles.length === 0) {
      return NextResponse.json(
        {
          error: 'فشل في رفع جميع الملفات',
          details: errors,
        },
        { status: 400 }
      );
    }

    // Get existing files
    const existingFiles = (product.pdfFiles as UploadedPdfFile[] | null) || [];
    const allFiles = [...existingFiles, ...uploadedFiles];

    // Update product with new files
    // Also update pdfFilePath with the first file for backward compatibility
    const updatedProduct = await prisma.product.update({
      where: { id: productId },
      data: {
        pdfFiles: allFiles as unknown as Prisma.InputJsonValue,
        pdfFilePath: allFiles[0]?.path || product.pdfFilePath,
        fileSizeMb: allFiles.reduce((sum, f) => sum + f.sizeMb, 0),
      },
    });

    return NextResponse.json({
      success: true,
      uploadedFiles,
      allFiles: updatedProduct.pdfFiles,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'حدث خطأ أثناء رفع الملفات' }, { status: 500 });
  }
}

// DELETE - Remove a PDF file from a product
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { productId } = await params;
    const { searchParams } = new URL(request.url);
    const fileId = searchParams.get('fileId');

    if (!fileId) {
      return NextResponse.json({ error: 'معرف الملف مطلوب' }, { status: 400 });
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return NextResponse.json({ error: 'المنتج غير موجود' }, { status: 404 });
    }

    const existingFiles = (product.pdfFiles as UploadedPdfFile[] | null) || [];
    const fileToDelete = existingFiles.find((f) => f.id === fileId);

    if (!fileToDelete) {
      return NextResponse.json({ error: 'الملف غير موجود' }, { status: 404 });
    }

    // Delete from local storage
    try {
      await deletePdfLocal(fileToDelete.path);
    } catch (err) {
      console.error('Error deleting file:', err);
      // Continue anyway to remove from database
    }

    // Remove from product
    const remainingFiles = existingFiles.filter((f) => f.id !== fileId);

    await prisma.product.update({
      where: { id: productId },
      data: {
        pdfFiles:
          remainingFiles.length > 0 ? (remainingFiles as unknown as Prisma.InputJsonValue) : Prisma.JsonNull,
        pdfFilePath: remainingFiles[0]?.path || '',
        fileSizeMb: remainingFiles.reduce((sum, f) => sum + f.sizeMb, 0) || null,
      },
    });

    return NextResponse.json({
      success: true,
      remainingFiles,
    });
  } catch (error) {
    console.error('Delete error:', error);
    return NextResponse.json({ error: 'حدث خطأ أثناء حذف الملف' }, { status: 500 });
  }
}
