import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyKashierSignature } from '@/services/payments/kashier';
import { sendAccessLinkEmail } from '@/lib/email';
import { generateSecureToken, getExpirationDate } from '@/lib/utils';

interface KashierWebhookPayload {
  event?: string;
  data?: {
    transactionId?: string;
    transaction_id?: string;
    kashierTransactionId?: string;
    merchantOrderId?: string;
    order?: string;
    merchant_order_id?: string;
    status?: string;
    signatureKeys?: string[];
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export async function POST(request: Request) {
  const raw = await request.text();
  const signature = request.headers.get('x-kashier-signature');

  // Quick verification
  const ok = verifyKashierSignature(raw, signature);
  if (!ok) {
    console.error('Kashier webhook invalid signature');
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  let payload: KashierWebhookPayload;
  try {
    payload = JSON.parse(raw) as KashierWebhookPayload;
  } catch (err) {
    console.error('Invalid JSON payload from Kashier', err);
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const event = payload.event;
  const data = payload.data || {};

  // idempotency: check if we've already processed this transaction
  const transactionId = data.transactionId || data.transaction_id || data.kashierTransactionId || null;
  if (!transactionId) {
    console.error('Kashier webhook missing transaction id', payload);
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const existing = await prisma.webhookEvent.findFirst({ where: { provider: 'KASHIER', providerEventId: transactionId } });
  if (existing) {
    // Already processed
    return NextResponse.json({ ok: true });
  }

  // persist event record to prevent re-processing
  await prisma.webhookEvent.create({ data: { provider: 'KASHIER', providerEventId: transactionId, payload: JSON.stringify(payload) } });

  try {
    if (event === 'pay' && (data.status === 'SUCCESS' || data.status === 'PAID' || data.status === 'success')) {
      console.log('Processing successful Kashier payment webhook:', { event, status: data.status, transactionId });
      
      // find order by merchantOrderId or order
      const orderNumber = data.merchantOrderId || data.order || data.merchant_order_id || null;
      if (!orderNumber) {
        console.error('No merchant order id in kashier payload', data);
        return NextResponse.json({ ok: false }, { status: 400 });
      }

      const order = await prisma.order.findUnique({ where: { orderNumber }, include: { product: true } });
      if (!order) {
        console.error('Order not found for merchantOrderId', orderNumber);
        return NextResponse.json({ ok: false }, { status: 404 });
      }

      // update order to PAID
      await prisma.order.update({ where: { id: order.id }, data: { paymentStatus: 'PAID', paymentProvider: 'KASHIER', paymentTransactionId: transactionId, paidAt: new Date() } });

      // create download link (reuse existing logic semantics)
      const token = generateSecureToken();
      const expiresAt = getExpirationDate(365);
      const downloadLink = await prisma.downloadLink.create({ data: { orderId: order.id, secureToken: token, expiresAt, isActive: true } });

      // Prefer email from order, fallback to webhook payload
      const customerData = (data as { customer?: { email?: string } }).customer;
      const customerEmail = order.customerEmail || customerData?.email;
      if (customerEmail) {
        try {
          const emailResult = await sendAccessLinkEmail(customerEmail, {
            customerName: order.customerName,
            productName: order.productNameSnapshot,
            accessLink: `${process.env.NEXT_PUBLIC_APP_URL}/view/${downloadLink.secureToken}`,
            expiresInDays: 365,
          });

          if (emailResult.success) {
            console.log(`Access link email sent successfully to ${customerEmail} for order ${order.orderNumber}`);
            
            // Log analytics for email sent
            await prisma.analyticsEvent.create({
              data: {
                eventType: 'ACCESS_LINK_SENT',
                eventProperties: {
                  orderId: order.id,
                  orderNumber: order.orderNumber,
                  email: customerEmail,
                  method: 'KASHIER_WEBHOOK',
                },
              },
            }).catch(console.error);
          } else {
            console.error(`Failed to send access link email to ${customerEmail}:`, emailResult.error);
            
            // Log failed email attempt
            await prisma.analyticsEvent.create({
              data: {
                eventType: 'ACCESS_LINK_EMAIL_FAILED',
                eventProperties: {
                  orderId: order.id,
                  orderNumber: order.orderNumber,
                  email: customerEmail,
                  error: emailResult.error,
                },
              },
            }).catch(console.error);
          }
        } catch (emailError) {
          console.error(`Exception sending access link email to ${customerEmail}:`, emailError);
        }
      } else {
        console.warn('No email available for order', order.orderNumber);
        
        // Log that no email was available
        await prisma.analyticsEvent.create({
          data: {
            eventType: 'ACCESS_LINK_NO_EMAIL',
            eventProperties: {
              orderId: order.id,
              orderNumber: order.orderNumber,
            },
          },
        }).catch(console.error);
      }
    }
  } catch (err) {
    console.error('Error processing kashier webhook', err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
