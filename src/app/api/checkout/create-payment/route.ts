import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { generateOrderNumber, getSiteUrl } from '@/lib/utils';
import { checkoutSchema, formatPhoneNumber } from '@/lib/validation';
import { createPaymentSession } from '@/services/payments/kashier';
import { addHours } from 'date-fns';

/**
 * GET /api/checkout/create-payment?orderNumber=xxx
 * Creates a Kashier payment session for an existing order.
 * Returns redirect to the Kashier hosted checkout URL.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const orderNumber = searchParams.get('orderNumber');

    if (!orderNumber) {
      return NextResponse.json(
        { error: 'رقم الطلب مطلوب' },
        { status: 400 }
      );
    }

    // Fetch existing order
    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: { product: true },
    });

    if (!order) {
      return NextResponse.json(
        { error: 'الطلب غير موجود' },
        { status: 404 }
      );
    }

    if (order.paymentStatus === 'PAID') {
      // Order already paid - redirect to success page
      return NextResponse.redirect(
        getSiteUrl(`/payment-instructions/${order.orderNumber}?status=already-paid`)
      );
    }

    // Build Kashier payment session
    const amountEgp = (order.total / 100).toFixed(2); // convert from piastres to EGP
    const webhookUrl = getSiteUrl('/api/webhooks/kashier');
    const redirectUrl = getSiteUrl(`/payment-instructions/${order.orderNumber}?status=success`);
    const expireAt = addHours(new Date(), 2).toISOString();

    // Use unique order ID for each payment attempt (Kashier requires unique order per session)
    const kashierOrderId = `${order.orderNumber}-${Date.now()}`;

    const session = await createPaymentSession({
      amount: amountEgp,
      currency: 'EGP',
      order: kashierOrderId,
      merchantRedirect: redirectUrl,
      serverWebhook: webhookUrl,
      customer: order.customerEmail
        ? { email: order.customerEmail, reference: order.customerPhone }
        : undefined,
      expireAt,
      metaData: {
        productId: order.product.id,
        productName: order.product.nameAr,
        originalOrderNumber: order.orderNumber, // Store original order number for webhook
      },
      description: `دفع طلب ${order.orderNumber}`,
    });

    // Get sessionUrl from Kashier response (per v3 API documentation)
    const paymentUrl = session?.sessionUrl || session?.paymentParams?.checkoutUrl || null;

    if (!paymentUrl) {
      console.error('Kashier session response did not include sessionUrl', session);
      return NextResponse.json(
        { error: 'فشل إنشاء جلسة الدفع' },
        { status: 500 }
      );
    }

    // Log analytics event
    await prisma.analyticsEvent.create({
      data: {
        eventType: 'KASHIER_SESSION_CREATED',
        eventProperties: {
          orderId: order.id,
          orderNumber: order.orderNumber,
          productId: order.product.id,
          productName: order.product.nameAr,
          amount: order.total,
        },
      },
    }).catch(console.error);

    // Redirect user to Kashier payment page
    return NextResponse.redirect(paymentUrl);
  } catch (error) {
    console.error('Error creating payment session from existing order:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في إنشاء جلسة الدفع' },
      { status: 500 }
    );
  }
}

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

    const { productId, fullName, phone, email, paymentMethod } = validation.data;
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

    if (order) {
      // Update payment method if it changed
      if (order.paymentMethod !== paymentMethod) {
        await prisma.order.update({
          where: { id: order.id },
          data: { paymentMethod }
        });
      }
    } else {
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
          paymentMethod,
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
    const webhookUrl = getSiteUrl('/api/webhooks/kashier');
    const redirectUrl = getSiteUrl(`/payment-instructions/${order.orderNumber}?status=success`);
    const expireAt = addHours(new Date(), 2).toISOString();

    // Use unique order ID for each payment attempt (Kashier requires unique order per session)
    const kashierOrderId = `${order.orderNumber}-${Date.now()}`;

    const session = await createPaymentSession({
      amount: amountEgp,
      currency: 'EGP',
      order: kashierOrderId,
      merchantRedirect: redirectUrl,
      serverWebhook: webhookUrl,
      customer: email ? { email, reference: order.customerPhone } : undefined,
      expireAt,
      metaData: {
        productId: product.id,
        productName: product.nameAr,
        originalOrderNumber: order.orderNumber, // Store original order number for webhook
      },
      description: `دفع طلب ${order.orderNumber}`,
    });

    // Get sessionUrl from Kashier response (per v3 API documentation)
    const paymentUrl = session?.sessionUrl || session?.paymentParams?.checkoutUrl || null;

    if (!paymentUrl) {
      console.error('Kashier session response did not include sessionUrl', session);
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
