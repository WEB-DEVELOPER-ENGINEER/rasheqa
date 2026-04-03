import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import crypto from 'crypto';

interface RouteParams {
  params: Promise<{ orderNumber: string }>;
}

/**
 * GET /api/instapay/[orderNumber]/qr-data
 * Returns server-validated, signed QR code data for InstaPay payment.
 * The signature prevents client-side tampering.
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { orderNumber } = await params;

    // Validate order exists and is pending payment
    const order = await prisma.order.findUnique({
      where: { orderNumber },
      select: {
        id: true,
        orderNumber: true,
        total: true,
        currency: true,
        paymentStatus: true,
        customerName: true,
      },
    });

    if (!order) {
      return NextResponse.json({ error: 'الطلب غير موجود' }, { status: 404 });
    }

    if (order.paymentStatus !== 'PENDING_PAYMENT') {
      return NextResponse.json({ error: 'الطلب تم دفعه بالفعل' }, { status: 400 });
    }

    // Get InstaPay configuration from environment
    const instapayPhone = process.env.INSTAPAY_PHONE || '';
    const instapayName = process.env.INSTAPAY_NAME || 'رشيقة';

    if (!instapayPhone) {
      console.error('INSTAPAY_PHONE not configured');
      return NextResponse.json({ error: 'خطأ في إعدادات الدفع' }, { status: 500 });
    }

    // Amount is already in EGP (no conversion needed)
    const amountEgp = order.total;

    // Create a timestamp for freshness validation
    const timestamp = Date.now();
    const expiresAt = timestamp + 30 * 60 * 1000; // 30 minutes validity

    // Build the QR payload
    const qrPayload = {
      phone: instapayPhone,
      name: instapayName,
      amount: amountEgp,
      orderNumber: order.orderNumber,
      reference: `RSQ-${order.orderNumber}`,
      timestamp,
      expiresAt,
    };

    // Create HMAC signature to prevent tampering
    const secret = process.env.AUTH_SECRET || 'fallback-secret-key';
    const dataToSign = `${instapayPhone}|${amountEgp}|${order.orderNumber}|${timestamp}|${expiresAt}`;
    const signature = crypto.createHmac('sha256', secret).update(dataToSign).digest('hex');

    // Log QR display event for monitoring
    await prisma.analyticsEvent.create({
      data: {
        eventType: 'INSTAPAY_QR_DISPLAYED',
        eventProperties: {
          orderId: order.id,
          orderNumber: order.orderNumber,
          amount: amountEgp,
          timestamp,
          userAgent: request.headers.get('user-agent'),
          ip: request.headers.get('x-forwarded-for')?.split(',')[0] || request.headers.get('x-real-ip'),
        },
      },
    }).catch(console.error);

    // Set strict security headers
    const response = NextResponse.json({
      success: true,
      data: {
        ...qrPayload,
        signature,
      },
    });

    // Prevent caching of sensitive payment data
    response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    response.headers.set('Pragma', 'no-cache');
    response.headers.set('Expires', '0');

    return response;
  } catch (error) {
    console.error('Error generating InstaPay QR data:', error);
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}
