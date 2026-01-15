import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { generateOrderNumber } from '@/lib/utils';
import { checkoutSchema, formatPhoneNumber } from '@/lib/validation';
import { createPaymentSession } from '@/services/payments/kashier';
import { addHours } from 'date-fns';

/**
 * POST /api/checkout/create-payment
 * Creates an order (or reuses existing pending order) and initiates a Kashier payment session.
 * Returns the Kashier hosted checkout URL.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validation = checkoutSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: 'بيانات غير صحيحة', details: validation.error.issues },
        { status: 400 }
      );
    }

    const { productId, fullName, phone, email } = validation.data;
    const formattedPhone = formatPhoneNumber(phone);

    // Get product
    const product = await prisma.product.findUnique({
      where: { id: productId, isActive: true },
    });

    if (!product) {
      return NextResponse.json(
        { error: 'المنتج غير موجود' },
        { status: 404 }
      );
    }

    // Check for existing pending order with same phone and product
    let order = await prisma.order.findFirst({
      where: {
        customerPhone: formattedPhone,
        productId: productId,
        paymentStatus: 'PENDING_PAYMENT',
        createdAt: {
          gte: new Date(Date.now() - 24 * 60 * 60 * 1000),
        },
      },
    });

    if (!order) {
      // Get IP and user agent for fraud prevention
      const ipAddress = request.headers.get('x-forwarded-for')?.split(',')[0] || 
                        request.headers.get('x-real-ip') ||
                        null;
      const userAgent = request.headers.get('user-agent') || null;

      const orderNumber = generateOrderNumber();
      order = await prisma.order.create({
        data: {
          orderNumber,
          customerPhone: formattedPhone,
          customerName: fullName,
          customerEmail: email || null,
          productId: product.id,
          productNameSnapshot: product.nameAr,
          subtotal: product.priceAmount,
          discount: product.compareAtPrice ? product.compareAtPrice - product.priceAmount : 0,
          total: product.priceAmount,
          currency: 'EGP',
          paymentStatus: 'PENDING_PAYMENT',
          ipAddress,
          userAgent,
        },
      });

      // Log analytics event
      await prisma.analyticsEvent.create({
        data: {
          eventType: 'ORDER_CREATED',
          eventProperties: {
            orderId: order.id,
            orderNumber: order.orderNumber,
            productId: product.id,
            productName: product.nameAr,
            amount: product.priceAmount,
            paymentMethod: 'KASHIER',
          },
        },
      }).catch(console.error);
    }

    // Build Kashier payment session
    const amountEgp = (order.total / 100).toFixed(2); // convert from piastres to EGP
    const webhookUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/webhooks/kashier`;
    const redirectUrl = `${process.env.NEXT_PUBLIC_APP_URL}/payment-instructions/${order.orderNumber}?status=success`;
    const expireAt = addHours(new Date(), 2).toISOString();

    const session = await createPaymentSession({
      amount: amountEgp,
      currency: 'EGP',
      order: order.orderNumber,
      merchantRedirect: encodeURIComponent(redirectUrl),
      serverWebhook: webhookUrl,
      customer: email ? { email, reference: order.customerPhone } : undefined,
      expireAt,
      metaData: { productId: product.id, productName: product.nameAr },
    });

    // session should contain the checkout URL (adjust based on actual Kashier response)
    const paymentUrl = session?.paymentParams?.checkoutUrl || session?.checkoutUrl || session?.url || null;

    if (!paymentUrl) {
      console.error('Kashier session response did not include paymentUrl', session);
      return NextResponse.json(
        { error: 'فشل إنشاء جلسة الدفع' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      orderNumber: order.orderNumber,
      paymentUrl,
    });
  } catch (error) {
    console.error('Error creating payment session:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في إنشاء جلسة الدفع' },
      { status: 500 }
    );
  }
}
