import crypto from 'crypto';

const KASHIER_MODE = process.env.KASHIER_MODE || 'test';
const KASHIER_BASE = KASHIER_MODE === 'live' ? 'https://api.kashier.io' : 'https://test-api.kashier.io';
const KASHIER_SECRET = process.env.KASHIER_SECRET_KEY || '';
const KASHIER_API_KEY = process.env.KASHIER_PAYMENT_API_KEY || '';

export function buildSignatureFromObject(data: Record<string, unknown>, signatureKeys: string[]) {
  // Order signatureKeys alphabetically
  const keys = [...signatureKeys].sort();
  const parts: string[] = [];
  for (const k of keys) {
    // Only include keys that exist on data
    if (Object.prototype.hasOwnProperty.call(data, k)) {
      const value = data[k];
      // URL-encode the value only
      const encoded = encodeURIComponent(String(value));
      parts.push(`${k}=${encoded}`);
    }
  }
  return parts.join('&');
}

export function computeHmacSha256(payload: string, secret: string) {
  return crypto.createHmac('sha256', secret).update(payload).digest('hex');
}

export function verifyKashierSignature(rawBody: string, signatureHeader: string | null | undefined): boolean {
  if (!signatureHeader) return false;
  try {
    const parsed = JSON.parse(rawBody);
    const signatureKeys: string[] = parsed?.data?.signatureKeys || [];
    const dataObj: Record<string, unknown> = parsed?.data || {};
    const baseString = buildSignatureFromObject(dataObj, signatureKeys);
    const computed = computeHmacSha256(baseString, KASHIER_API_KEY || KASHIER_SECRET);
    // header may contain multiple signatures, compare against computed
    return signatureHeader === computed;
  } catch (err) {
    console.error('Kashier signature verification failed', err);
    return false;
  }
}

export async function createPaymentSession(opts: {
  amount: string; // e.g. "1.00"
  currency: string; // "EGP"
  order: string; // merchant order id
  merchantRedirect?: string;
  serverWebhook?: string;
  customer?: { email?: string; reference?: string };
  expireAt?: string;
  metaData?: Record<string, unknown>;
}) {
  const url = `${KASHIER_BASE}/v3/payment/sessions`;
  const body: Record<string, unknown> = {
    amount: opts.amount,
    currency: opts.currency,
    order: opts.order,
    merchantRedirect: opts.merchantRedirect,
    serverWebhook: opts.serverWebhook,
    customer: opts.customer,
    expireAt: opts.expireAt,
    metaData: opts.metaData ? encodeURIComponent(JSON.stringify(opts.metaData)) : undefined,
    paymentType: 'credit',
    display: 'ar',
    type: 'one-time',
  };

  const headers: Record<string, string> = {
    Authorization: KASHIER_SECRET,
    'api-key': KASHIER_API_KEY,
    'Content-Type': 'application/json',
  };

  const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Kashier create session failed: ${res.status} ${text}`);
  }
  return res.json();
}

export async function refundTransaction(opts: { transactionId: string; amount: string; currency: string; reason?: string }) {
  const url = `${KASHIER_BASE}/v1/payments/refund`;
  const headers: Record<string, string> = {
    Authorization: KASHIER_SECRET,
    'api-key': KASHIER_API_KEY,
    'Content-Type': 'application/json',
  };
  const body = {
    transactionId: opts.transactionId,
    amount: opts.amount,
    currency: opts.currency,
    reason: opts.reason || 'Refund requested by merchant',
  };

  const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(`Kashier refund failed: ${res.status} ${JSON.stringify(json)}`);
  }
  return json;
}

const kashierService = {
  createPaymentSession,
  verifyKashierSignature,
  refundTransaction,
};

export default kashierService;
