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

    if (order.paymentStatus !== 'PENDING_PAYMENT') {
      return NextResponse.json({ error: 'الطلب ليس في حالة انتظار الدفع' }, { status: 400 });
    }

    // Update order to paid status
    await prisma.order.update({
      where: { id: orderId },
      data: {
        paymentStatus: 'PAID',
        paidAt: new Date(),
        paymentMethod: 'INSTAPAY',
        paymentProvider: 'MANUAL',
      },
    });

    // Generate download link automatically
    const secureToken = generateSecureToken();
    const expiresAt = getExpirationDate(365); // 1 year expiry

    await prisma.downloadLink.create({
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
        eventType: 'PAYMENT_APPROVED',
        eventProperties: {
          orderId: order.id,
          orderNumber: order.orderNumber,
          approvedBy: session.user?.email,
        },
      },
    }).catch(console.error);

    return NextResponse.json({
      success: true,
      message: 'تم تأكيد الدفع وإنشاء رابط الوصول',
    });
  } catch (error) {
    console.error('Error approving payment:', error);
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}
