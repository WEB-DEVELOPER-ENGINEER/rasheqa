import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { hashDeviceFingerprint } from '@/lib/utils';
import { getPdfPath, pdfExists } from '@/lib/local-storage';
import { readFile } from 'fs/promises';

interface RouteParams {
  params: Promise<{ token: string }>;
}

// GET - Serve PDF file securely
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { token } = await params;
    const { searchParams } = new URL(request.url);
    const fileId = searchParams.get('fileId');
    const fingerprint = searchParams.get('fp');

    if (!token || !fingerprint) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get download link
    const link = await prisma.downloadLink.findUnique({
      where: { secureToken: token },
      include: {
        order: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!link) {
      return NextResponse.json({ error: 'Invalid link' }, { status: 404 });
    }

    // Check if link is active
    if (!link.isActive) {
      return NextResponse.json({ error: 'Link inactive' }, { status: 403 });
    }

    // Check if link is expired
    if (link.expiresAt && new Date(link.expiresAt) < new Date()) {
      return NextResponse.json({ error: 'Link expired' }, { status: 403 });
    }

    // Verify device fingerprint
    const currentFingerprintHash = hashDeviceFingerprint(fingerprint);
    if (link.deviceFingerprintHash && link.deviceFingerprintHash !== currentFingerprintHash) {
      return NextResponse.json({ error: 'Device mismatch' }, { status: 403 });
    }

    // Get the PDF file
    const product = link.order.product;
    interface PdfFile {
      id: string;
      name: string;
      path: string;
      sizeMb: number;
    }
    const pdfFiles = (product.pdfFiles as PdfFile[] | null) || [];

    let filePath: string;
    let fileName: string;

    if (fileId && pdfFiles.length > 0) {
      // Find specific file
      const file = pdfFiles.find((f) => f.id === fileId);
      if (!file) {
        return NextResponse.json({ error: 'File not found' }, { status: 404 });
      }
      filePath = file.path;
      fileName = file.name;
    } else if (pdfFiles.length > 0) {
      // Use first file
      filePath = pdfFiles[0].path;
      fileName = pdfFiles[0].name;
    } else if (product.pdfFilePath) {
      // Legacy single file
      filePath = product.pdfFilePath;
      fileName = product.nameAr + '.pdf';
    } else {
      return NextResponse.json({ error: 'No files available' }, { status: 404 });
    }

    // Check if file exists
    if (!pdfExists(filePath)) {
      return NextResponse.json({ error: 'File not found on server' }, { status: 404 });
    }

    // Read and serve the file
    const fullPath = getPdfPath(filePath);
    const fileBuffer = await readFile(fullPath);

    // Return PDF with headers that prevent download
    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="${encodeURIComponent(fileName)}"`,
        'Cache-Control': 'private, no-cache, no-store, must-revalidate',
        'X-Content-Type-Options': 'nosniff',
        // Prevent embedding in other sites
        'X-Frame-Options': 'SAMEORIGIN',
        'Content-Security-Policy': "frame-ancestors 'self'",
      },
    });
  } catch (error) {
    console.error('Error serving PDF:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
