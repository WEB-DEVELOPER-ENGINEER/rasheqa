import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { auth } from '@/lib/auth';
import { refundTransaction } from '@/services/payments/kashier';

interface RouteParams {
  params: Promise<{ refundId: string }>;
}

/**
 * POST /api/admin/refunds/[refundId]/process
 * Processes an approved refund via Kashier API (for orders paid through Kashier).
 * For manual/Instapay payments, it only updates the status.
 */
export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();

    if (!session) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { refundId } = await params;

    const refund = await prisma.refund.findUnique({
      where: { id: refundId },
      include: { order: true },
    });

    if (!refund) {
      return NextResponse.json({ error: 'طلب الاسترجاع غير موجود' }, { status: 404 });
    }

    if (refund.status === 'COMPLETED') {
      return NextResponse.json({ error: 'تم معالجة هذا الاسترجاع مسبقاً' }, { status: 400 });
    }

    const order = refund.order;

    // If the order was paid via Kashier, call the Kashier refund API
    if (order.paymentProvider === 'KASHIER' && order.paymentTransactionId) {
      const amountEgp = (refund.amount / 100).toFixed(2);

      try {
        await refundTransaction({
          transactionId: order.paymentTransactionId,
          amount: amountEgp,
          currency: order.currency,
          reason: refund.reason,
        });
      } catch (err) {
        console.error('Kashier refund failed:', err);
        return NextResponse.json({ error: 'فشل الاسترجاع عبر بوابة الدفع' }, { status: 500 });
      }
    }

    // Update refund and order statuses
    await prisma.$transaction([
      prisma.refund.update({
        where: { id: refundId },
        data: {
          status: 'COMPLETED',
          processedBy: session.user?.email || null,
          processedAt: new Date(),
        },
      }),
      prisma.order.update({
        where: { id: order.id },
        data: {
          paymentStatus: refund.amount >= order.total ? 'REFUNDED' : 'PARTIALLY_REFUNDED',
        },
      }),
    ]);

    // Log analytics
    await prisma.analyticsEvent.create({
      data: {
        eventType: 'REFUND_PROCESSED',
        eventProperties: {
          refundId: refund.id,
          orderId: order.id,
          orderNumber: order.orderNumber,
          amount: refund.amount,
          processedBy: session.user?.email,
        },
      },
    }).catch(console.error);

    return NextResponse.json({
      success: true,
      message: 'تم معالجة الاسترجاع بنجاح',
    });
  } catch (error) {
    console.error('Error processing refund:', error);
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}
