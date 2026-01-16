import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { auth } from '@/lib/auth';
import { generateSecureToken, getExpirationDate } from '@/lib/utils';
import { sendAccessLinkEmail } from '@/lib/email';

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
    
    // Check if we should send email
    const body = await request.json().catch(() => ({}));
    const sendEmail = body.sendEmail !== false; // Default to true

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { product: true },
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

    const accessLink = `${process.env.NEXT_PUBLIC_APP_URL}/view/${link.secureToken}`;

    // Send email if requested and customer has email
    let emailSent = false;
    if (sendEmail && order.customerEmail) {
      try {
        await sendAccessLinkEmail(order.customerEmail, {
          customerName: order.customerName,
          productName: order.productNameSnapshot,
          accessLink,
          expiresInDays: 365,
        });
        emailSent = true;

        // Log analytics for email sent
        await prisma.analyticsEvent.create({
          data: {
            eventType: 'ACCESS_LINK_SENT',
            eventProperties: {
              orderId: order.id,
              orderNumber: order.orderNumber,
              email: order.customerEmail,
              method: 'MANUAL_REGENERATE',
            },
          },
        }).catch(console.error);
      } catch (emailError) {
        console.error('Failed to send access link email:', emailError);
      }
    }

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
      accessLink,
      emailSent,
      message: emailSent 
        ? 'تم إنشاء رابط الوصول وإرساله للعميل'
        : 'تم إنشاء رابط الوصول',
    });
  } catch (error) {
    console.error('Error generating link:', error);
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}
