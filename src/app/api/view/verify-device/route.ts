import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { hashDeviceFingerprint } from '@/lib/utils';
import { getPresignedPdfUrl } from '@/lib/s3';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { token, fingerprint } = body;

    if (!token || !fingerprint) {
      return NextResponse.json(
        { error: 'البيانات غير مكتملة', verified: false },
        { status: 400 }
      );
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
      return NextResponse.json(
        { error: 'الرابط غير صالح', verified: false },
        { status: 404 }
      );
    }

    // Check if link is active
    if (!link.isActive) {
      return NextResponse.json(
        { error: 'الرابط غير نشط', verified: false },
        { status: 403 }
      );
    }

    // Check if link is expired
    if (link.expiresAt && new Date(link.expiresAt) < new Date()) {
      return NextResponse.json(
        { error: 'انتهت صلاحية الرابط', verified: false },
        { status: 403 }
      );
    }

    const currentFingerprintHash = hashDeviceFingerprint(fingerprint);
    const ipAddress = request.headers.get('x-forwarded-for')?.split(',')[0] || 
                      request.headers.get('x-real-ip') ||
                      'unknown';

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
            fingerprint: fingerprint.substring(0, 100), // Truncate for storage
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
      await prisma.analyticsEvent.create({
        data: {
          eventType: 'DEVICE_BOUND',
          eventProperties: {
            downloadLinkId: link.id,
            orderId: link.orderId,
            productId: link.order.product.id,
          },
        },
      }).catch(console.error);

      // Generate presigned URL for PDF
      const pdfUrl = await getPresignedPdfUrl(link.order.product.pdfFilePath, 3600); // 1 hour expiry

      return NextResponse.json({
        verified: true,
        pdfUrl,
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
      await prisma.analyticsEvent.create({
        data: {
          eventType: 'ACCESS_VIOLATION',
          eventProperties: {
            downloadLinkId: link.id,
            orderId: link.orderId,
            violationType: 'DEVICE_MISMATCH',
          },
        },
      }).catch(console.error);

      return NextResponse.json({
        verified: false,
        message: 'هذا الرابط مخصص لجهاز آخر. إذا كنت تحتاج الوصول من جهاز مختلف، تواصل مع الدعم.',
      });
    }

    // Device matches, update access info and return PDF URL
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

    // Generate presigned URL for PDF
    const pdfUrl = await getPresignedPdfUrl(link.order.product.pdfFilePath, 3600); // 1 hour expiry

    return NextResponse.json({
      verified: true,
      pdfUrl,
    });
  } catch (error) {
    console.error('Device verification error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في التحقق', verified: false },
      { status: 500 }
    );
  }
}
