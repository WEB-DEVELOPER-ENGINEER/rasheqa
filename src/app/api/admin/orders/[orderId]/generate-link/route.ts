import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { auth } from '@/lib/auth';
import { generateSecureToken, getExpirationDate } from '@/lib/utils';

interface RouteParams {
  params: Promise<{ orderId: string }>;
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    
    if (!session) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { orderId } = await params;

    const order = await prisma.order.findUnique({
      where: { id: orderId },
    });

    if (!order) {
      return NextResponse.json({ error: 'الطلب غير موجود' }, { status: 404 });
    }

    if (order.paymentStatus !== 'PAID') {
      return NextResponse.json({ error: 'الطلب غير مدفوع' }, { status: 400 });
    }

    // Generate new download link
    const secureToken = generateSecureToken();
    const expiresAt = getExpirationDate(365); // 1 year expiry

    const link = await prisma.downloadLink.create({
      data: {
        orderId: order.id,
        secureToken,
        expiresAt,
        isActive: true,
      },
    });

    // Log analytics
    await prisma.analyticsEvent.create({
      data: {
        eventType: 'DOWNLOAD_LINK_GENERATED',
        eventProperties: {
          orderId: order.id,
          orderNumber: order.orderNumber,
          linkId: link.id,
          generatedBy: session.user?.email,
        },
      },
    }).catch(console.error);

    return NextResponse.json({
      success: true,
      secureToken: link.secureToken,
      message: 'تم إنشاء رابط الوصول',
    });
  } catch (error) {
    console.error('Error generating link:', error);
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}
