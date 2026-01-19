import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { generateOrderNumber } from '@/lib/utils';
import { checkoutSchema, formatPhoneNumber } from '@/lib/validation';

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
    const existingOrder = await prisma.order.findFirst({
      where: {
        customerPhone: formattedPhone,
        productId: productId,
        paymentStatus: 'PENDING_PAYMENT',
        createdAt: {
          // Only check orders created in the last 24 hours
          gte: new Date(Date.now() - 24 * 60 * 60 * 1000),
        },
      },
    });

    if (existingOrder) {
      // Update payment method if it changed
      if (existingOrder.paymentMethod !== paymentMethod) {
        await prisma.order.update({
          where: { id: existingOrder.id },
          data: { paymentMethod }
        });
      }

      // Return existing order number instead of creating duplicate
      return NextResponse.json({
        orderNumber: existingOrder.orderNumber,
        message: 'لديك طلب معلق بالفعل',
      });
    }

    // Create order
    const orderNumber = generateOrderNumber();

    // Get IP and user agent for fraud prevention
    const ipAddress = request.headers.get('x-forwarded-for')?.split(',')[0] ||
      request.headers.get('x-real-ip') ||
      null;
    const userAgent = request.headers.get('user-agent') || null;

    const order = await prisma.order.create({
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
        paymentMethod, // Store the selected payment method
        ipAddress,
        userAgent,
      },
    });

    // Log analytics event (include optional session and UTM from client)
    await prisma.analyticsEvent.create({
      data: {
        eventType: 'ORDER_CREATED',
        eventProperties: {
          orderId: order.id,
          orderNumber: order.orderNumber,
          productId: product.id,
          productName: product.nameAr,
          amount: product.priceAmount,
        },
        sessionId: body.sessionId || undefined,
        utmSource: body.utmSource || undefined,
        utmMedium: body.utmMedium || undefined,
        utmCampaign: body.utmCampaign || undefined,
      },
    }).catch(console.error); // Don't fail if analytics fails

    return NextResponse.json({
      orderNumber: order.orderNumber,
      message: 'تم إنشاء الطلب بنجاح',
    });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { error: 'حدث خطأ في إنشاء الطلب' },
      { status: 500 }
    );
  }
}
