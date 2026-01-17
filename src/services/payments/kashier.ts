import crypto from 'crypto';

const KASHIER_MODE = process.env.KASHIER_MODE || 'test';
const KASHIER_BASE = KASHIER_MODE === 'live' ? 'https://api.kashier.io' : 'https://test-api.kashier.io';
const KASHIER_SECRET = process.env.KASHIER_SECRET_KEY || '';
const KASHIER_API_KEY = process.env.KASHIER_PAYMENT_API_KEY || '';
const KASHIER_MERCHANT_ID = process.env.KASHIER_MERCHANT_ID || '';

// Debug: Log if credentials are loaded (only in dev, masked for security)
if (process.env.NODE_ENV === 'development') {
  console.log('[Kashier] Mode:', KASHIER_MODE);
  console.log('[Kashier] Base URL:', KASHIER_BASE);
  console.log('[Kashier] Merchant ID:', KASHIER_MERCHANT_ID || 'NOT SET');
  console.log('[Kashier] Secret Key loaded:', KASHIER_SECRET ? `${KASHIER_SECRET.substring(0, 10)}...` : 'NOT SET');
  console.log('[Kashier] Secret Key length:', KASHIER_SECRET.length);
  console.log('[Kashier] Secret Key first char code:', KASHIER_SECRET.charCodeAt(0));
  console.log('[Kashier] Secret Key last char code:', KASHIER_SECRET.charCodeAt(KASHIER_SECRET.length - 1));
  console.log('[Kashier] Secret Key contains $:', KASHIER_SECRET.includes('$'));
  console.log('[Kashier] API Key loaded:', KASHIER_API_KEY ? `${KASHIER_API_KEY.substring(0, 8)}...` : 'NOT SET');
  console.log('[Kashier] API Key length:', KASHIER_API_KEY.length);
  console.log('[Kashier] API Key first char code:', KASHIER_API_KEY.charCodeAt(0));
  console.log('[Kashier] API Key last char code:', KASHIER_API_KEY.charCodeAt(KASHIER_API_KEY.length - 1));
}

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
  merchantRedirect: string;
  serverWebhook?: string;
  customer?: { email?: string; reference?: string };
  expireAt: string;
  metaData?: Record<string, unknown>;
  description?: string;
}) {
  const url = `${KASHIER_BASE}/v3/payment/sessions`;
  
  // Build request body according to Kashier v3 API documentation
  const body: Record<string, unknown> = {
    // Required fields
    merchantId: KASHIER_MERCHANT_ID,
    amount: opts.amount,
    currency: opts.currency,
    order: opts.order,
    merchantRedirect: opts.merchantRedirect,
    expireAt: opts.expireAt,
    maxFailureAttempts: 3,
    type: 'one-time',
    display: 'ar',
    paymentType: 'credit',
    // Customer is required
    customer: opts.customer || { reference: opts.order },
    // Optional fields
    serverWebhook: opts.serverWebhook,
    allowedMethods: 'card,wallet',
    failureRedirect: true,
    enable3DS: true,
    interactionSource: 'ECOMMERCE',
  };

  // Add metadata as object (not encoded string per v3 API)
  if (opts.metaData) {
    body.metaData = opts.metaData;
  }

  // Add description if provided
  if (opts.description) {
    body.description = opts.description.substring(0, 120); // Max 120 chars
  }

  const headers: Record<string, string> = {
    Authorization: KASHIER_SECRET,
    'api-key': KASHIER_API_KEY,
    'Content-Type': 'application/json',
  };

  // Debug log in development
  if (process.env.NODE_ENV === 'development') {
    console.log('[Kashier] Creating payment session:', JSON.stringify(body, null, 2));
    console.log('[Kashier] Headers (masked):');
    console.log('  - Authorization:', KASHIER_SECRET ? `${KASHIER_SECRET.substring(0, 20)}...${KASHIER_SECRET.substring(KASHIER_SECRET.length - 10)}` : 'NOT SET');
    console.log('  - api-key:', KASHIER_API_KEY ? `${KASHIER_API_KEY.substring(0, 15)}...` : 'NOT SET');
    console.log('  - Authorization length:', KASHIER_SECRET.length);
    console.log('  - api-key length:', KASHIER_API_KEY.length);
  }

  const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
  if (!res.ok) {
    const text = await res.text();
    console.error('[Kashier] Request failed:', {
      status: res.status,
      statusText: res.statusText,
      body: text,
      url,
      authHeaderLength: KASHIER_SECRET.length,
      apiKeyLength: KASHIER_API_KEY.length,
    });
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
