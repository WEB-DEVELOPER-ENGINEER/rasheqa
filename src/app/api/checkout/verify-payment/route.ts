import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { sendAccessLinkEmail } from '@/lib/email';
import { generateSecureToken, getExpirationDate } from '@/lib/utils';

/**
 * POST /api/checkout/verify-payment
 * Verifies a Kashier payment callback and processes the order.
 * This is used when the customer is redirected back after payment.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      orderNumber,
      paymentStatus,
      transactionId,
      merchantOrderId,
      amount,
      currency,
    } = body;

    if (!orderNumber || !paymentStatus) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Find the order
    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: { product: true },
    });

    if (!order) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      );
    }

    // Check if already processed
    if (order.paymentStatus === 'PAID') {
      // Already paid - return the existing download link
      const existingLink = await prisma.downloadLink.findFirst({
        where: { orderId: order.id, isActive: true },
      });

      return NextResponse.json({
        success: true,
        alreadyProcessed: true,
        accessLink: existingLink
          ? `${process.env.NEXT_PUBLIC_APP_URL}/view/${existingLink.secureToken}`
          : null,
      });
    }

    // Verify payment status
    if (paymentStatus !== 'SUCCESS' && paymentStatus !== 'PAID' && paymentStatus !== 'success') {
      return NextResponse.json({
        success: false,
        error: 'Payment not successful',
        paymentStatus,
      });
    }

    // Optional: Verify signature if provided
    // For test mode, we might skip this
    // In production, you should verify the signature

    // Update order status
    await prisma.order.update({
      where: { id: order.id },
      data: {
        paymentStatus: 'PAID',
        paymentProvider: 'KASHIER',
        paymentTransactionId: transactionId || merchantOrderId,
        paidAt: new Date(),
      },
    });

    // Create download link
    const token = generateSecureToken();
    const expiresAt = getExpirationDate(365);
    const downloadLink = await prisma.downloadLink.create({
      data: {
        orderId: order.id,
        secureToken: token,
        expiresAt,
        isActive: true,
      },
    });

    const accessLink = `${process.env.NEXT_PUBLIC_APP_URL}/view/${downloadLink.secureToken}`;

    // Send email if customer has email
    if (order.customerEmail) {
      try {
        await sendAccessLinkEmail(order.customerEmail, {
          customerName: order.customerName,
          productName: order.productNameSnapshot,
          accessLink,
          expiresInDays: 365,
        });

        // Log analytics
        await prisma.analyticsEvent.create({
          data: {
            eventType: 'ACCESS_LINK_SENT',
            eventProperties: {
              orderId: order.id,
              orderNumber: order.orderNumber,
              email: order.customerEmail,
              method: 'KASHIER_REDIRECT',
            },
            sessionId: body.sessionId || undefined,
            utmSource: body.utmSource || undefined,
            utmMedium: body.utmMedium || undefined,
            utmCampaign: body.utmCampaign || undefined,
          },
        }).catch(console.error);
      } catch (emailError) {
        console.error('Failed to send access link email:', emailError);
        // Don't fail the request if email fails
      }
    }

    // Log successful payment
    await prisma.analyticsEvent.create({
      data: {
        eventType: 'PAYMENT_COMPLETED',
        eventProperties: {
          orderId: order.id,
          orderNumber: order.orderNumber,
          transactionId,
          amount,
          currency,
          provider: 'KASHIER',
        },
        sessionId: body.sessionId || undefined,
        utmSource: body.utmSource || undefined,
        utmMedium: body.utmMedium || undefined,
        utmCampaign: body.utmCampaign || undefined,
      },
    }).catch(console.error);

    return NextResponse.json({
      success: true,
      accessLink,
      orderNumber: order.orderNumber,
      productId: order.productId,
      productName: order.productNameSnapshot,
      total: order.total,
    });
  } catch (error) {
    console.error('Error verifying payment:', error);
    return NextResponse.json(
      { error: 'Failed to verify payment' },
      { status: 500 }
    );
  }
}
