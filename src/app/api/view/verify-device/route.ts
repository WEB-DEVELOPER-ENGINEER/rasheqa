import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { hashDeviceFingerprint } from '@/lib/utils';

interface UploadedPdfFile {
  id: string;
  name: string;
  path: string;
  sizeMb: number;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { token, fingerprint } = body;

    if (!token || !fingerprint) {
      return NextResponse.json({ error: 'البيانات غير مكتملة', verified: false }, { status: 400 });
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
      return NextResponse.json({ error: 'الرابط غير صالح', verified: false }, { status: 404 });
    }

    // Check if link is active
    if (!link.isActive) {
      return NextResponse.json({ error: 'الرابط غير نشط', verified: false }, { status: 403 });
    }

    // Check if link is expired
    if (link.expiresAt && new Date(link.expiresAt) < new Date()) {
      return NextResponse.json({ error: 'انتهت صلاحية الرابط', verified: false }, { status: 403 });
    }

    const currentFingerprintHash = hashDeviceFingerprint(fingerprint);
    const ipAddress =
      request.headers.get('x-forwarded-for')?.split(',')[0] || request.headers.get('x-real-ip') || 'unknown';

    // Get PDF files - support both new multi-file and legacy single file
    const product = link.order.product;
    const pdfFiles = (product.pdfFiles as UploadedPdfFile[] | null) || [];
    const legacyPath = product.pdfFilePath;

    // Determine which files to serve
    let filesToServe: { id: string; name: string; path: string }[] = [];

    if (pdfFiles.length > 0) {
      // Use new multi-file system
      filesToServe = pdfFiles.map((f) => ({ id: f.id, name: f.name, path: f.path }));
    } else if (legacyPath) {
      // Fallback to legacy single file
      filesToServe = [{ id: 'legacy', name: product.nameAr, path: legacyPath }];
    }

    if (filesToServe.length === 0) {
      return NextResponse.json({ error: 'لا توجد ملفات متاحة', verified: false }, { status: 404 });
    }

    // Generate URLs for local PDF serving (includes fingerprint for verification)
    const generatePdfUrl = (fileId: string) => {
      const baseUrl = process.env.NEXT_PUBLIC_APP_URL || '';
      return `${baseUrl}/api/view/pdf/${token}?fileId=${fileId}&fp=${encodeURIComponent(fingerprint)}`;
    };

    // If device not yet bound, bind it now
    if (!link.deviceFingerprintHash) {
      await prisma.downloadLink.update({
        where: { id: link.id },
        data: {
          deviceFingerprintHash: currentFingerprintHash,
          deviceBoundAt: new Date(),
          ipAddressFirstAccess: ipAddress,
          ipAddressLastAccess: ipAddress,
          viewCount: { increment: 1 },
          lastAccessedAt: new Date(),
          firstAccessDeviceMeta: {
            userAgent: request.headers.get('user-agent'),
            fingerprint: fingerprint.substring(0, 100),
          },
        },
      });

      // Update order download status
      await prisma.order.update({
        where: { id: link.orderId },
        data: {
          downloaded: true,
          downloadCount: { increment: 1 },
          firstDownloadAt: new Date(),
          lastDownloadAt: new Date(),
        },
      });

      // Log analytics
      await prisma.analyticsEvent
        .create({
          data: {
            eventType: 'DEVICE_BOUND',
            eventProperties: {
              downloadLinkId: link.id,
              orderId: link.orderId,
              productId: link.order.product.id,
            },
          },
        })
        .catch(console.error);

      // Generate URLs for all PDF files
      const filesWithUrls = filesToServe.map((file) => ({
        name: file.name,
        url: generatePdfUrl(file.id),
      }));

      return NextResponse.json({
        verified: true,
        pdfUrl: filesWithUrls[0]?.url,
        pdfFiles: filesWithUrls,
        message: 'تم ربط الجهاز بنجاح',
      });
    }

    // Check if current device matches bound device
    if (link.deviceFingerprintHash !== currentFingerprintHash) {
      // Log violation
      await prisma.accessViolation.create({
        data: {
          downloadLinkId: link.id,
          attemptedDeviceFingerprint: currentFingerprintHash,
          ipAddress,
          userAgent: request.headers.get('user-agent') || 'unknown',
          violationType: 'DEVICE_MISMATCH',
        },
      });

      // Log analytics
      await prisma.analyticsEvent
        .create({
          data: {
            eventType: 'ACCESS_VIOLATION',
            eventProperties: {
              downloadLinkId: link.id,
              orderId: link.orderId,
              violationType: 'DEVICE_MISMATCH',
            },
          },
        })
        .catch(console.error);

      return NextResponse.json({
        verified: false,
        message: 'هذا الرابط مخصص لجهاز آخر. إذا كنت تحتاج الوصول من جهاز مختلف، تواصل مع الدعم.',
      });
    }

    // Device matches, update access info and return PDF URLs
    await prisma.downloadLink.update({
      where: { id: link.id },
      data: {
        viewCount: { increment: 1 },
        lastAccessedAt: new Date(),
        ipAddressLastAccess: ipAddress,
      },
    });

    await prisma.order.update({
      where: { id: link.orderId },
      data: {
        downloadCount: { increment: 1 },
        lastDownloadAt: new Date(),
      },
    });

    // Generate URLs for all PDF files
    const filesWithUrls = filesToServe.map((file) => ({
      name: file.name,
      url: generatePdfUrl(file.id),
    }));

    return NextResponse.json({
      verified: true,
      pdfUrl: filesWithUrls[0]?.url,
      pdfFiles: filesWithUrls,
    });
  } catch (error) {
    console.error('Device verification error:', error);
    return NextResponse.json({ error: 'حدث خطأ في التحقق', verified: false }, { status: 500 });
  }
}
